import type {
  ExperienceStat,
  FaqItem,
  Project,
  RecognitionItem,
  ShowcaseItem,
} from "../types";

const GITHUB_PROFILE = "https://github.com/vihangakaveesh-netizen";

export const PROFILE = {
  brand: "VIHANGA",
  name: "Vihanga Kaveesh",
  location: "Colombo, Sri Lanka",
  email: "vihangapalliyage@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/vihanga-kaveesh-36ab63275",
  headline: "Independent Web Developer & Systems Delivery",
  githubUrl: GITHUB_PROFILE,
  caseStudyPdfUrl: "/docs/case-study-01-pm-tool.pdf",
} as const;

/** Trim an env value and return "" when it is missing. */
function clean(value: string | undefined): string {
  return (value ?? "").trim();
}

export const HERO_SERVICES: string[] = [
  "Web Platforms",
  "E-Commerce",
  "Workflow Tools",
  "IT Operations",
];

export const HERO_AVATARS: string[] = ["ST", "NL", "AF", "PM"];

export const TICKER_ITEMS: string[] = [
  "WEB PLATFORMS",
  "E-COMMERCE",
  "BUSINESS ANALYSIS",
  "WORKFLOW AUTOMATION",
  "CLOUD & QA",
];

export const EXPERIENCE_STATS: ExperienceStat[] = [
  { value: "1", suffix: "st", label: "CLASS HONOURS, BSC SE", icon: "award" },
  { value: "3", suffix: "+", label: "CLIENT WEB & STOREFRONT BUILDS", icon: "thumbs" },
  { value: "6", suffix: "+", label: "PUBLIC CLOUD & AI SYSTEMS", icon: "check" },
  { value: "2026", suffix: "", label: "VIRTUSA CATALYST AWARD", icon: "globe" },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "serendib-trails",
    number: "01",
    title: "Serendib Trails",
    description:
      "A private-tour discovery and chauffeur-guide booking portal designed for international travelers planning custom routes across Sri Lanka—replacing scattered PDF itineraries with structured trip inquiries.",
    tags: ["Client Build", "Travel Portal", "MapLibre", "Next.js"],
    videoWebm: "/videos/serendib-walkthrough.webm",
    poster: "/images/serendib-1-hero.jpg",
    reelLabel: "20s Live Walkthrough",
    statusLabel: "Private Client Build",
  },
  {
    id: "next-level-mobile",
    number: "02",
    title: "Next Level Mobile",
    description:
      "A fast, mobile-first accessories e-commerce storefront and internal operations console built for a retail brand—covering storefront discovery, customer order tracking, and POS/inventory management.",
    tags: ["Client Storefront", "E-Commerce", "Order Tracking", "Admin & POS"],
    videoWebm: "/videos/nextlevel-walkthrough.webm",
    poster: "/images/nextlevel-1-hero.jpg",
    reelLabel: "20s Live Walkthrough",
    statusLabel: "Pre-Launch Client Store",
  },
  {
    id: "amour-florals",
    number: "03",
    title: "Amour Florals",
    description:
      "An editorial boutique floral storefront balancing warm product photography with a bespoke stem-by-stem bouquet builder and occasion scheduling—helping the business take structured online orders.",
    tags: ["Client Storefront", "Boutique Brand", "Bouquet Builder", "Pre-Launch"],
    videoWebm: "/videos/florals-walkthrough.webm",
    poster: "/images/florals-1-hero.jpg",
    reelLabel: "20s Live Walkthrough",
    statusLabel: "Pre-Launch Client Store",
  },
];

