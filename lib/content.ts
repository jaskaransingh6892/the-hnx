import type { LucideIcon } from "lucide-react";
import {
  Blocks,
  BrainCircuit,
  Boxes,
  CloudCog,
  Code2,
  Compass,
  CreditCard,
  Cpu,
  Database,
  Fingerprint,
  Gauge,
  GitBranch,
  Globe,
  GraduationCap,
  Layers,
  LayoutDashboard,
  MonitorSmartphone,
  Network,
  Palette,
  Rocket,
  ScanSearch,
  Server,
  ShieldCheck,
  Stethoscope,
  Store,
  Smartphone,
  TrendingUp,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";

/* ------------------------------------------------------------------
   SERVICES
   Capability groups shown on the homepage; each group unpacks
   into the individual services listed on /services.
------------------------------------------------------------------ */
export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  capabilities: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    tagline: "Sites and platforms that carry a brand",
    description:
      "Marketing sites, portals, and complex web platforms engineered for speed, search visibility, and effortless editing.",
    icon: Globe,
    accent: "from-cyan-400/80 to-blue-500/70",
    capabilities: [
      "Custom Website Development",
      "Web Applications",
      "Progressive Web Apps",
      "Headless CMS Integration",
    ],
  },
  {
    slug: "custom-software",
    title: "Custom Software",
    tagline: "Systems shaped around how you actually work",
    description:
      "When off-the-shelf tools stop fitting, we design and build the software that models your business precisely.",
    icon: Code2,
    accent: "from-blue-400/80 to-indigo-500/70",
    capabilities: [
      "Custom Software Development",
      "Legacy System Modernisation",
      "Platform Re-architecture",
      "Software Consulting",
    ],
  },
  {
    slug: "erp-business-systems",
    title: "ERP & Business Systems",
    tagline: "One source of truth across operations",
    description:
      "ERP and CRM platforms that unify finance, inventory, sales, and people into a single operational backbone.",
    icon: LayoutDashboard,
    accent: "from-violet-400/80 to-fuchsia-500/70",
    capabilities: [
      "ERP Development",
      "CRM Development",
      "SaaS Product Development",
      "Business Process Automation",
    ],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity & VAPT",
    tagline: "Find web and API risks before they become incidents",
    description:
      "Penetration testing and security audits for websites, web applications, and APIs, with clear findings your team can act on.",
    icon: ShieldCheck,
    accent: "from-emerald-400/80 to-cyan-500/70",
    capabilities: [
      "Web Application VAPT",
      "Website Security Audits",
      "API Security Assessments",
      "Remediation Guidance",
    ],
  },
  {
    slug: "mobile-applications",
    title: "Mobile Applications",
    tagline: "Native-grade experiences on every device",
    description:
      "iOS and Android products built with offline resilience, native performance, and a design language that travels.",
    icon: Smartphone,
    accent: "from-sky-400/80 to-cyan-500/70",
    capabilities: [
      "Mobile App Development",
      "Cross-platform Delivery",
      "App Store Release Engineering",
      "Mobile Backend Services",
    ],
  },
  {
    slug: "desktop-applications",
    title: "Desktop Applications",
    tagline: "Heavy-duty tools for demanding workflows",
    description:
      "Windows, macOS, and Linux software for teams that need local power, hardware access, and offline reliability.",
    icon: MonitorSmartphone,
    accent: "from-teal-400/80 to-emerald-500/70",
    capabilities: [
      "Desktop Application Development",
      "Cross-platform Desktop Builds",
      "Hardware & Peripheral Integration",
      "Secure Offline Sync",
    ],
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    tagline: "Practical AI with evaluation and control",
    description:
      "RAG assistants, private models, computer vision, predictive analytics, and workflow automation built around your data and review process.",
    icon: BrainCircuit,
    accent: "from-fuchsia-400/80 to-violet-500/70",
    capabilities: [
      "Knowledge Assistants & RAG",
      "Workflow Agents & Automation",
      "Private LLM Deployment",
      "Computer Vision",
      "Predictive Analytics",
      "Document Intelligence",
      "AI Governance & Evaluation",
    ],
  },
  {
    slug: "cloud-api",
    title: "Cloud & API Solutions",
    tagline: "Infrastructure that scales without drama",
    description:
      "Cloud architecture, CI/CD, and API layers designed for uptime, observability, and predictable cost.",
    icon: CloudCog,
    accent: "from-blue-400/80 to-cyan-500/70",
    capabilities: [
      "Cloud Solutions",
      "API Development & Integration",
      "DevOps & CI/CD Pipelines",
      "Observability & Monitoring",
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    tagline: "Clarity engineered into every screen",
    description:
      "Research, interface systems, and prototypes that turn complex products into something people enjoy using.",
    icon: Palette,
    accent: "from-indigo-400/80 to-violet-500/70",
    capabilities: [
      "UI/UX Design",
      "Design Systems",
      "Interactive Prototyping",
      "Usability & Accessibility Audits",
    ],
  },
];

