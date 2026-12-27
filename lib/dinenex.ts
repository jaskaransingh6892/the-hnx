import type { LucideIcon } from "lucide-react";
import {
  Bell,
  Bike,
  Boxes,
  Building2,
  Calculator,
  ChefHat,
  ClipboardList,
  Clock,
  Coffee,
  CreditCard,
  Croissant,
  Database,
  Globe,
  HeartHandshake,
  History,
  Hotel,
  KeyRound,
  Languages,
  LayoutDashboard,
  LineChart,
  Lock,
  Network,
  Package,
  QrCode,
  Receipt,
  ScrollText,
  ShieldCheck,
  Soup,
  Sparkles,
  Split,
  Store,
  Timer,
  TrendingUp,
  Truck,
  UserCog,
  Users,
  UtensilsCrossed,
  Warehouse,
  Wallet,
  WifiOff,
  Wine,
} from "lucide-react";

/**
 * DineNex product content.
 *
 * Every claim here traces back to the DineNex repository — its README,
 * DEVELOPMENT_PROGRESS.md and `src/content/marketing/`. That project refuses
 * to describe unbuilt modules in the present tense, and this page keeps the
 * same rule: each feature carries a status, and the roadmap phases below are
 * the same ones the DineNex team actually works to.
 *
 * Nothing on this page invents a customer, a statistic, a rating or an
 * integration. There are no testimonials and no "trusted by N restaurants",
 * because DineNex has not launched and inventing one would be a lie that
 * outlives the launch.
 */

/**
 * `available` is running today. `rolling-out` is on the roadmap with a phase
 * number — written as plainly as that, rather than in a present tense the
 * software has not earned.
 */
export type DineNexStatus = "available" | "rolling-out";

export type DineNexFeature = {
  name: string;
  icon: LucideIcon;
  status: DineNexStatus;
  /** Roadmap phase, shown when the feature is still being built. */
  phase?: number;
  /** What the feature does. */
  what: string;
  /** How it works, mechanically. */
  how: string;
  /** Why it matters to the person paying for it. */
  benefit: string;
  /** A concrete situation, so the benefit is not an abstraction. */
  useCase: string;
};

export type DineNexCategory = {
  id: string;
  label: string;
  icon: LucideIcon;
  summary: string;
  features: DineNexFeature[];
};

export const dinenex = {
  name: "DineNex",
  tagline: "The Next Generation of Dining",
  category: "Restaurant Management",
  summary: "One platform from the till to the trial balance.",
  /** Shown in the hero. Describes the platform, not a promise about it. */
  intro:
    "An AI-powered, multi-tenant restaurant platform that runs the counter, the kitchen, the store room and the books together — so a dish sold at the counter moves stock, costs a recipe and posts to the ledger without anyone re-typing it.",
} as const;

/* ------------------------------------------------------------------
   WHAT IS DINENEX
------------------------------------------------------------------ */

export const overview: string[] = [
  "Most restaurants do not run on one system. They run on a till, a spreadsheet, a WhatsApp group and an accountant who sees the numbers a month after the month ended. Each part works; none of them agree. The same dish ends up priced three ways, and somebody re-types yesterday's sales every morning.",
  "DineNex is built as a single platform instead. The point of sale, the kitchen screen, the store room, the roster and the ledger share one set of records, so a figure is entered once and stays consistent everywhere it appears. Sell a biryani and the rice and meat leave stock at the quantities the recipe states, the plate cost updates, and the sale posts to the books as it happens.",
  "It is multi-tenant and multi-branch from the foundation rather than as an upgrade sold later. Branches keep their own menus, prices, taxes, stock and staff, and roll up into consolidated reporting — which is what makes a food-court counter and a flagship restaurant workable under one account.",
  "DineNex is built by The HNX Private Limited and is shipping in phases. The foundation, multi-branch organization management, menu and recipes, the digital menu, staff access control, and the whole of the restaurant application — orders, the point of sale, GST billing, the cash drawer and offline trading — are built today. The kitchen display, inventory, accounting, loyalty, online ordering and AI modules are being built in sequence, each against a numbered phase. Every feature below says plainly which state it is in.",
];

