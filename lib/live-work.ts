/**
 * The live work wall on the homepage.
 *
 * Every tile here must point at software that is actually running, and every
 * screenshot must be a real capture of that software — no mockups, no invented
 * numbers, no client names we have not been given permission to publish. If a
 * product goes down, pull its tiles rather than leaving a dead link on a
 * section whose whole claim is that the work is live.
 *
 * Screenshots live in `public/work/` and are captured at 1280x800 (desktop)
 * and 780x1560 (mobile, a 390pt viewport at 2x).
 *
 * EducationCloud is deliberately absent: educationcloud.co.in currently
 * answers "This service has been suspended."
 */

export type WorkTile =
  | {
      kind: "browser";
      id: string;
      /** Shown in the mock address bar, so it must match the real host. */
      domain: string;
      href: string;
      src: string;
      alt: string;
      product: string;
      meta: string;
    }
  | {
      kind: "phone";
      id: string;
      href: string;
      src: string;
      alt: string;
      product: string;
      meta: string;
    }
  | {
      kind: "fact";
      id: string;
      href: string;
      value: string;
      label: string;
      note: string;
      /** Tailwind gradient stops for the tile face. */
      accent: string;
    };

const NABZ = "https://nabz.co.in/";
const MYINVENTORY = "https://my-inventory-ashen.vercel.app/";
const GROWTHAI = "https://hnx-growth-ai.vercel.app";

/** Far lane — drifts left, sits further back. */
export const workRowFar: WorkTile[] = [
  {
    kind: "browser",
    id: "nabz-home",
    domain: "nabz.co.in",
    href: NABZ,
    src: "/work/nabz-d1.jpg",
    alt: "The Nabz home page, showing the clinic dashboard with the day's OPD queue",
    product: "Nabz",
    meta: "Clinic management",
  },
  {
    kind: "phone",
    id: "nabz-phone-dash",
    href: NABZ,
    src: "/work/nabz-m2.jpg",
    alt: "Nabz on a phone: waiting count, collections and the running-low medicine list",
    product: "Nabz",
    meta: "Dashboard",
  },
  {
    kind: "fact",
    id: "fact-queue",
    href: NABZ,
    value: "Live OPD queue",
    label: "Nabz",
    note: "Patients see their position without asking the front desk.",
    accent: "from-emerald-400 to-teal-600",
  },
  {
    kind: "browser",
    id: "growthai-home",
    domain: "hnx-growth-ai.vercel.app",
    href: GROWTHAI,
    src: "/work/growthai-d1.jpg",
    alt: "The GrowthAI home page, with the business dashboard showing Growth Score, Google rating, leads and SEO health",
    product: "GrowthAI",
    meta: "AI growth marketing",
  },
  {
    kind: "browser",
    id: "myinventory-home",
    domain: "my-inventory-ashen.vercel.app",
    href: MYINVENTORY,
    src: "/work/myinventory-d1.jpg",
    alt: "The MyInventory home page, showing a GST-split retail bill",
    product: "MyInventory",
    meta: "Retail & billing",
  },
  {
    kind: "phone",
    id: "myinventory-phone-bill",
    href: MYINVENTORY,
    src: "/work/myinventory-m2.jpg",
    alt: "MyInventory on a phone: a completed UPI bill and the module counts",
    product: "MyInventory",
    meta: "The till",
  },
  {
    kind: "phone",
    id: "growthai-phone-hero",
    href: GROWTHAI,
    src: "/work/growthai-m1.jpg",
    alt: "GrowthAI on a phone: the home screen with the free trial and the walkthrough",
    product: "GrowthAI",
    meta: "Home screen",
  },
  {
    kind: "browser",
    id: "nabz-inside",
    domain: "nabz.co.in",
    href: NABZ,
    src: "/work/nabz-d3.jpg",
    alt: "Nabz: the dashboard and prescription screens shown side by side",
    product: "Nabz",
    meta: "Inside the product",
  },
  {
    kind: "fact",
    id: "fact-connections",
    href: GROWTHAI,
    value: "6 accounts connected",
    label: "GrowthAI",
    note: "Business Profile, Analytics, Search Console, Facebook, Instagram, LinkedIn.",
    accent: "from-violet-400 to-fuchsia-600",
  },
];

/** Near lane — drifts right, sits closer to the reader. */
export const workRowNear: WorkTile[] = [
  {
    kind: "phone",
    id: "myinventory-phone-home",
    href: MYINVENTORY,
    src: "/work/myinventory-m1.jpg",
    alt: "MyInventory on a phone: the home screen and the start of a bill",
    product: "MyInventory",
    meta: "Storefront",
  },
  {
    kind: "browser",
    id: "myinventory-reports",
    domain: "my-inventory-ashen.vercel.app",
    href: MYINVENTORY,
    src: "/work/myinventory-d3.jpg",
    alt: "MyInventory reporting: a sales trend chart beside live stock alerts",
    product: "MyInventory",
    meta: "Reports & stock alerts",
  },
  {
    kind: "browser",
    id: "growthai-features",
    domain: "hnx-growth-ai.vercel.app",
    href: GROWTHAI,
    src: "/work/growthai-d2.jpg",
    alt: "GrowthAI: the six tools it covers, from the AI business manager to SEO, reviews, social and analytics",
    product: "GrowthAI",
    meta: "What it covers",
  },
  {
    kind: "fact",
    id: "fact-modules",
    href: MYINVENTORY,
    value: "16 modules",
    label: "MyInventory",
    note: "Till, returns, delivery van and storefront, under one login.",
    accent: "from-orange-400 to-rose-600",
  },
  {
    kind: "phone",
    id: "growthai-phone-chat",
    href: GROWTHAI,
    src: "/work/growthai-m2.jpg",
    alt: "GrowthAI on a phone: the AI business manager answering a question about the month with real figures",
    product: "GrowthAI",
    meta: "Ask the AI manager",
  },
  {
    kind: "phone",
    id: "nabz-phone-home",
    href: NABZ,
    src: "/work/nabz-m1.jpg",
    alt: "Nabz on a phone: the home screen with the demo and trial actions",
    product: "Nabz",
    meta: "Home screen",
  },
  {
    kind: "browser",
    id: "nabz-problems",
    domain: "nabz.co.in",
    href: NABZ,
    src: "/work/nabz-d2.jpg",
    alt: "Nabz: the four everyday problems a small clinic loses money on",
    product: "Nabz",
    meta: "What doctors tell us",
  },
  {
    kind: "browser",
    id: "growthai-chat",
    domain: "hnx-growth-ai.vercel.app",
    href: GROWTHAI,
    src: "/work/growthai-d3.jpg",
    alt: "GrowthAI: asking how the business performed this month and getting traffic, leads, followers and rating back",
    product: "GrowthAI",
    meta: "Answers from real data",
  },
  {
    kind: "fact",
    id: "fact-cases",
    href: "/products",
    value: "How they were built",
    label: "Case studies",
    note: "The decisions, the trade-offs and what shipped first.",
    accent: "from-sky-400 to-indigo-600",
  },
];