/** Flat list of every individual service offering. */
export const serviceCatalogue: { name: string; group: string }[] = services.flatMap(
  (service) => service.capabilities.map((name) => ({ name, group: service.title })),
);

/* ------------------------------------------------------------------
   PRODUCTS
   First-party product catalogue. Add an entry here to show a product on
   the homepage, the products page, and in the footer.
------------------------------------------------------------------ */
export type ProductStatus =
  | "Live"
  | "In Development"
  | "Coming Soon"
  /** Shipped, but its hosting is down. Say so rather than letting a visitor
      find out by clicking through to an error. */
  | "Under Maintenance";

export type Product = {
  slug: string;
  /** Public URL of the running product. Absent for anything not yet shipped. */
  href?: string;
  name: string;
  category: string;
  status: ProductStatus;
  summary: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  highlights: string[];
  /**
   * Where the card's detail link points, for a product whose page is not a
   * case study. Case studies are found through `caseStudies[slug]`; this is
   * for a product documented in its own right instead — DineNex has no
   * customer story to tell yet, but it does have a product page.
   */
  detailHref?: string;
  /** Link text for `detailHref`. Defaults to the case-study wording. */
  detailLabel?: string;
};

export const products: Product[] = [
  {
    slug: "dinenex",
    name: "DineNex",
    category: "Restaurant Management",
    // Shipping in phases: the foundation, multi-branch management, menu and
    // recipes, staff access control and billing run today; POS, kitchen,
    // inventory, accounting and AI are still being built. "In Development"
    // is the honest badge until the point of sale lands.
    status: "In Development",
    summary: "One platform from the till to the trial balance.",
    description:
      "An AI-powered, multi-tenant restaurant platform that runs the counter, the kitchen, the store room and the books together — so a dish sold at the counter moves stock, costs a recipe and posts to the ledger without being re-typed.",
    icon: UtensilsCrossed,
    accent: "from-amber-400 to-rose-600",
    highlights: [
      "Multi-branch, multi-brand",
      "Recipe-linked stock",
      "Offline-capable POS",
      "AI that shows its figures",
    ],
    detailHref: "/products/dinenex",
    detailLabel: "Explore DineNex",
  },
  {
    slug: "nabz",
    name: "Nabz",
    category: "Clinic Management",
    status: "Live",
    href: "https://nabz.co.in/",
    summary: "The clinic OS for small practices.",
    description:
      "Patients, the live OPD queue, prescriptions, billing and medicine stock in one place — built for the clinics the big hospital systems ignore, priced like a clinic expense.",
    icon: Stethoscope,
    accent: "from-emerald-400 to-teal-600",
    highlights: ["Live OPD queue", "Prescriptions in a minute", "Cash-box-accurate billing", "Medicine stock alerts"],
  },
  {
    slug: "myinventory",
    name: "MyInventory",
    category: "Retail & Billing",
    status: "Live",
    href: "https://my-inventory-ashen.vercel.app/",
    summary: "Every shelf, every bill, one counter.",
    description:
      "Retail software that carries a sale the whole way — barcode scan, till, return, delivery van and online storefront — so a figure is entered once and still agrees across every outlet.",
    icon: Store,
    accent: "from-orange-400 to-rose-600",
    highlights: ["GST-ready billing", "Barcode at the till", "Multi-store stock", "Online storefront"],
  },
  {
    slug: "growthai",
    name: "GrowthAI",
    category: "AI Growth Marketing",
    status: "Live",
    href: "https://hnx-growth-ai.vercel.app",
    summary: "An AI growth team that works the account daily.",
    description:
      "Site audits, keyword tracking, Google Business Profile reviews and social posts run from one dashboard — an AI manager answers questions about the business from its own connected data, then carries out the task it just recommended.",
    icon: TrendingUp,
    accent: "from-violet-400 to-fuchsia-600",
    highlights: [
      "AI manager you can ask anything",
      "Site audits and keyword tracking",
      "Google Business Profile and review replies",
      "Posts generated and scheduled across channels",
    ],
  },
  {
    slug: "educationcloud",
    name: "EducationCloud",
    category: "School Management",
    status: "Under Maintenance",
    href: "https://educationcloud.co.in/",
    summary: "Run the whole school from one portal.",
    description:
      "Students, teachers, houses, homework, exams and fees in a single cloud portal, with a parent app, online payments and an assistant that answers from the school’s own data.",
    icon: GraduationCap,
    accent: "from-sky-400 to-indigo-600",
    highlights: ["School operations", "Parent app & online fees", "PM POSHAN workflows", "Built-in AI assistant"],
  },
];

