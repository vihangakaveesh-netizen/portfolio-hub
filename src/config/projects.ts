import type { HighlightWork, Project, ServicePillar, TimelineItem } from "../types";

const GITHUB_PROFILE = "https://github.com/vihangakaveesh-netizen";

export const PROFILE = {
  name: "Vihanga Kaveesh",
  location: "Colombo, Sri Lanka",
  email: "vihangapalliyage@gmail.com",
  headline: "Web Platforms, E-Commerce & Systems Delivery",
  githubUrl: GITHUB_PROFILE,
  caseStudyPdfUrl: "/docs/case-study-01-pm-tool.pdf",
} as const;

/** Trim an env value and return "" when it is missing. */
function clean(value: string | undefined): string {
  return (value ?? "").trim();
}

export const SERVICES: ServicePillar[] = [
  {
    number: "01",
    title: "Brand Websites & E-Commerce",
    description:
      "Fast, mobile-first storefronts and booking portals shaped around how your customers actually browse, inquire, and buy.",
    deliverables: [
      "Custom storefront & catalog design",
      "Inquiry, booking & order workflows",
      "Domain, SSL & search-ready setup",
    ],
  },
  {
    number: "02",
    title: "Internal Tools & Workflow Clarity",
    description:
      "Replacing scattered spreadsheets and email threads with lightweight portals that give teams one clear source of truth.",
    deliverables: [
      "As-Is / To-Be process mapping",
      "Human-reviewed AI & automation",
      "Audit trails & clean reporting exports",
    ],
  },
  {
    number: "03",
    title: "Launch, QA & Ongoing Support",
    description:
      "Calm production releases backed by API validation, uptime checks, and straightforward handover documentation.",
    deliverables: [
      "Pre-launch QA & payload verification",
      "Cloud hosting & health monitoring",
      "Post-launch fixes & steady maintenance",
    ],
  },
];

