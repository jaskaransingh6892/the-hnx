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
const CONCRETEIQ = "https://www.concreteiq.site/";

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
    id: "concreteiq-home",
    domain: "www.concreteiq.site",
    href: CONCRETEIQ,
    src: "/work/concreteiq-d1.jpg",
    alt: "The ConcreteIQ home page: every cube, every test, on schedule, over a rendered concrete cube",
    product: "ConcreteIQ",
    meta: "Concrete plant QC",
  },
  {
    kind: "phone",
    id: "concreteiq-phone-hero",
    href: CONCRETEIQ,
    src: "/work/concreteiq-m1.jpg",
    alt: "ConcreteIQ on a phone: the home screen, with sign-in and the Android app download",
    product: "ConcreteIQ",
    meta: "Home screen",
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
    id: "fact-schedule",
    href: CONCRETEIQ,
    value: "7 / 14 / 28-day tests",
    label: "ConcreteIQ",
    note: "Raised when the cube is cast, not when someone remembers.",
    accent: "from-zinc-400 to-slate-700",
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
    kind: "fact",
    id: "fact-modules",
    href: MYINVENTORY,
    value: "16 modules",
    label: "MyInventory",
    note: "Till, returns, delivery van and storefront, under one login.",
    accent: "from-orange-400 to-rose-600",
  },
  {
    kind: "browser",
    id: "concreteiq-inventory",
    domain: "www.concreteiq.site",
    href: CONCRETEIQ,
    src: "/work/concreteiq-d3.jpg",
    alt: "ConcreteIQ: a production entry deducting cement, sand, crush, water and admixture against a mix design",
    product: "ConcreteIQ",
    meta: "Production & inventory",
  },
  {
    kind: "phone",
    id: "concreteiq-phone-problem",
    href: CONCRETEIQ,
    src: "/work/concreteiq-m2.jpg",
    alt: "ConcreteIQ on a phone: three dates per cube, and what gets missed when they are tracked by hand",
    product: "ConcreteIQ",
    meta: "Why plants miss tests",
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
    id: "concreteiq-problem",
    domain: "www.concreteiq.site",
    href: CONCRETEIQ,
    src: "/work/concreteiq-d2.jpg",
    alt: "ConcreteIQ: the six manual steps between casting a cube and the customer getting the report",
    product: "ConcreteIQ",
    meta: "What the plant does by hand",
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