export const productStatusStyles: Record<ProductStatus, string> = {
  Live: "border-emerald-200 bg-emerald-50 text-emerald-800",
  "In Development": "border-sky-200 bg-sky-50 text-sky-800",
  "Coming Soon": "border-amber-200 bg-amber-50 text-amber-800",
  "Under Maintenance": "border-slate-200 bg-slate-100 text-slate-700",
};

/* ------------------------------------------------------------------
   WHY THE HNX
------------------------------------------------------------------ */
export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const differentiators: Feature[] = [
  {
    title: "Built for Scalability",
    description:
      "Architecture decisions are made for your ten-thousandth user, not just your first hundred.",
    icon: Layers,
  },
  {
    title: "Modern Technology",
    description:
      "Current, well-supported stacks chosen on merit, never whatever happened to be lying around.",
    icon: Cpu,
  },
  {
    title: "AI-Ready Solutions",
    description:
      "Data models, APIs, and pipelines structured so intelligence can be layered in the moment you need it.",
    icon: Sparkles,
  },
  {
    title: "Business-Focused Approach",
    description:
      "Every sprint traces back to an outcome you can measure: revenue, retention, or hours reclaimed.",
    icon: Gauge,
  },
  {
    title: "Clean & Maintainable Architecture",
    description:
      "Documented, tested, and readable. Any competent team can pick it up and keep moving.",
    icon: GitBranch,
  },
  {
    title: "Long-Term Partnership",
    description:
      "We stay past launch with monitoring, iteration, and a roadmap that grows alongside the business.",
    icon: ShieldCheck,
  },
];

