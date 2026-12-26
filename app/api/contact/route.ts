import { Resend } from "resend";
import { budgetRanges, projectTypes } from "@/lib/content";
import { site } from "@/lib/site";

type Payload = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  projectType?: unknown;
  budget?: unknown;
  message?: unknown;
  website?: unknown;
};

type Enquiry = {
  receivedAt: string;
  name: string;
  email: string;
  company: string | null;
  projectType: string;
  budget: string | null;
  message: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

function asText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function bad(message: string, status = 400) {
  return Response.json({ ok: false, message }, { status });
}

function subjectFor(enquiry: Enquiry) {
  return `New enquiry — ${enquiry.projectType} — ${enquiry.name}`;
}

/**
 * Where enquiries land. Defaults to the published contact address so the
 * inbox and the address printed on the site can never drift apart; override
 * only to route somewhere else, such as a CRM dropbox.
 */
const TO_ADDRESS = process.env.CONTACT_TO_EMAIL || site.email;

/**
 * The envelope sender for the Resend path. This must be on a domain verified
 * in Resend — an unverified sender is rejected at send time, not at deploy
 * time, so a failure here surfaces as the email fallback, not a build error.
 */
const FROM_ADDRESS = process.env.CONTACT_FROM_EMAIL || `${site.name} Website <website@${site.domain}>`;

/**
 * Hand the enquiry to a hosted form service (Formspree, Zapier, Make, n8n).
 * The service owns delivery and sending reputation, which is why this path
 * needs no DNS work — the trade is that enquiries pass through a third party.
 *
 * The underscore-prefixed fields are Formspree conventions for the reply-to
 * address and subject line; other services ignore unknown keys, so sending
 * them unconditionally costs nothing.
 */
async function deliverToService(url: string, enquiry: Enquiry) {
  let destination: URL;

  try {
    destination = new URL(url);
  } catch {
    console.error("[contact] CONTACT_WEBHOOK_URL is not a valid URL");
    return false;
  }

  // Enquiries carry personal details, so refuse to post them in the clear.
  if (destination.protocol !== "https:") {
    console.error("[contact] CONTACT_WEBHOOK_URL must use HTTPS");
    return false;
  }

  const delivery = await fetch(destination, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // Without this Formspree answers with a redirect to its own thank-you
      // page instead of a JSON result.
      Accept: "application/json",
      ...(process.env.CONTACT_WEBHOOK_TOKEN
        ? { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_TOKEN}` }
        : {}),
    },
    body: JSON.stringify({
      ...enquiry,
      _replyto: enquiry.email,
      _subject: subjectFor(enquiry),
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });

  if (!delivery.ok) {
    console.error("[contact] form service rejected the enquiry", delivery.status);
    return false;
  }

  return true;
}

/**
 * Send the enquiry ourselves through Resend. Better deliverability and no
 * third party in the path, at the cost of verifying the sending domain.
 */
async function deliverByEmail(apiKey: string, enquiry: Enquiry) {
  /* Plain text rather than a designed template: this is an internal
     notification that needs to be readable in any client, and the only thing
     that matters is that whoever opens it can reply in one keystroke. */
  const body = [
    `Name:         ${enquiry.name}`,
    `Email:        ${enquiry.email}`,
    `Company:      ${enquiry.company || "—"}`,
    `Project type: ${enquiry.projectType}`,
    `Budget:       ${enquiry.budget || "—"}`,
    `Received:     ${enquiry.receivedAt}`,
    "",
    "Message",
    "-------",
    enquiry.message,
  ].join("\n");

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: FROM_ADDRESS,
    to: TO_ADDRESS,
    // Replying to the notification replies to the person who wrote in,
    // rather than to the unattended sending address.
    replyTo: enquiry.email,
    subject: subjectFor(enquiry),
    text: body,
  });

  if (error) {
    console.error("[contact] Resend rejected the message", error.name);
    return false;
  }

  return true;
}

/**
 * Contact endpoint.
 *
 * Validation is repeated here on purpose — the client-side checks are a
 * convenience, this is the boundary that actually matters.
 *
 * Delivery takes whichever route is configured: a hosted form service if
 * `CONTACT_WEBHOOK_URL` is set, otherwise Resend. Configuring neither, or a
 * failure on the configured one, never returns success — visitors fall back
 * to emailing us directly rather than having an enquiry disappear silently.
 */
export async function POST(request: Request) {
  let payload: Payload;

  try {
    payload = (await request.json()) as Payload;
  } catch {
    return bad("Malformed request body.");
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return bad("Malformed request body.");
  }

  // Honeypot: a filled hidden field means an automated submission.
  if (payload.website) {
    return Response.json({ ok: true, message: "Thanks." });
  }

  const name = asText(payload.name);
  const email = asText(payload.email);
  const company = asText(payload.company);
  const projectType = asText(payload.projectType);
  const budget = asText(payload.budget);
  const message = asText(payload.message);

  if (name.length < 2) return bad("Please include your name.");
  if (!EMAIL.test(email)) return bad("Please include a valid email address.");
  if (!(projectTypes as readonly string[]).includes(projectType)) {
    return bad("Please choose a valid project type.");
  }
  if (budget && !(budgetRanges as readonly string[]).includes(budget)) {
    return bad("Please choose a valid budget range.");
  }
  if (message.length < 20) return bad("Please add a little more detail to your message.");
  if (message.length > 5000) return bad("That message is too long. Please trim it a little.");

  const serviceUrl = process.env.CONTACT_WEBHOOK_URL;
  const apiKey = process.env.RESEND_API_KEY;

  if (!serviceUrl && !apiKey) {
    console.error("[contact] no delivery route configured: set CONTACT_WEBHOOK_URL or RESEND_API_KEY");
    return bad("The form is temporarily unavailable. Please email us directly instead.", 503);
  }

  const enquiry: Enquiry = {
    receivedAt: new Date().toISOString(),
    name,
    email,
    company: company || null,
    projectType,
    budget: budget || null,
    message,
  };

  let delivered = false;

  try {
    delivered = serviceUrl
      ? await deliverToService(serviceUrl, enquiry)
      : await deliverByEmail(apiKey as string, enquiry);
  } catch {
    // Deliberately logged without the payload: an enquiry contains personal
    // details that have no business sitting in a server log.
    console.error("[contact] delivery failed");
    delivered = false;
  }

  if (!delivered) {
    return bad("We could not send your message. Please email us directly instead.", 502);
  }

  return Response.json({
    ok: true,
    message: "Thanks — your enquiry was delivered.",
  });
}

export async function GET() {
  return Response.json({ ok: false, message: "Method not allowed." }, { status: 405 });
}