/* ------------------------------------------------------------------
   HOW IT WORKS
------------------------------------------------------------------ */

export type WorkflowStep = {
  title: string;
  description: string;
  outcome: string;
};

/** The real onboarding path, from DineNex's eight-step setup wizard. */
export const workflow: WorkflowStep[] = [
  {
    title: "Create your organization",
    description:
      "Tell DineNex what kind of business you run. It sets up your localization, tax mode and first branch in one step — currency, time zone, language and whether you price inclusive or exclusive of tax.",
    outcome: "Your business exists as its own isolated tenant, with one branch ready to configure.",
  },
  {
    title: "Configure your branches",
    description:
      "Each outlet gets its own code, address, time zone, opening hours and service types. A central kitchen takes no walk-ins; a franchise site reports into the group; a mall counter runs different prices from the flagship.",
    outcome: "Every branch has the shape it actually trades in, not a copy of head office.",
  },
  {
    title: "Build your menu and bring your team on",
    description:
      "Categories, items, variants and modifiers, with prices and availability overridable per branch, and recipes behind the dishes. Then invite staff and grant roles organization-wide or at specific branches.",
    outcome:
      "A cashier gets the till, a chef gets the kitchen screen, and neither can open the other's screens.",
  },
  {
    title: "Trade, then watch the numbers keep themselves current",
    description:
      "Take orders at the counter, from the table or online. Stock depletes against recipes, settlements post to the ledger, and attendance accumulates from the shifts people actually worked.",
    outcome:
      "The day book is current by definition, rather than reconstructed from receipts at month end.",
  },
];

/* ------------------------------------------------------------------
   FEATURE DIRECTORY
------------------------------------------------------------------ */

