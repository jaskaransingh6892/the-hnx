/**
 * Case-study copy for the product detail pages.
 *
 * These are build stories, not outcome stories. Everything here describes what
 * the product does and why it was built that way — all of it checkable against
 * the running software. Adoption figures and before/after numbers are
 * deliberately absent rather than estimated: an invented metric is the fastest
 * way to lose a reader who decides to verify one.
 *
 * Add screenshots, measured outcomes, and attributed testimonials only after
 * the assets and publication permissions have been verified. Empty fields do
 * not render on the public page.
 */
export type CaseStudyScreenshot = {
  /** A real product image placed in public/products/<slug>/. */
  src: string;
  width: number;
  height: number;
  /** Describe what the screen shows, rather than repeating the caption. */
  alt: string;
  caption: string;
};

export type CaseStudyTestimonial = {
  quote: string;
  name: string;
  role: string;
  organization: string;
  /** A client-supplied logo in public/products/<slug>/, when permitted. */
  logo?: { src: string; width: number; height: number; alt: string };
  /** Confirm written permission for the exact attribution and wording. */
  approvedForPublication: true;
};

export type CaseStudy = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** One line under the H1 — the product's job in plain terms. */
  standfirst: string;
  /** Where the product came from and what it exists to fix. */
  problem: string[];
  /** The decisions that shaped it, each with the reasoning kept in. */
  decisions: { title: string; body: string }[];
  /** What was actually built, grouped so the scope is legible. */
  built: { area: string; items: string[] }[];
  stack: string[];
  /** Real product screens. Omit until approved images exist. */
  screenshots?: CaseStudyScreenshot[];
  /** Measured outcomes. Context must say how/when the value was established. */
  results: { metric: string; label: string; context: string }[];
  /** Attributed feedback published only with permission. */
  testimonials?: CaseStudyTestimonial[];
};