/* ------------------------------------------------------------------
   PROCESS
------------------------------------------------------------------ */
export type ProcessStep = {
  step: string;
  title: string;
  description: string;
  detail: string;
  icon: LucideIcon;
  deliverables: string[];
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description: "We understand your idea, business, users, and goals.",
    detail:
      "Workshops with the people closest to the problem, an audit of what already exists, and a clear definition of success before a line of code is written.",
    icon: Compass,
    deliverables: ["Discovery workshop", "Requirement map", "Success metrics"],
  },
  {
    step: "02",
    title: "Strategy",
    description: "We define the technology, architecture, and roadmap.",
    detail:
      "Stack selection, system architecture, integration boundaries, and a phased delivery plan with realistic scope for every release.",
    icon: Network,
    deliverables: ["Solution architecture", "Stack decision record", "Phased roadmap"],
  },
  {
    step: "03",
    title: "Design",
    description: "We create intuitive and modern user experiences.",
    detail:
      "Flows, wireframes, and a complete interface system, prototyped and tested with real users so the build starts from certainty.",
    icon: Palette,
    deliverables: ["User flows", "High-fidelity UI", "Design system"],
  },
  {
    step: "04",
    title: "Build",
    description: "Our team transforms the vision into powerful software.",
    detail:
      "Two-week sprints, demo-able increments, automated testing, and code review on every change. Progress is visible continuously.",
    icon: Blocks,
    deliverables: ["Sprint demos", "Automated tests", "Staging environment"],
  },
  {
    step: "05",
    title: "Launch & Scale",
    description: "We deploy, optimize, and support your growth.",
    detail:
      "Zero-drama deployment, observability from day one, then continuous tuning as usage and requirements grow.",
    icon: Rocket,
    deliverables: ["Production launch", "Monitoring & alerts", "Growth roadmap"],
  },
];

/* ------------------------------------------------------------------
   TECHNOLOGY ECOSYSTEM
   `ring` places the node on the orbit visual (0 = inner, 2 = outer).
   Categories are the ones the stack actually contains — nothing here is
   aspirational, and nothing is listed that we do not run in production.
------------------------------------------------------------------ */
export const techCategories = [
  "Frontend",
  "Backend",
  "Database",
  "Cloud",
  "DevOps",
  "AI",
] as const;
export type TechCategory = (typeof techCategories)[number];

/** Accent per category, drawn from the brand palette. Drives the node ring,
    the connection line and the hover card for every technology in it. */
export const techCategoryAccents: Record<TechCategory, string> = {
  Frontend: "#087f9c",
  Backend: "#3e63e9",
  Database: "#0a9b6b",
  Cloud: "#2a7fd4",
  DevOps: "#b86c08",
  AI: "#7843d8",
};

export type Tech = {
  name: string;
  category: TechCategory;
  icon: LucideIcon;
  ring: 0 | 1 | 2;
  /** What the technology itself is — a neutral descriptor, not a claim. */
  blurb: string;
  /** The job it does inside a build. */
  purpose: string;
  /** Where it actually shows up in our work. */
  usage: string;
};