export const featureCategories: DineNexCategory[] = [
  {
    id: "organization",
    label: "Multi-branch & organization",
    icon: Building2,
    summary:
      "Outlets, brands, franchise sites and central kitchens under one organization, with consolidated reporting across the group.",
    features: [
      {
        name: "Branch-specific operations",
        icon: Store,
        status: "available",
        what: "Menus, prices, taxes, service types, opening hours and staff are all set per branch.",
        how: "The menu belongs to the organization; price, tax and availability are overridable at each branch, and each branch carries its own code onto receipts and kitchen tickets.",
        benefit:
          "A second outlet stops doubling the admin, because it inherits everything it should and overrides only what genuinely differs.",
        useCase:
          "The same paneer tikka sells at one price in a mall food court and another at the flagship, from one menu you maintain once.",
      },
      {
        name: "Brands, franchises and central kitchens",
        icon: Network,
        status: "available",
        what: "Several brands, franchise-operated sites and production kitchens can live inside one organization.",
        how: "Branches are typed — outlet, central kitchen, franchise site or warehouse — and each type gets the service capabilities that make sense for it.",
        benefit:
          "Group operators get one set of numbers across formats instead of reconciling separate systems per brand.",
        useCase:
          "A central kitchen that takes no walk-in orders still reports into the same consolidated accounts as the outlets it supplies.",
      },
      {
        name: "Staff across multiple branches",
        icon: Users,
        status: "available",
        what: "One person, one login, different roles at different outlets.",
        how: "Permission grants are either organization-wide or scoped to named branches, and are recomputed from your roles on every request.",
        benefit:
          "No duplicate accounts to keep in step, and revoking someone's access at one site does not disturb the other.",
        useCase:
          "A manager at one branch who covers cashier shifts at another holds a single account, not two.",
      },
      {
        name: "Branch time zones and localization",
        icon: Globe,
        status: "available",
        what: "Currency, time zone, date format, tax mode and language are configurable per organization and per branch.",
        how: "Timestamps are stored in UTC and rendered in the branch's own zone, so a group spanning regions still closes each day correctly.",
        benefit: "Trading days line up with the branch that traded them, not with head office.",
        useCase: "A group operating across time zones gets a day book per branch that actually matches its own midnight.",
      },
    ],
  },
  {
    id: "menu",
    label: "Menu & recipes",
    icon: UtensilsCrossed,
    summary:
      "The menu every channel reads from, with the recipes and costs behind each dish.",
    features: [
      {
        name: "Menu structure",
        icon: ScrollText,
        status: "available",
        what: "Categories, items, variants and modifiers, with per-branch pricing and availability.",
        how: "One organization-level menu with branch overrides, so a change published once reaches every channel that reads it.",
        benefit: "The same dish stops being priced three different ways across the till, the menu card and the ordering site.",
        useCase: "Marking a dish sold out removes it from the counter and the digital menu at the same moment.",
      },
      {
        name: "Recipes and plate cost",
        icon: Soup,
        status: "available",
        what: "Ingredient quantities, yields and portion sizes behind each dish, including nested sub-recipes.",
        how: "A base gravy or dough is itself a recipe, so a dish built on it inherits that cost rather than restating it.",
        benefit:
          "You can see contribution margin per dish, not just revenue — which is the figure that decides what stays on the menu.",
        useCase:
          "When a supplier raises the price of an ingredient, every dish built on it reprices its own cost.",
      },
      {
        name: "Digital menu",
        icon: Languages,
        status: "available",
        what: "A public menu for a branch, with photos, descriptions, allergens and dietary marks.",
        how: "Served per branch from the live menu, in English, Hindi and Punjabi with matched typefaces rather than a system fallback.",
        benefit: "There is no printed menu to go stale, and no separate copy to keep in step.",
        useCase: "A price change published at 11am is what a guest sees on their phone at 11am.",
      },
    ],
  },
  {
    id: "access",
    label: "Staff access & permissions",
    icon: UserCog,
    summary:
      "Who can see and do what, re-checked on every request rather than trusted from a token.",
    features: [
      {
        name: "Roles that match the job",
        icon: KeyRound,
        status: "available",
        what: "Default roles for the jobs a restaurant actually has, plus custom roles with granular permissions.",
        how: "130 permission keys and 18 default roles, with a rank system that prevents anyone granting access above their own level.",
        benefit:
          "A new cashier is productive without a week of training, because the screen only contains their job.",
        useCase: "A cashier never sees an admin console; a chef never scrolls a financial report.",
      },
      {
        name: "Staff invitations",
        icon: Users,
        status: "available",
        what: "Invite staff by email and grant roles organization-wide or at named branches.",
        how: "Invitations are expiring, single-use links rather than shared credentials.",
        benefit: "Onboarding and offboarding are both one action, with no password passed around a group chat.",
        useCase: "A seasonal hire gets access to one branch for one season, and it lapses on its own.",
      },
      {
        name: "Audit trail",
        icon: History,
        status: "available",
        what: "An append-only record of who changed what, and when.",
        how: "Audit entries are written inside the same database transaction as the change they describe, so the log cannot record something that rolled back or miss something that committed.",
        benefit: "Disputes about a void, a discount or a price change are settled by the record rather than by memory.",
        useCase: "A discount applied at 9pm on a Saturday has a name attached to it on Monday morning.",
      },
    ],
  },
  {
    id: "pos",
    label: "POS & billing",
    icon: Receipt,
    summary: "A till built for a full dining room — and for the moment the internet drops.",
    features: [
      {
        name: "Offline-capable point of sale",
        icon: WifiOff,
        status: "available",
        what: "Dine-in, takeaway, delivery and QR orders on one screen, which keeps selling through an outage.",
        how: "The menu, open tables and every order taken offline are held locally and replayed in order when the line returns, each carrying an idempotency key so a retry cannot duplicate a bill.",
        benefit:
          "A dropped connection on a Saturday night stops being the thing that closes the counter.",
        useCase:
          "Forty open tables keep trading through a broadband failure, and every bill reconciles once the line is back.",
      },
      {
        name: "Splitting and settlement",
        icon: Split,
        status: "available",
        what: "Split by amount, by item or evenly, and settle across cash, card, UPI and wallet including part payments.",
        how: "Discounts are applied at line or bill level behind a permission gate, and void and refund are separate actions so a settled bill cannot be quietly edited.",
        benefit: "The counter stops being the bottleneck when a table of twelve wants eight bills.",
        useCase: "A group splits a bill three ways across two cards and cash, and the drawer still reconciles.",
      },
      {
        name: "Shift and drawer control",
        icon: Wallet,
        status: "available",
        what: "Open and close a drawer shift with a declared float, with pay-ins and pay-outs recorded against a reason.",
        how: "Cash is counted blind at close; the variance is shown only to a manager, alongside every pay-out that explains it.",
        benefit: "Cash accountability belongs to a named person per shift instead of to the day in general.",
        useCase: "A shortfall is traced to one shift and one cashier, with the pay-outs that might explain it listed beside it.",
      },
    ],
  },
  {
    id: "kitchen",
    label: "Kitchen operations",
    icon: ChefHat,
    summary: "Tickets routed to the station that cooks them, timed, and paced to the table.",
    features: [
      {
        name: "Station routing",
        icon: ChefHat,
        status: "rolling-out",
        phase: 6,
        what: "Tickets reach the station that cooks them the moment they are fired.",
        how: "One ticket is split across tandoor, curry, cold and dessert, then reassembled at the pass with a consolidated view.",
        benefit: "The line stops reading every ticket to find the two items that belong to it.",
        useCase: "A dessert station sees only desserts, and the pass still sees the whole table.",
      },
      {
        name: "Timers and course pacing",
        icon: Timer,
        status: "rolling-out",
        phase: 6,
        what: "Live timers per item, and starters that fire while mains hold until the table is ready.",
        how: "Each item carries its own prep time; ticket colour changes as it approaches and passes target.",
        benefit: "Trouble is visible at the pass before it is visible to the guest.",
        useCase: "The kitchen stops cooking a main course that would have sat under the pass for twenty minutes.",
      },
    ],
  },
  {
    id: "inventory",
    label: "Inventory & stock",
    icon: Boxes,
    summary: "Stock that depletes itself as dishes sell, and reorders before the shelf is empty.",
    features: [
      {
        name: "Recipe-linked depletion",
        icon: Package,
        status: "rolling-out",
        phase: 7,
        what: "Selling a dish removes its ingredients from stock at the quantities the recipe states.",
        how: "Purchase units convert to recipe units, and nested sub-recipes deplete through to their raw ingredients.",
        benefit: "The store room figure stops being a guess between counts.",
        useCase: "Sell a biryani and the rice, meat and spice come out of stock without anyone recording it.",
      },
      {
        name: "Reorder points and par levels",
        icon: Warehouse,
        status: "rolling-out",
        phase: 7,
        what: "Par levels per branch, with alerts that account for the supplier's real lead time.",
        how: "Alerts fire against the stock position and the time it actually takes that supplier to deliver.",
        benefit: "A dish stops coming off the menu mid-service because something ran out unnoticed.",
        useCase: "The order goes in on Thursday because Saturday's par level says it has to.",
      },
      {
        name: "Wastage, transfers and counts",
        icon: ClipboardList,
        status: "rolling-out",
        phase: 7,
        what: "Wastage and adjustments against a reason code, inter-branch transfers, and full or partial counts.",
        how: "Counted stock is compared against theoretical stock by item and period, producing a variance figure.",
        benefit: "The gap between what you should have and what you do have becomes a number you can act on.",
        useCase: "A month of quietly disappearing margin is located in one item and one reason code.",
      },
    ],
  },
  {
    id: "accounting",
    label: "Accounting & reports",
    icon: Calculator,
    summary: "Books that close themselves, because every sale posted as it happened.",
    features: [
      {
        name: "Automatic ledger posting",
        icon: Calculator,
        status: "rolling-out",
        phase: 8,
        what: "Sales, purchases, expenses and payroll post to the ledger the moment they occur.",
        how: "A chart of accounts with restaurant-appropriate defaults, manual journals behind approval, and a period close that locks against back-dated edits.",
        benefit: "You stop finding out in May that April was a bad month.",
        useCase: "The day book is current at close of trade rather than at the accountant's convenience.",
      },
      {
        name: "Tax handled the way you price",
        icon: LineChart,
        status: "rolling-out",
        phase: 8,
        what: "Inclusive or exclusive tax, configurable per item and per branch, with summaries by rate and period.",
        how: "Money is a decimal in the database and in the code, never a floating-point number, and the split is computed so net plus tax always equals the gross exactly.",
        benefit: "Figures reconcile without being explained, including across a 400-cover service.",
        useCase: "Tax summaries export straight to your accountant rather than being rebuilt in a spreadsheet.",
      },
    ],
  },
  {
    id: "staff",
    label: "Rosters, attendance & payroll",
    icon: Clock,
    summary: "Shifts, attendance and payroll built from the records the floor already produces.",
    features: [
      {
        name: "Rosters and attendance",
        icon: Clock,
        status: "rolling-out",
        phase: 8,
        what: "Shift rosters by branch and station, with clock in and out and manager correction.",
        how: "Attendance is captured from the POS, the waiter app or a shared device, tied to the branch and shift it belongs to, with corrections audited.",
        benefit: "Overtime becomes visible before it reaches payroll rather than after.",
        useCase: "A disputed shift is checked against the clock record instead of against two recollections.",
      },
      {
        name: "Payroll preparation",
        icon: Receipt,
        status: "rolling-out",
        phase: 8,
        what: "Payroll runs read the attendance that already exists, with approval before anything is finalised.",
        how: "Hours come from the same records the floor produced, so there is no second system to reconcile against.",
        benefit: "Preparing payroll stops being a monthly spreadsheet exercise.",
        useCase: "Leave, overtime and real hours arrive in the payroll run without being re-entered.",
      },
    ],
  },
  {
    id: "customers",
    label: "Customers & loyalty",
    icon: HeartHandshake,
    summary: "A customer history built from real orders, and loyalty that runs off it.",
    features: [
      {
        name: "One profile across channels",
        icon: Users,
        status: "rolling-out",
        phase: 8,
        what: "Dine-in, QR, phone and online orders roll into the same customer record.",
        how: "Profiles carry spend, frequency and recency, plus preferences, allergies and seating notes, with consent-aware contact preferences.",
        benefit: "The history is actually complete, so decisions made from it are not made on a fragment.",
        useCase: "A regular's allergy note is on the profile whichever way they ordered last time.",
      },
      {
        name: "Points, tiers and vouchers",
        icon: CreditCard,
        status: "rolling-out",
        phase: 8,
        what: "Configurable earn and burn rules, tier thresholds and expiry, plus vouchers with usage limits.",
        how: "Manual balance adjustments sit behind a permission and are audited.",
        benefit: "A loyalty scheme runs on what guests actually bought rather than on guesswork.",
        useCase: "Lapsed regulars and weekend-only guests become segments you can act on separately.",
      },
    ],
  },
  {
    id: "ordering",
    label: "QR & online ordering",
    icon: QrCode,
    summary: "Guests ordering from the table or from home, onto the same menu and kitchen queue.",
    features: [
      {
        name: "QR ordering at the table",
        icon: QrCode,
        status: "rolling-out",
        phase: 9,
        what: "A QR code per table opens the live menu on the guest's phone, with no app install or account.",
        how: "The code identifies the table, so orders arrive at the POS with the table already attached — with an optional approval step before they reach the kitchen.",
        benefit: "An order never has to be matched to a guest by hand.",
        useCase: "A table orders a second round without waiting to catch a server's eye.",
      },
      {
        name: "Commission-free online ordering",
        icon: Globe,
        status: "rolling-out",
        phase: 9,
        what: "A branded ordering site per organization, on your own menu and prices.",
        how: "Delivery zones carry their own charges and minimums, and online orders join the same kitchen display as dine-in and takeaway.",
        benefit: "Orders arrive without a per-order commission to an aggregator.",
        useCase: "The kitchen is never surprised by an online order, because it is in the same queue as everything else.",
      },
      {
        name: "Delivery and rider dispatch",
        icon: Bike,
        status: "rolling-out",
        phase: 9,
        what: "Your own delivery fleet, with assignment by zone or by load.",
        how: "Riders get an app showing only their own runs, with proof of delivery and cash-on-delivery reconciliation per rider.",
        benefit: "Delivery stays inside the business rather than being rented from a platform.",
        useCase: "Cash collected on the road is reconciled against the rider who collected it.",
      },
    ],
  },
  {
    id: "ai",
    label: "AI & automation",
    icon: Sparkles,
    summary:
      "AI that reads your own trading data and explains it — read-only, with the figures shown.",
    features: [
      {
        name: "AI business assistant",
        icon: Sparkles,
        status: "rolling-out",
        phase: 11,
        what: "Plain-language questions about your own sales, costs and stock.",
        how: "Answers are computed against your own orders and stock, and arrive with the period and figures behind them. The assistant is read-only — it cannot place an order, adjust stock or move money.",
        benefit:
          "You can check an answer rather than trust it, and a wrong one costs a second opinion rather than a wrong order.",
        useCase:
          "Ask which dishes made the most margin last month — not the most revenue — and see the figures behind the answer.",
      },
      {
        name: "AI marketing drafts",
        icon: TrendingUp,
        status: "rolling-out",
        phase: 11,
        what: "Segments drawn from real order history, with campaign copy and offers drafted for you.",
        how: "Everything is a draft: a person approves before anything reaches a customer, and results are measured against covers.",
        benefit: "Campaigns are built from who actually came back rather than from a persona.",
        useCase: "A lapsed-regulars offer is drafted, reviewed, then sent — not sent automatically.",
      },
      {
        name: "AI voice receptionist",
        icon: Bell,
        status: "rolling-out",
        phase: 11,
        what: "A voice assistant that takes reservations and routine enquiries when the floor cannot reach the phone.",
        how: "It works from your real availability and hands over to a person the moment it should.",
        benefit: "The phone stops going unanswered during service, which is when it rings most.",
        useCase: "An 8pm reservation call is answered while every pair of hands is on the floor.",
      },
    ],
  },
];