export const HIGHLIGHTS: HighlightWork[] = [
  {
    id: "serendib-trails",
    number: "01",
    title: "Serendib Trails — Tourism & Chauffeur Portal",
    category: "Client Delivery · Travel & Hospitality",
    audience: "client",
    year: "2026",
    summary:
      "A private-tour discovery and chauffeur-guide booking portal designed for international travelers planning custom trips across Sri Lanka.",
    outcome:
      "Replaced back-and-forth PDF itineraries with interactive map routes, curated day-by-day packages, and structured trip inquiries.",
    image: "/images/client-tourism-portal.png",
    imageAlt: "Serendib Trails Sri Lanka tourism portal hero and itinerary view",
    statusLabel: "Private Client Build",
    highlights: [
      "Interactive MapLibre tour routes",
      "Structured booking & inquiry capture",
      "Mobile-friendly destination guides",
    ],
  },
  {
    id: "next-level-mobile",
    number: "02",
    title: "Next Level Mobile — Accessories Storefront",
    category: "Client Delivery · Pre-Launch",
    audience: "client",
    year: "2026",
    summary:
      "A clean, mobile-first retail e-commerce storefront built for a phone accessories brand preparing for public launch.",
    outcome:
      "Organized multi-category inventory into fast-loading product collections with clear pricing and straightforward checkout.",
    image: "/images/client-next-level-mobile.png",
    imageAlt: "Next Level Mobile e-commerce storefront preview",
    statusLabel: "Pre-Launch Client Store",
    highlights: [
      "Mobile-first product catalog",
      "Category & device filtering",
      "Streamlined order workflow",
    ],
  },
  {
    id: "amour-florals",
    number: "03",
    title: "Amour Florals — Boutique Floral Storefront",
    category: "Client Delivery · Pre-Launch",
    audience: "client",
    year: "2026",
    summary:
      "An editorial floral e-commerce experience balancing warm product photography with clear bouquet sizing and delivery-date ordering.",
    outcome:
      "Gave a boutique florist a calm, trustworthy online storefront ready to accept custom occasion orders without phone-tag friction.",
    image: "/images/client-amour-florals.png",
    imageAlt: "Amour Florals boutique floral e-commerce storefront preview",
    statusLabel: "Pre-Launch Client Store",
    highlights: [
      "Editorial collection showcase",
      "Occasion & delivery scheduling",
      "Clean order management flow",
    ],
  },
  {
    id: "pm-tool-highlight",
    number: "04",
    title: "AI Standup-to-Ticket PM Portal",
    category: "Live Demo · Business Analysis & Workflow",
    audience: "app",
    year: "2026",
    summary:
      "Built to solve a real legacy-team gap where updates lived in emails and spreadsheets—turning Google Meet standup transcripts into human-approved Kanban updates.",
    outcome:
      "Zero automatic overwrites: every AI-drafted status update sits in an Approve / Edit / Reject queue with an immutable audit log.",
    image: "/images/pm-tool-approval.png",
    imageAlt: "Human-in-the-Loop Approval Queue in the PM Portal",
    demoUrl: clean(import.meta.env.VITE_PM_TOOL_DEMO_URL) || "https://vihanga-pm-tool.web.app",
    caseStudyUrl: "/docs/case-study-01-pm-tool.pdf",
    statusLabel: "Live Public Demo",
    highlights: [
      "1-click demo login & sample standup",
      "Human-in-the-loop approval gate",
      "Shared Dev-to-QA Kanban + CSV export",
    ],
  },
  {
    id: "wattwise-highlight",
    number: "05",
    title: "WattWise — Energy & CEB Tariff Simulator",
    category: "Live Demo · Interactive Web App",
    audience: "app",
    year: "2026",
    summary:
      "A practical household electricity forecasting and Sri Lanka CEB tariff simulator that turns monthly appliance usage into clear LKR savings scenarios.",
    outcome:
      "Helps households compare 10%, 20%, and 30% usage reductions side by side before their next utility bill arrives.",
    demoUrl: clean(import.meta.env.VITE_WATTWISE_DEMO_URL) || "https://vihanga-wattwise.web.app",
    statusLabel: "Live Public Demo",
    highlights: [
      "Interactive CEB tariff reduction slider",
      "Monthly & annual LKR savings breakdown",
      "1-click demo user sign-in",
    ],
  },
  {
    id: "fake-news-highlight",
    number: "06",
    title: "Explainable Fake News Detector",
    category: "Live Demo · Applied AI / NLP",
    audience: "app",
    year: "2026",
    summary:
      "An NLP verification tool that scores headlines or live article URLs and highlights the exact words driving each credibility prediction.",
    outcome:
      "Pairs a Real-vs-Fake probability gauge with token-level highlights and SSRF-safe URL fetching so readers see why a score was assigned.",
    demoUrl:
      clean(import.meta.env.VITE_FAKE_NEWS_DEMO_URL) ||
      "https://fake-news-app-157451883219.us-central1.run.app",
    statusLabel: "Live Public Demo",
    highlights: [
      "Word-level explanation highlights",
      "Credible, clickbait & ambiguous presets",
      "Safe live article URL extraction",
    ],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    org: "Independent Web & Systems Delivery",
    period: "2024 – Present",
    role: "Client Storefronts, Booking Portals & Technical Consulting",
    detail:
      "Partnering directly with small businesses and founders to scope requirements, design clean interfaces, and ship production web platforms.",
  },
  {
    org: "Virtusa — Enterprise Telecom Operations",
    period: "2025 – Present",
    role: "Production Support (KTLO), Change Requests & API Validation",
    detail:
      "Supporting live enterprise systems across Java, Angular, and REST/SOAP integrations. Recipient of the Virtusa Catalyst Award (Nov 2026).",
  },
  {
    org: "Cardiff Metropolitan University",
    period: "2024",
    role: "BSc (Hons) Software Engineering — First Class Honours",
    detail:
      "Graduated with First Class Honours, focusing on software architecture, databases, and applied machine learning.",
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