export const RECOGNITION_ITEMS: RecognitionItem[] = [
  {
    title: "Sharp Analytical Rigor & Ownership",
    quote:
      "Vihanga consistently demonstrates sharp analytical skills, a strong willingness to learn, and the ability to perform effectively under pressure—grasping unfamiliar systems quickly and contributing reliably to production operations.",
    author: "Chamara Wijeratne",
    role: "Virtusa Sri Lanka · Catalyst Award Nomination (Nov 2026)",
    initials: "CW",
  },
  {
    title: "Clarity From Scope to Launch",
    quote:
      "Across client storefronts and internal workflow tools, every build starts with mapping how real people work on a Monday morning—then shipping clean interfaces, verified APIs, and straightforward handover documentation.",
    author: "Independent Client Delivery",
    role: "Storefronts, Booking Portals & Operations · 2024–2026",
    initials: "VK",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What services do you offer?",
    answer:
      "I build custom brand websites, e-commerce storefronts, and booking portals for growing businesses—and design lightweight internal workflow tools, business analysis documentation, and QA/release support for engineering teams.",
  },
  {
    question: "How do we start a client website or storefront project?",
    answer:
      "Send a short email describing your business, what pages or product flows you need, and your timeline. We align on scope first, then build in clear visual milestones you can test on mobile and desktop before launch.",
  },
  {
    question: "Are you open to full-time Technical BA or Operations roles?",
    answer:
      "Yes. Alongside independent client delivery, I am open to full-time roles in Technical Business Analysis, Application Support / Technical Operations, ITSM, and Governance—bringing live enterprise telecom production experience.",
  },
  {
    question: "Where can I inspect source code and live demos?",
    answer:
      "Use the All Projects page in the top navigation to browse all 6 public GitHub repositories, full technology stacks, live demo links, and real-time /health service checks.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "pm-tool",
    name: "PM-Tool",
    tagline: "AI standup-to-ticket tracker with human-in-the-loop approval and audit logs.",
    stack: ["FastAPI", "React 19", "TypeScript", "MongoDB", "Docker"],
    skills: ["AI & ML", "ITSM & Governance", "DevOps & Cloud"],
    proof: "",
    githubUrl: clean(import.meta.env.VITE_PM_TOOL_REPO_URL) || `${GITHUB_PROFILE}/PM-Tool`,
    demoUrl: clean(import.meta.env.VITE_PM_TOOL_DEMO_URL) || "https://vihanga-pm-tool.web.app",
    healthUrl: clean(import.meta.env.VITE_PM_TOOL_HEALTH_URL),
    caseStudyUrl: "/docs/case-study-01-pm-tool.pdf",
  },
  {
    id: "wattwise",
    name: "WattWise",
    tagline: "Household kWh forecasting and Sri Lanka CEB tariff savings simulator.",
    stack: ["React 19", "Express 5", "FastAPI ML", "MongoDB", "Kubernetes"],
    skills: ["AI & ML", "DevOps & Cloud", "Full-Stack"],
    proof: "",
    githubUrl: clean(import.meta.env.VITE_WATTWISE_REPO_URL) || `${GITHUB_PROFILE}/Watt-wise`,
    demoUrl: clean(import.meta.env.VITE_WATTWISE_DEMO_URL) || "https://vihanga-wattwise.web.app",
    healthUrl: clean(import.meta.env.VITE_WATTWISE_HEALTH_URL),
  },
  {
    id: "fake-news-detection",
    name: "Fake News Detection",
    tagline: "Explainable NLP classifier for headlines, article URLs, and batch CSVs.",
    stack: ["Python", "Flask", "PyTorch / NLP", "React 19", "Docker"],
    skills: ["AI & ML", "Full-Stack"],
    proof: "",
    githubUrl: clean(import.meta.env.VITE_FAKE_NEWS_REPO_URL) || `${GITHUB_PROFILE}/fake-news-detection`,
    demoUrl:
      clean(import.meta.env.VITE_FAKE_NEWS_DEMO_URL) ||
      "https://fake-news-app-157451883219.us-central1.run.app",
    healthUrl: clean(import.meta.env.VITE_FAKE_NEWS_HEALTH_URL),
  },
  {
    id: "mini-job-board",
    name: "Mini Job Board",
    tagline: "Role-based job marketplace with skill-match scoring and applicant pipeline.",
    stack: ["Next.js 15", "TypeScript", "Prisma", "PostgreSQL"],
    skills: ["Full-Stack", "DevOps & Cloud"],
    proof: "",
    githubUrl: clean(import.meta.env.VITE_MINI_JOB_BOARD_REPO_URL) || `${GITHUB_PROFILE}/mini-job-board`,
    demoUrl: clean(import.meta.env.VITE_MINI_JOB_BOARD_DEMO_URL),
    healthUrl: clean(import.meta.env.VITE_MINI_JOB_BOARD_HEALTH_URL),
  },
  {
    id: "smart-attent-test",
    name: "SmartAttend",
    tagline: "Anti-proxy attendance system with rotating HMAC-SHA256 QR codes and geofencing.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "React PWA"],
    skills: ["Full-Stack", "ITSM & Governance"],
    proof: "",
    githubUrl: clean(import.meta.env.VITE_SMART_ATTEND_REPO_URL) || `${GITHUB_PROFILE}/SmartAttentTest`,
    demoUrl: clean(import.meta.env.VITE_SMART_ATTEND_DEMO_URL),
    healthUrl: clean(import.meta.env.VITE_SMART_ATTEND_HEALTH_URL),
  },
  {
    id: "business-scrapper",
    name: "Business Lead Scraper",
    kind: "cli",
    tagline: "Automated lead-discovery pipeline with SSRF-safe checks and Excel exports.",
    stack: ["Python", "Playwright", "Pydantic", "Streamlit"],
    skills: ["AI & ML", "DevOps & Cloud"],
    proof: "",
    githubUrl: clean(import.meta.env.VITE_BUSINESS_SCRAPPER_REPO_URL) || `${GITHUB_PROFILE}/business-scrapper`,
    demoUrl: clean(import.meta.env.VITE_BUSINESS_SCRAPPER_DEMO_URL),
    healthUrl: clean(import.meta.env.VITE_BUSINESS_SCRAPPER_HEALTH_URL),
  },
];

export const ALL_SKILLS: string[] = ["AI & ML", "DevOps & Cloud", "ITSM & Governance", "Full-Stack"];