/* ------------------------------------------------------------------
   WHO IT IS FOR
------------------------------------------------------------------ */

export type Audience = {
  icon: LucideIcon;
  label: string;
  description: string;
};

/** The fourteen formats DineNex is built to run. */
export const audiences: Audience[] = [
  { icon: UtensilsCrossed, label: "Restaurants", description: "Full-service dine-in, casual through to fine dining." },
  { icon: Coffee, label: "Cafés", description: "Counter service with table seating." },
  { icon: Coffee, label: "Coffee shops", description: "High volume, small tickets, fast queues." },
  { icon: Croissant, label: "Bakeries", description: "Production batches, counts and markdowns." },
  { icon: Wine, label: "Bars and pubs", description: "Tabs, late trading days and stock control." },
  { icon: Hotel, label: "Hotels", description: "Several F&B outlets under one roof." },
  { icon: Truck, label: "Cloud kitchens", description: "Multiple brands, one line, delivery only." },
  { icon: Truck, label: "Food trucks", description: "One till, patchy signal, no back office." },
  { icon: Store, label: "Food courts", description: "Many counters, shared seating, one operator." },
  { icon: Timer, label: "Quick service", description: "Speed of service is the whole product." },
  { icon: UtensilsCrossed, label: "Fine dining", description: "Courses, pacing and a long service." },
  { icon: Network, label: "Franchises", description: "Brand standards, partner-operated sites." },
  { icon: Building2, label: "Multi-branch chains", description: "Many outlets, one set of numbers." },
  { icon: ClipboardList, label: "Catering", description: "Events, quotes and production planning." },
];

