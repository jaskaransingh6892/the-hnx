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

const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

function asText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function bad(message: string, status = 400) {
  return Response.json({ ok: false, message }, { status });
}

/**
 * Where enquiries land. Defaults to the published contact address so the
 * inbox and the address printed on the site can never drift apart; override
 * only to route somewhere else, such as a CRM dropbox.
 */
const TO_ADDRESS = process.env.CONTACT_TO_EMAIL || site.email;

/**
 * The envelope sender. This must be on a domain verified in Resend — an
 * unverified sender is rejected at send time, not at deploy time, so a
 * failure here surfaces as the email fallback rather than a build error.
 */
const FROM_ADDRESS = process.env.CONTACT_FROM_EMAIL || `${site.name} Website <website@${site.domain}>`;

/**
 * Contact endpoint.
 *
 * Validation is repeated here on purpose — the client-side checks are a
 * convenience, this is the boundary that actually matters.
 *
 * Delivery goes out as email through Resend. A missing API key or a failed
 * send never returns success, so visitors fall back to emailing us directly
 * instead of having an enquiry disappear silently.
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

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not configured");
    return bad("The form is temporarily unavailable. Please email us directly instead.", 503);
  }

  const receivedAt = new Date().toISOString();

  /* Plain text rather than a designed template: this is an internal
     notification that needs to be readable in any client, and the only thing
     that matters is that whoever opens it can reply in one keystroke. */
  const body = [
    `Name:         ${name}`,
    `Email:        ${email}`,
    `Company:      ${company || "—"}`,
    `Project type: ${projectType}`,
    `Budget:       ${budget || "—"}`,
    `Received:     ${receivedAt}`,
    "",
    "Message",
    "-------",
    message,
  ].join("\n");

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: TO_ADDRESS,
      // Replying to the notification replies to the person who wrote in,
      // rather than to the unattended sending address.
      replyTo: email,
      subject: `New enquiry — ${projectType} — ${name}`,
      text: body,
    });

    if (error) {
      console.error("[contact] Resend rejected the message", error.name);
      return bad("We could not send your message. Please email us directly instead.", 502);
    }
  } catch {
    console.error("[contact] email delivery failed");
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