export const caseStudies: Record<string, CaseStudy> = {
  nabz: {
    metaTitle: "Nabz — Clinic Management Software Case Study",
    metaDescription:
      "How we built Nabz: patient records with UHID, a live OPD queue, one-minute prescriptions, cash-accurate billing, and medicine stock for small clinics.",
    h1: "Nabz",
    standfirst:
      "Clinic software for the practices that still run on a register, a diary and a WhatsApp group — patients, queue, prescriptions, billing and stock in one place the receptionist can actually use.",
    problem: [
      "Hospital information systems are built for hospitals. They assume an IT department, a six-week implementation, and a per-seat budget. A three-doctor clinic has none of those, so it keeps running on a paper register — and the software industry treats that as the clinic’s fault.",
      "Small clinics do not lose money on big things. They lose it on small ones. A regular patient returns after eight months and nobody can find what was prescribed last time, so the workup starts again. Three patients pay cash during the rush and by evening the register and the cash box disagree with no way to check. Stock is a guess, so you either run out mid-consult or find a strip six months past its date at the back of the cupboard.",
      "Nabz was built for exactly that clinic: the whole of the front desk and the consulting room, and nothing else.",
    ],
    decisions: [
      {
        title: "Four screens, not twenty-five modules",
        body: "Patient walks in, token is issued, doctor consults, bill and go. That is the entire workflow. Software a receptionist can learn between two patients gets used; software that needs training does not, however complete its feature list.",
      },
      {
        title: "A UHID from the first visit",
        body: "Every patient gets a permanent identifier on registration, so searching a name or phone number brings up the whole history — visits, prescriptions, bills — on one screen. The eight-month-old prescription is the reason the system exists.",
      },
      {
        title: "The queue is shared, not shouted",
        body: "The front desk marks arrivals and the doctor’s own screen updates immediately. It replaces calling names across a waiting room, which is the part of a small clinic that scales worst.",
      },
      {
        title: "Billing that reconciles against the cash box",
        body: "Consultation fees, procedures, discounts and GST, with cash, UPI or card recorded against each bill. The evening check is a screen rather than an argument.",
      },
      {
        title: "Priced like a clinic expense",
        body: "₹499 a month for a solo doctor, ₹999 for a clinic with a front desk. A 14-day trial with no card, monthly or yearly, cancel whenever. Data exports at any time and there is no lock-in — a clinic that cannot leave never really chose to stay.",
      },
    ],
    built: [
      {
        area: "Patients",
        items: [
          "UHID issued on first visit, permanent thereafter",
          "Search by name or phone, full history on one screen",
          "Twenty seconds to register someone new",
          "Visits, prescriptions and bills tied to the same record",
        ],
      },
      {
        area: "The OPD day",
        items: [
          "Live queue shared between front desk and doctor",
          "Token numbers issued and printed on arrival",
          "Appointments booked by slot, with the day at a glance",
          "Follow-up date set while the prescription is still open",
        ],
      },
      {
        area: "Consulting room",
        items: [
          "Vitals, complaints, diagnosis and prescription on one page",
          "Last visit visible beside the current one",
          "Medicines picked from the clinic’s own list with 1-0-1 style dosing",
          "Print on letterhead or send to the patient on WhatsApp",
        ],
      },
      {
        area: "Money",
        items: [
          "Consultation fees, procedures, discounts and GST",
          "Cash, UPI and card recorded per bill",
          "Pending payments visible rather than remembered",
          "GST invoices and revenue and footfall reports",
        ],
      },
      {
        area: "Pharmacy stock",
        items: [
          "What is dispensed tracked against what is held",
          "Low-stock warnings before something runs out",
          "Expiry warnings before a strip becomes unusable",
          "No parallel spreadsheet to keep in step",
        ],
      },
    ],
    stack: ["Next.js", "PostgreSQL", "Prisma", "Razorpay", "WhatsApp delivery"],
    results: [],
  },

  myinventory: {
    metaTitle: "MyInventory — Retail Stock & Billing Software",
    metaDescription:
      "How we built MyInventory: GST-ready retail billing, barcode stock control, multi-store inventory, home delivery, and an online storefront on one system.",
    h1: "MyInventory",
    standfirst:
      "Retail software that carries a sale from the barcode scan to the invoice, the return, the delivery, and the online shop — without the numbers ever disagreeing.",
    problem: [
      "Most inventory software stops at counting boxes. The shop keeps a stock system, then a separate billing counter, then a spreadsheet for home delivery, and increasingly a website someone updates by hand. Every one of those holds a version of the same figure, and they drift apart within a week.",
      "The cost shows up quietly: an item sold that the website still lists, a return that adjusted the refund but not the stock, a supplier order placed against a count nobody trusts. Staff learn to check two places before answering a customer, which is the point at which the software has started costing more than it saves.",
      "MyInventory was built to close that gap — one catalogue, one stock figure, and every transaction that touches it going through the same system.",
    ],
    decisions: [
      {
        title: "The sale continues past the till",
        body: "Billing, returns, home delivery, and the online storefront all read and write the same stock record. A return pulls up the original bill, and the refund, the tax, and the stock move together rather than as three separate corrections someone has to remember.",
      },
      {
        title: "Barcodes validated before they reach the shelf",
        body: "Duplicate barcodes are the classic retail data problem — two products sharing a code means every scan is a coin toss. Codes are checked for uniqueness at the point an item is created, not discovered later at the counter.",
      },
      {
        title: "One catalogue serves the shop and the shelf",
        body: "The storefront is not a second system with its own product list. It reads the same items, the same prices, and the same photographs, so the website cannot advertise something the shop knows is out of stock.",
      },
      {
        title: "Sessions that actually end",
        body: "Logging out blacklists the token, so a copied session cannot be replayed. The sign-in route is rate limited, roles decide which half of the app a user sees, and an audit log records what happened and who was signed in — readable inside the app, not buried in a server file.",
      },
      {
        title: "Configuration without a redeploy",
        body: "Currency, invoice prefix, low-stock threshold, and the wording of every outgoing email are settings. Shops change these; needing a developer for it makes the software feel rented rather than owned.",
      },
    ],
    built: [
      {
        area: "Stock and catalogue",
        items: [
          "Items with HSN code, barcode, unit, category, and supplier",
          "Bulk import of an entire price list from Excel",
          "Product images to object storage, swappable without touching the listing",
          "Custom filters — brand, weight, flavour, organic — defined per shop",
        ],
      },
      {
        area: "Counter",
        items: [
          "Barcode scanning straight into the bill",
          "Cash, card, and UPI, including a payment split across two methods",
          "GST handled per line at the applicable rate",
          "Returns resolved against the original invoice",
        ],
      },
      {
        area: "Beyond the shop",
        items: [
          "Home delivery orders taken and tracked through to the door",
          "Customer-facing storefront with carts, wishlists, saved addresses, and reviews",
          "Order tracking and status visible to both sides",
          "Multi-store stock, with each outlet's position kept separate and comparable",
        ],
      },
      {
        area: "Dashboard",
        items: [
          "Twelve views built in — no report to configure before the first useful number",
          "Sales trend over a chosen range with the payment split beside it",
          "Top products and the ones that stopped moving",
          "Store and staff performance, ranked and comparable",
          "Stock alerts and invoice status — paid, pending, dispatched",
        ],
      },
      {
        area: "Access and accountability",
        items: [
          "Password sign-in, or a code mailed to staff at a busy counter",
          "Role-based screens for owners and counter operators",
          "Token blacklisting on logout and rate limiting on sign-in",
          "Audit log and staff hours drawn from the same record",
        ],
      },
    ],
    stack: ["PostgreSQL", "Node.js", "React", "Object storage", "Role-based auth"],
    results: [],
  },

  growthai: {
    metaTitle: "GrowthAI — AI Marketing and SEO Automation",
    metaDescription:
      "How we built GrowthAI: an AI manager that audits a site, tracks keywords, replies to Google reviews and schedules social posts for local businesses.",
    h1: "GrowthAI",
    standfirst:
      "The marketing work a local business never gets around to — audits, keywords, reviews, posts — run daily by an AI manager you can question in plain English.",
    problem: [
      "A small business does not lose to its competitors on quality. It loses on upkeep. The Google Business Profile goes unanswered for three weeks, the keywords nobody tracks slide down a page, the social account posts twice in a good month, and none of it is anyone's actual job.",
      "The usual fix is an agency retainer, and the usual complaint about that retainer is that the work is invisible. A report lands at the end of the month describing activity that cannot be checked, and the owner learns nothing about their own business that they could act on tomorrow.",
      "GrowthAI was built for the gap in between: the tools and the data in one place, the routine work automated, and an assistant that answers from the connected accounts rather than from a template — so the owner can ask what is happening and get a figure, not a summary.",
    ],
    decisions: [
      {
        title: "The assistant answers from connected data, not from guesswork",
        body: "The AI manager is wired to the accounts the business already has — Google Business Profile, Analytics, Search Console, Facebook, Instagram, LinkedIn. Asking how the month went returns traffic, leads, followers and rating from those sources, which is the difference between an assistant and a chatbot.",
      },
      {
        title: "Recommendation and execution live in the same conversation",
        body: "Advice that ends at advice is another thing to do later. When the assistant suggests replying to three pending reviews or publishing two posts against the top keywords, it can draft and carry out that work from the same thread.",
      },
      {
        title: "Automation runs on a permission, not on trust",
        body: "Configuring the agent is its own onboarding step: goals, audience, content preferences, and what the AI is allowed to do unattended. Publishing without approval is a setting a business turns on deliberately, not a default it discovers after the fact.",
      },
      {
        title: "Connections are OAuth, one click, revocable",
        body: "Every integration is an authorisation the business grants and can withdraw from the provider's own settings. No account passwords are handed over, which is the only version of this a careful owner should agree to.",
      },
      {
        title: "Approval is the default, autopilot is the choice",
        body: "Everything the AI writes waits for a human yes before it is published. Autopilot exists for businesses that want it, as a mode they switch on — because the first time software posts to a company's own Instagram unasked is the last time that company trusts it.",
      },
      {
        title: "One tenant cannot see another",
        body: "Each business is isolated at the tenant level, with encrypted credentials, stored API tokens kept out of reach, JWT sessions and role-based access. An agency running fifty businesses on one login is a data-separation problem before it is a feature.",
      },
      {
        title: "A score that can be explained",
        body: "The Growth Score out of 100 is assembled from things the owner can go and change — profile completeness, reviews and rating, SEO health, keywords tracked, content activity, automation in use, and whether the business details match across platforms. A number nobody can account for is a number nobody acts on.",
      },
      {
        title: "Priced per business, so an agency can run many",
        body: "Plans scale on the three things that actually consume capacity — businesses managed, keywords tracked, AI credits — from a single shop on the starter plan to fifty under one agency login, with every integration included at each tier rather than withheld as an upsell.",
      },
    ],
    built: [
      {
        area: "AI business manager",
        items: [
          "Conversational assistant scoped to one business and its connected accounts",
          "Performance answers with the period-on-period change beside each figure",
          "Growth Score and SEO Health on the dashboard, with the recommendation that moves them",
          "Tasks executed from the conversation rather than handed back as a to-do list",
        ],
      },
      {
        area: "Search",
        items: [
          "Automated website audits with actionable findings",
          "Keyword tracking with position history",
          "Competitor analysis against the same keyword set",
          "Search Console and Analytics read directly, not re-keyed",
        ],
      },
      {
        area: "Local presence",
        items: [
          "Google Business Profile connected and optimised",
          "Reviews surfaced with AI-drafted replies for approval",
          "Impressions and local visibility tracked over time",
        ],
      },
      {
        area: "Content and social",
        items: [
          "Posts, captions and hashtags generated per channel",
          "Content calendar with scheduled publishing",
          "Facebook, Instagram and LinkedIn from one queue",
        ],
      },
      {
        area: "Reporting and automation",
        items: [
          "Website traffic, leads, social engagement and revenue in one view",
          "Monthly AI-written growth report",
          "Autopilot for content, SEO monitoring, lead follow-ups and daily tasks",
          "Five-step onboarding: business, connections, agent configuration, automation, monitoring",
          "The whole account can be set up by talking to the assistant, for owners who would rather not fill forms",
          "Fourteen-day trial with full access and no card, then plans from ₹999 a month",
        ],
      },
      {
        area: "Access and isolation",
        items: [
          "Tenant-level separation between businesses on the same account",
          "JWT sessions with role-based access",
          "Encrypted credentials and stored integration tokens",
          "Connections revocable from the provider at any time",
        ],
      },
    ],
    stack: ["Next.js", "Vercel", "OAuth app connections", "LLM content generation", "Scheduled automation"],
    screenshots: [
      {
        src: "/products/growthai/onboarding.jpg",
        width: 1280,
        height: 1010,
        alt: "GrowthAI onboarding: five numbered steps from adding the business to monitoring performance",
        caption: "Setup is five steps — business details, account connections, agent configuration, automation, then monitoring. The AI analyses the site and the competitors at step one.",
      },
      {
        src: "/products/growthai/before-after.jpg",
        width: 1280,
        height: 800,
        alt: "GrowthAI: the manual marketing routine on the left against the automated one on the right",
        caption: "The product's own framing of what it replaces: manual posting, untracked keywords and unanswered reviews on one side, scheduled content and monitored rankings on the other.",
      },
      {
        src: "/products/growthai/pricing.jpg",
        width: 1280,
        height: 800,
        alt: "GrowthAI pricing: free trial, Starter, Growth, Business Pro and Agency tiers with their limits",
        caption: "Five tiers scaling on businesses, keywords and AI credits — every integration and the assistant included at each one, so nothing useful is held back for the top plan.",
      },
    ],
    results: [],
  },

  educationcloud: {
    metaTitle: "EducationCloud — School Management Software",
    metaDescription:
      "How we built EducationCloud: a school portal covering students, teachers, homework, exams, fees, a parent app, an AI assistant, and the PM POSHAN workflow.",
    h1: "EducationCloud",
    standfirst:
      "A school management portal covering students, teachers, houses, homework, exams, and fees — with a parent app, online payments, and the PM POSHAN mid-day meal workflow built in.",
    problem: [
      "A school runs on more separate records than most businesses. Attendance in one register, marks in another, fees in a ledger, homework on a whiteboard, and the house points on a noticeboard someone updates on Fridays. Each is maintained by a different person, and none of them can answer a parent's question without three of those people being available.",
      "Software exists for this, but most of it is built for the administrator and forgets that a school has five kinds of user. A teacher marking attendance between periods, a student checking what is due tomorrow, and a parent following two children in different classes all need different things from the same data.",
      "EducationCloud was built as one portal with roles that genuinely differ, so each of those people opens the same system and gets their own half of it.",
    ],
    decisions: [
      {
        title: "Five role types, not one with permissions bolted on",
        body: "Admins, teachers, students, parents, and staff each get an interface shaped around what they came to do. A parent login follows every child they have in one place rather than requiring a separate account per student.",
      },
      {
        title: "The assistant answers from the school's own data",
        body: "A built-in assistant handles the questions that otherwise reach the office — when homework is due, which house a student is in, what the fee position is. It answers from that school's records, so it is useful rather than generically conversational.",
      },
      {
        title: "PM POSHAN treated as a first-class workflow",
        body: "Government and aided schools run the mid-day meal scheme on paperwork that has to reconcile at the end of every month. The system logs the daily meal, costs it against the scheme norms, draws down foodgrain, books the cooking cost, and produces MDM-MIS-ready summaries — turning a monthly reconciliation exercise into a daily few seconds.",
      },
      {
        title: "Fees collected where the parent already is",
        body: "Fee structures, bills, and concessions in the system; payment online through Razorpay; receipts reconciled automatically. Defaulter and collection reports come from the same records rather than a parallel spreadsheet.",
      },
      {
        title: "Messages reach people on the channel they read",
        body: "In-app, email, SMS, and WhatsApp, with absence and fee reminders sent automatically and circulars targeted at the right audience instead of everyone.",
      },
    ],
    built: [
      {
        area: "People",
        items: [
          "Student directory that stays fast at scale, with class and section filters",
          "Teacher records with qualifications, specialisation, and class-teacher assignments",
          "Roll numbers, guardians, photographs, and ID cards",
          "Students reassigned between classes and sections in one action",
        ],
      },
      {
        area: "Academics",
        items: [
          "Month-view homework calendar with due-date badges and reminders",
          "Class-level syllabus by type, with file attachments per subject",
          "Sections, subjects, and rosters",
          "Exams, results, and report cards on demand",
        ],
      },
      {
        area: "School life",
        items: [
          "Houses with points, captains, and live standings",
          "Extracurricular activities with coaches, venues, and schedules",
          "Admin-managed activity categories — sports, dance, quiz, music, art",
          "House rosters students can browse",
        ],
      },
      {
        area: "Parents and fees",
        items: [
          "One parent login following every child",
          "Attendance, homework, results, and fees in the parent view",
          "Online fee payment with auto-reconciled receipts",
          "Automatic absence and fee alerts",
        ],
      },
      {
        area: "Operations",
        items: [
          "PM POSHAN daily meals register, foodgrain stock, and cooking-cost funds",
          "MDM-MIS ready monthly summaries with foodgrain and fund reconciliation",
          "Device management for tablets, laptops, and projectors, tracked by QR code",
          "Warranty, repair, and issue history from purchase to scrap",
        ],
      },
    ],
    stack: ["Cloud-hosted", "Role-based access", "Razorpay", "SMS & WhatsApp delivery", "AI assistant"],
    results: [],
  },
};