/* ------------------------------------------------------------------
   PROBLEMS IT EXISTS TO FIX
------------------------------------------------------------------ */

export type ProblemEntry = {
  icon: LucideIcon;
  problem: string;
  consequence: string;
  answer: string;
};

export const problems: ProblemEntry[] = [
  {
    icon: WifiOff,
    problem: "The internet drops mid-service",
    consequence:
      "Forty open tables and a till that will not print a bill, at the worst possible moment on a Saturday.",
    answer:
      "The POS holds the menu, the open tables and every order taken offline, then syncs each one exactly once when the line comes back.",
  },
  {
    icon: Boxes,
    problem: "Nobody knows what is actually in the store room",
    consequence:
      "A dish comes off the menu mid-service, or a month of margin vanishes into wastage nobody recorded.",
    answer:
      "Recipes deduct stock as dishes sell, wastage is recorded against a reason, and reorder points fire before the shelf is empty.",
  },
  {
    icon: Calculator,
    problem: "The books are a month behind the floor",
    consequence:
      "You find out in May that April was a bad month, when there is nothing left to do about it.",
    answer:
      "Every sale, purchase and expense posts to the ledger as it happens, so the day book is current by definition.",
  },
  {
    icon: Network,
    problem: "Five systems that do not talk to each other",
    consequence:
      "The same dish is priced three ways, and somebody re-types yesterday's sales into a spreadsheet every morning.",
    answer:
      "One platform from the till to the trial balance. A dish sold at the counter moves stock, costs a recipe and posts to the books without being re-entered.",
  },
  {
    icon: Users,
    problem: "Staff turnover means constant retraining",
    consequence:
      "A new cashier needs a week on the till, and every week of that is slower service and more mistakes.",
    answer:
      "Each role gets a screen shaped around its job. A cashier never sees an admin console; a chef never scrolls a report.",
  },
  {
    icon: Building2,
    problem: "A second outlet doubles the admin, not the revenue",
    consequence:
      "Two sets of menus, two sets of staff, two sets of numbers, and no way to compare them honestly.",
    answer:
      "Branches share one organization with their own prices, stock and staff, rolling up into consolidated reporting.",
  },
];