export const technologies: Tech[] = [
  {
    name: "Next.js",
    category: "Frontend",
    icon: Globe,
    ring: 0,
    blurb: "React framework with server rendering and file-based routing",
    purpose: "Server rendering, routing, and asset optimisation in one framework.",
    usage:
      "Marketing sites, portals and product front-ends — this site included — where first paint and search visibility decide the outcome.",
  },
  {
    name: ".NET",
    category: "Backend",
    icon: Server,
    ring: 0,
    blurb: "Microsoft runtime and libraries for backend services",
    purpose: "Typed, long-lived services and APIs on the Microsoft runtime.",
    usage:
      "ERP and business systems where transactions, reporting and Windows-side integrations have to hold under audit.",
  },
  {
    name: "PostgreSQL",
    category: "Database",
    icon: Database,
    ring: 0,
    blurb: "Open-source relational database",
    purpose: "Relational storage with strong indexing, JSON and extensions.",
    usage: "The default system of record for the new products and SaaS platforms we build.",
  },
  {
    name: "OpenAI",
    category: "AI",
    icon: Sparkles,
    ring: 0,
    blurb: "Hosted language and embedding models over an API",
    purpose: "Language and embedding models reachable over a single API.",
    usage:
      "Knowledge assistants and RAG retrieval — including the assistant that answers from a school's own data in EducationCloud.",
  },
  {
    name: "React",
    category: "Frontend",
    icon: Blocks,
    ring: 1,
    blurb: "Component model for building user interfaces",
    purpose: "The component model every interface in the stack is assembled from.",
    usage:
      "Dashboards, admin consoles and the interactive parts of our products, built on a shared design system.",
  },
  {
    name: "Node.js",
    category: "Backend",
    icon: Code2,
    ring: 1,
    blurb: "JavaScript runtime for servers and tooling",
    purpose: "JavaScript on the server, for APIs, background jobs and build tooling.",
    usage:
      "API layers and integration services that sit between a front-end and whatever systems it has to talk to.",
  },
  {
    name: "SQL Server",
    category: "Database",
    icon: Database,
    ring: 1,
    blurb: "Microsoft relational database engine",
    purpose: "Microsoft's relational engine, with its reporting and BI tooling attached.",
    usage:
      "Enterprise estates already standardised on Microsoft, including the legacy systems we modernise rather than replace.",
  },
  {
    name: "Azure",
    category: "Cloud",
    icon: CloudCog,
    ring: 1,
    blurb: "Microsoft cloud platform",
    purpose: "Compute, managed databases, identity and private networking.",
    usage:
      "Hosting, identity and managed data services for clients whose organisation already runs on Microsoft.",
  },
  {
    name: "Python",
    category: "Backend",
    icon: Cpu,
    ring: 2,
    blurb: "General-purpose language, strong in data and automation",
    purpose: "The language we reach for when the work is data, models or automation.",
    usage:
      "Document intelligence, computer vision and predictive analytics, plus the automation around a delivery.",
  },
  {
    name: "AWS",
    category: "Cloud",
    icon: CloudCog,
    ring: 2,
    blurb: "Amazon cloud platform",
    purpose: "Compute, storage, queues and managed data services at scale.",
    usage:
      "Cloud architecture and API infrastructure where the brief calls for AWS, sized for uptime and predictable cost.",
  },
  {
    name: "Docker",
    category: "DevOps",
    icon: Boxes,
    ring: 2,
    blurb: "Containers for reproducible builds and deploys",
    purpose: "Containers that make a build reproducible from a laptop to production.",
    usage:
      "Local, staging and production run the same image, promoted through our CI/CD pipelines.",
  },
  {
    name: "AI APIs",
    category: "AI",
    icon: BrainCircuit,
    ring: 2,
    blurb: "Model providers behind one integration layer",
    purpose: "One integration layer in front of several model providers.",
    usage:
      "Keeps a product free to move between models, and keeps evaluation and governance on our side rather than a vendor's.",
  },
];

/* ------------------------------------------------------------------
   ABOUT - the four disciplines
------------------------------------------------------------------ */
export const principles: Feature[] = [
  {
    title: "Engineering",
    description:
      "Software that holds up under load, under audit, and under the next developer who opens it.",
    icon: Code2,
  },
  {
    title: "Design",
    description:
      "Interfaces that make complicated systems feel obvious the first time someone uses them.",
    icon: Palette,
  },
  {
    title: "Strategy",
    description:
      "Technical decisions argued from business consequences, not from preference or habit.",
    icon: Compass,
  },
  {
    title: "Intelligence",
    description:
      "AI applied where it removes real work, not sprinkled on top to look modern.",
    icon: BrainCircuit,
  },
];

/* ------------------------------------------------------------------
   TEAM
------------------------------------------------------------------ */
export type TeamMember = {
  /** Stable id used for the /about/team anchor and the author byline link. */
  slug: string;
  name: string;
  role: string;
  bio: string;
  /**
   * What this person actually works on, restated from their bio so author
   * boxes and Person schema have concrete subject matter to show.
   */
  focus: string[];
  /**
   * Certifications and formal qualifications, e.g. "OSCP", "AWS Solutions
   * Architect". LEFT EMPTY ON PURPOSE: these are factual claims about real
   * people and nothing in this repo records them. Fill them in with the
   * real ones — the author box and Person schema render them automatically
   * and omit the section entirely while the array is empty. Never put a
   * credential here that the person does not actually hold.
   */
  credentials: string[];
  /**
   * Years of professional experience. Same rule as `credentials`: set it
   * only to a real number, otherwise leave it undefined and the UI hides it.
   */
  experienceYears?: number;
  /**
   * Public professional profiles (LinkedIn, GitHub, a personal site). These
   * become `sameAs` on the Person node, which is how a search engine links
   * the byline to a real identity — the single strongest E-E-A-T signal
   * available. Add the real URLs; an empty list renders no links.
   */
  profiles: { label: string; href: string }[];
  icon: LucideIcon;
};

