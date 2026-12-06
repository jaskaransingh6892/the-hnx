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
    metaTitle: "MyInventory — Retail Stock & Billing Software Case Study",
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

  concreteiq: {
    metaTitle: "ConcreteIQ — Concrete Cube Testing Software Case Study",
    metaDescription:
      "How we built ConcreteIQ: 7, 14 and 28-day cube tests raised from the casting date, strength and pass/fail derived on submit, numbered reports delivered on WhatsApp with read receipts.",
    h1: "ConcreteIQ",
    standfirst:
      "Quality control for ready-mix concrete plants, built so one entry carries the rest — cast a cube and its three tests, its strength calculations, its numbered report and its delivery to the customer all follow from that.",
    problem: [
      "Cube testing is simple arithmetic repeated hundreds of times. Count seven days from the casting date, then fourteen, then twenty-eight. Divide load by area, three specimens at a time. Compare the average against the specified strength. None of it is hard, and all of it is done by hand, between pours, by someone who also has a plant to run.",
      "So the failures are never interesting ones. A cube is cast on a Friday and nobody notices the 7-day test fell on a holiday. A load is divided on a phone calculator and a digit lands in the wrong column. A report goes out, a correction follows, and now two PDFs with the same number exist in two different WhatsApp threads. Somebody asks whether the customer actually received the report and there is no answer except to ask them.",
      "A ready-mix plant does not lose an argument over the concrete. It loses it over the record of the concrete. ConcreteIQ exists so that the record is a by-product of the work rather than a second job on top of it.",
    ],
    decisions: [
      {
        title: "The schedule is a consequence of casting, not a task",
        body: "Recording a sample — project, plant, grade, casting date — creates its 7, 14 and 28-day tests in the same statement. Nothing is scheduled by a person, so nothing depends on a person remembering, and a duplicate set is not something the system can produce.",
      },
      {
        title: "Strength is derived, never typed",
        body: "Three specimen loads go in; strength, average and PASS or FAIL come back out when the test is submitted. A calculator in the loop is a transcription error waiting for an audit to find it, so the calculator was taken out of the loop.",
      },
      {
        title: "Overdue is computed, not stored",
        body: "Today's, upcoming and overdue are worked out from the scheduled date in the plant's own timezone every time the screen is drawn. A stored status is a status that goes stale the moment a job fails to run; a derived one cannot.",
      },
      {
        title: "A submitted test is frozen",
        body: "Once the loads are in, the test does not change — no edits, no silent corrections. A correction is a new revision of the report, -R1, with a reason attached, and the version already sent stays exactly as it was sent. That is the difference between a quality record and a document.",
      },
      {
        title: "No PDF is ever stored",
        body: "The report number comes from a yearly counter, and a snapshot of customer, project, plant, sample and results is frozen with it. The one-page A4 PDF is rendered from that snapshot on every request. Nothing can drift between the record and the file, because the file does not exist between requests.",
      },
      {
        title: "Delivery status comes back; it is not assumed",
        body: "The report goes out on WhatsApp from the plant's own business number, on an approved template with the PDF as the document header, or by email with the same attachment. Meta's webhook moves each message through queued, sending, sent, delivered and read, and never backwards. 'Did they get it' is a column, not a phone call.",
      },
      {
        title: "Production is all or nothing",
        body: "A production entry takes the project's grade, its active mix design and the cubic metres produced, then writes every material consumption in one row-locked transaction. If a single material is short, nothing is deducted — a half-applied batch is worse than a rejected one.",
      },
    ],
    built: [
      {
        area: "The cube",
        items: [
          "Sample recorded once: project, plant, grade, casting date",
          "7, 14 and 28-day tests created in the same statement",
          "Today's, upcoming and overdue buckets on one screen",
          "A reminder the morning before a test is due",
        ],
      },
      {
        area: "Results",
        items: [
          "Three specimen loads per test, entered as measured",
          "Strength, average and PASS / FAIL derived on submit",
          "Average checked against the specified strength for that age",
          "Submitted tests frozen against later editing",
        ],
      },
      {
        area: "Reports",
        items: [
          "Numbered from a yearly counter, one sequence per plant",
          "A frozen snapshot of the record behind every number",
          "One-page A4 PDF rendered on demand, never stored",
          "Corrections as -R1, -R2, each with a stated reason",
        ],
      },
      {
        area: "Delivery",
        items: [
          "WhatsApp from the plant's own business number, approved template",
          "Email carrying the same PDF to the same recipients",
          "Queued, sent, delivered and read written back by webhook",
          "Recipients held against the project, not retyped per send",
        ],
      },
      {
        area: "Production & inventory",
        items: [
          "One active mix design per grade, locked once it has been used",
          "Production deducts every material in a single transaction",
          "Opening, received, consumed and closing stock per material, per day",
          "Low stock flagged against its alert level on the dashboard",
        ],
      },
      {
        area: "Access",
        items: [
          "Owner, quality control inspector, supervisor and production in-charge roles",
          "Every row scoped to one plant and enforced by the database",
          "Android app for the people who are not at a desk",
          "Windows desktop build for the plant office",
        ],
      },
    ],
    stack: [
      "Next.js",
      "Relational database",
      "WhatsApp Cloud API",
      "Email delivery",
      "Android app",
      "Windows desktop",
    ],
    results: [],
  },

  educationcloud: {
    metaTitle: "EducationCloud — School Management Software Case Study",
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