/* ------------------------------------------------------------------
   SECURITY
------------------------------------------------------------------ */

export type SecurityPoint = {
  icon: LucideIcon;
  title: string;
  description: string;
};

/**
 * Kept to things that are structurally true of the system rather than to
 * numbers nobody can check. No uptime percentage appears here, because
 * publishing one without a measured SLA would be a guess.
 */
export const security: SecurityPoint[] = [
  {
    icon: ShieldCheck,
    title: "Two layers of tenant isolation",
    description:
      "Every database query is automatically filtered to your organization, and PostgreSQL row-level security enforces the same boundary inside the database for transactional work. Either alone would stop a cross-tenant read; both are present deliberately.",
  },
  {
    icon: Lock,
    title: "Permissions re-checked every request",
    description:
      "Access is recomputed from your roles on each request rather than read from a session token, so revoking someone's access takes effect immediately instead of whenever their session expires.",
  },
  {
    icon: History,
    title: "An audit trail that cannot miss a change",
    description:
      "Audit entries are written in the same database transaction as the change they describe, so the log cannot record something that rolled back, nor miss something that committed.",
  },
  {
    icon: Calculator,
    title: "Money handled as decimals",
    description:
      "Every monetary value is a decimal in the database and in the code, never a floating-point number. Tax splits are computed so net plus tax always equals the gross exactly.",
  },
  {
    icon: Database,
    title: "Idempotent by design",
    description:
      "Payments, orders and stock movements carry idempotency keys. A retried request returns the original result instead of charging a guest twice.",
  },
  {
    icon: KeyRound,
    title: "Your data stays in your tenant",
    description:
      "AI features read your own data to answer your own questions. Your data is not used as training material and is never mixed with another organization's.",
  },
];