export const team: TeamMember[] = [
  {
    slug: "aanya-desai",
    name: "Aanya Desai",
    role: "Engineering Lead",
    bio:
      "Builds distributed systems and cloud infrastructure. Formerly at a fintech platform handling millions of transactions daily.",
    focus: [
      "Distributed systems",
      "Cloud infrastructure",
      "ERP and platform architecture",
    ],
    credentials: [],
    profiles: [],
    icon: Network,
  },
  {
    slug: "kabir-sharma",
    name: "Kabir Sharma",
    role: "Product Design",
    bio:
      "Designs interfaces for complex workflows — ERPs, dashboards, and clinic software — with a focus on accessibility.",
    focus: [
      "Product and interface design",
      "Complex workflow UX",
      "Accessibility",
    ],
    credentials: [],
    profiles: [],
    icon: Palette,
  },
  {
    slug: "ishaan-verma",
    name: "Ishaan Verma",
    role: "Security & VAPT",
    bio:
      "Runs website and API penetration tests, with an emphasis on access control and business-logic flaws scanners miss.",
    focus: [
      "Website and API penetration testing",
      "Access control review",
      "Business-logic vulnerabilities",
    ],
    credentials: [],
    profiles: [],
    icon: ShieldCheck,
  },
  {
    slug: "neha-rao",
    name: "Neha Rao",
    role: "AI & Automation",
    bio:
      "Deploys private LLMs and RAG assistants, with evaluation frameworks that keep outputs grounded in source data.",
    focus: [
      "Private LLM deployment",
      "Retrieval-augmented generation",
      "Model evaluation",
    ],
    credentials: [],
    profiles: [],
    icon: BrainCircuit,
  },
];

/* ------------------------------------------------------------------
   ENGAGEMENT MODELS
------------------------------------------------------------------ */
export const engagementModels: Feature[] = [
  {
    title: "Product Build",
    description:
      "A defined scope, a dedicated team, and a launch date. Best for a new product or a major platform release.",
    icon: Rocket,
  },
  {
    title: "Embedded Squad",
    description:
      "Engineers and designers working inside your process on a rolling monthly basis.",
    icon: Boxes,
  },
  {
    title: "Technology Partner",
    description:
      "Ongoing architecture guidance, maintenance, and iteration for software already in production.",
    icon: ShieldCheck,
  },
];

/* ------------------------------------------------------------------
   CONTACT
------------------------------------------------------------------ */
export const projectTypes = [
  "Website",
  "Web Application",
  "ERP / CRM",
  "Cybersecurity / VAPT",
  "Mobile App",
  "Desktop Software",
  "AI Solution",
  "Cloud / API",
  "UI / UX Design",
  "Custom Software",
  "Other",
] as const;

export const budgetRanges = [
  "Under $10k",
  "$10k - $25k",
  "$25k - $50k",
  "$50k - $100k",
  "$100k+",
  "Not sure yet",
] as const;

export const assurances: Feature[] = [
  {
    title: "Direct project enquiry",
    description: "Share the brief, current system, and target outcome with us.",
    icon: ScanSearch,
  },
  {
    title: "No-obligation scoping call",
    description: "Thirty minutes to pressure-test the idea before anything else.",
    icon: Fingerprint,
  },
  {
    title: "Transparent commercials",
    description: "Clear estimates and milestones before a contract is signed.",
    icon: CreditCard,
  },
];