/* ------------------------------------------------------------------
   WHY DINENEX
------------------------------------------------------------------ */

export type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const benefits: Benefit[] = [
  {
    icon: Network,
    title: "One platform, not five",
    description:
      "Till, kitchen, store room, roster and ledger share one set of records, so a figure is entered once and agrees everywhere.",
  },
  {
    icon: Building2,
    title: "Multi-branch from the foundation",
    description:
      "Branches and brands are part of the data model, not an enterprise tier sold later when you outgrow the product.",
  },
  {
    icon: WifiOff,
    title: "Built for a real service",
    description:
      "Offline trading, idempotent orders and blind cash close exist because Saturday night is when software is tested properly.",
  },
  {
    icon: LayoutDashboard,
    title: "A screen per job",
    description:
      "Roles decide the interface, so training a new cashier does not mean touring an admin console.",
  },
  {
    icon: LineChart,
    title: "Numbers that reconcile",
    description:
      "Decimal money end to end, exact tax splits, and reports built from the same ledger the till writes to.",
  },
  {
    icon: ShieldCheck,
    title: "Honest about what is built",
    description:
      "Unbuilt modules are labelled with the phase they are due in rather than described in the present tense. The roadmap is public, not implied.",
  },
];

/* ------------------------------------------------------------------
   FAQ
------------------------------------------------------------------ */

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "What is DineNex?",
    answer:
      "DineNex is an AI-powered, multi-tenant restaurant management platform built by The HNX Private Limited. It runs the counter, the kitchen, the store room and the books on one platform, so a dish sold at the till moves stock, costs a recipe and posts to the ledger without being re-entered anywhere.",
  },
  {
    question: "Is DineNex ready to run my restaurant today?",
    answer:
      "The trading core is built: orders, the point of sale, GST billing, the cash drawer, offline operation, the menu and recipes, branch management and staff access control. What is not built yet is the kitchen display, inventory, accounting, loyalty, online ordering and the AI modules — each is labelled on this page with the numbered phase it is due in. One honest caveat: DineNex has not yet been run against a live production database, so the sensible next step is a demo and a pilot rather than a same-week switchover.",
  },
  {
    question: "Who can use DineNex?",
    answer:
      "It is built for fourteen formats: restaurants, cafés, coffee shops, bakeries, bars and pubs, hotels, cloud kitchens, food trucks, food courts, quick-service and fine-dining outlets, franchises, multi-branch chains and catering businesses.",
  },
  {
    question: "Can I use it with more than one outlet?",
    answer:
      "Yes, and that is a core part of the design rather than an upgrade path bolted on later. Branches each have their own menu prices, stock, staff and reports, and roll up into consolidated reporting. Multiple brands, franchise partners and central kitchens are all supported under one organization.",
  },
  {
    question: "Does it work without an internet connection?",
    answer:
      "The point of sale keeps trading through an outage: it holds the menu, open tables and every order taken offline, and replays each one exactly once when connectivity returns, each carrying an idempotency key so a retry cannot duplicate a bill. Reports, AI and online payments need a connection, because they genuinely cannot work without one.",
  },
  {
    question: "Which languages does it support?",
    answer:
      "English, Hindi and Punjabi, with the Devanagari and Gurmukhi typefaces loaded so menus and receipts render properly rather than falling back to a system font. Currency, time zone, date format and tax mode are all configurable for operating outside India.",
  },
  {
    question: "How is my data kept separate from other restaurants?",
    answer:
      "Each restaurant business is a separate tenant. Isolation is enforced twice over: once at the query layer, which filters every database read and write to your organization, and again by PostgreSQL row-level security inside the database. Both are tested automatically on every build.",
  },
  {
    question: "Does DineNex support multiple users and different roles?",
    answer:
      "Yes. There are 130 permission keys and 18 default roles, grantable organization-wide or at named branches, plus custom roles. A rank system prevents anyone granting access above their own level, and permissions are recomputed on every request rather than trusted from a session token.",
  },
  {
    question: "Can I export my data if I leave?",
    answer:
      "Yes. Orders, customers, stock and financial records are exportable. Your trading history is yours, and a platform that holds it hostage is not one worth trusting with it in the first place.",
  },
  {
    question: "How do I get started or request a demo?",
    answer:
      "Send an enquiry through the contact form on this site and it reaches the team building DineNex. Tell us the format you run and how many outlets, and we will walk you through what is live today and what is still being built.",
  },
];
