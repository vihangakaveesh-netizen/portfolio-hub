import type { Project } from "../types";

const GITHUB_PROFILE = "https://github.com/vihangakaveesh-netizen";

export const PROFILE = {
  name: "Vihanga Kaveesh",
  headline: "IT Operations, ITSM, DevOps, Cloud & Full-Stack Automation",
  githubUrl: GITHUB_PROFILE,
} as const;

/** Trim an env value and return "" when it is missing. */
function clean(value: string | undefined): string {
  return (value ?? "").trim();
}

/**
 * All URLs come from VITE_* env vars. Missing values fall back to a safe
 * placeholder: the repo link defaults to the GitHub repository, while demo and
 * health URLs stay empty (rendered as "not configured").
 */
export const PROJECTS: Project[] = [
  {
    id: "pm-tool",
    name: "PM-Tool",
    tagline: "AI standup-to-ticket assistant with human approval and audit trail.",
    stack: ["FastAPI", "React 19", "TypeScript", "MongoDB", "Docker"],
    skills: ["ITSM", "Change Governance", "AI Automation", "DevOps"],
    proof: "Human-in-the-loop change approval and immutable audit trail.",
    githubUrl: clean(import.meta.env.VITE_PM_TOOL_REPO_URL) || `${GITHUB_PROFILE}/PM-Tool`,
    demoUrl: clean(import.meta.env.VITE_PM_TOOL_DEMO_URL),
    healthUrl: clean(import.meta.env.VITE_PM_TOOL_HEALTH_URL),
  },
  {
    id: "wattwise",
    name: "WattWise",
    tagline: "Household energy forecasting with an ML service and CEB tariff simulator.",
    stack: ["React", "Express 5", "FastAPI", "scikit-learn", "MongoDB", "Kubernetes"],
    skills: ["AI / ML", "DevOps", "Cloud", "Full-Stack"],
    proof: "Multi-service deployment with Kubernetes manifests and an ML API.",
    githubUrl: clean(import.meta.env.VITE_WATTWISE_REPO_URL) || `${GITHUB_PROFILE}/Watt-wise`,
    demoUrl: clean(import.meta.env.VITE_WATTWISE_DEMO_URL),
    healthUrl: clean(import.meta.env.VITE_WATTWISE_HEALTH_URL),
  },
  {
    id: "mini-job-board",
    name: "mini-job-board",
    tagline: "Job board with candidate matching and an application pipeline.",
    stack: ["Next.js 15", "TypeScript", "Prisma", "PostgreSQL", "Tailwind"],
    skills: ["API Validation", "Full-Stack", "DevOps"],
    proof: "Postman/Newman API validation in CI against a Prisma and PostgreSQL backend.",
    githubUrl: clean(import.meta.env.VITE_MINI_JOB_BOARD_REPO_URL) || `${GITHUB_PROFILE}/mini-job-board`,
    demoUrl: clean(import.meta.env.VITE_MINI_JOB_BOARD_DEMO_URL),
    healthUrl: clean(import.meta.env.VITE_MINI_JOB_BOARD_HEALTH_URL),
  },
  {
    id: "fake-news-detection",
    name: "fake-news-detection",
    tagline: "Explainable fake-news classifier with URL, batch and benchmark views.",
    stack: ["Flask", "PyTorch", "Transformers", "React 19", "Docker"],
    skills: ["AI / ML", "Cloud", "Full-Stack"],
    proof: "Model serving with latency telemetry on a Hugging Face Docker Space.",
    githubUrl: clean(import.meta.env.VITE_FAKE_NEWS_REPO_URL) || `${GITHUB_PROFILE}/fake-news-detection`,
    demoUrl: clean(import.meta.env.VITE_FAKE_NEWS_DEMO_URL),
    healthUrl: clean(import.meta.env.VITE_FAKE_NEWS_HEALTH_URL),
  },
  {
    id: "cab-service-management",
    name: "cab-service-management",
    tagline: "Cab booking and dispatch platform with REST and SOAP fare contracts.",
    stack: ["Spring Boot 3", "Java 21", "Angular 19", "PostgreSQL", "Flyway"],
    skills: ["Enterprise Java", "API Validation", "Full-Stack", "ITSM"],
    proof: "Java and Angular modernisation with REST and SOAP 1.1 contracts.",
    githubUrl: clean(import.meta.env.VITE_CAB_SERVICE_REPO_URL) || `${GITHUB_PROFILE}/cab-service-management`,
    demoUrl: clean(import.meta.env.VITE_CAB_SERVICE_DEMO_URL),
    healthUrl: clean(import.meta.env.VITE_CAB_SERVICE_HEALTH_URL),
  },
  {
    id: "smart-attent-test",
    name: "SmartAttentTest",
    tagline: "Attendance tracking with rotating signed QR codes and geofencing.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "React 19", "PWA"],
    skills: ["Security", "Full-Stack", "DevOps"],
    proof: "HMAC-SHA256 rotating QR tokens with server-side Haversine geofencing.",
    githubUrl: clean(import.meta.env.VITE_SMART_ATTEND_REPO_URL) || `${GITHUB_PROFILE}/SmartAttentTest`,
    demoUrl: clean(import.meta.env.VITE_SMART_ATTEND_DEMO_URL),
    healthUrl: clean(import.meta.env.VITE_SMART_ATTEND_HEALTH_URL),
  },
  {
    id: "news-portal-cms",
    name: "news-portal-cms",
    tagline: "News portal with an editorial approval workflow.",
    stack: ["Next.js 15", "Express", "MongoDB", "Cloudinary", "Tiptap"],
    skills: ["ITSM", "Change Governance", "Full-Stack", "Cloud"],
    proof: "Editorial governance workflow with role-based access.",
    githubUrl: clean(import.meta.env.VITE_NEWS_PORTAL_REPO_URL) || `${GITHUB_PROFILE}/news-portal-cms`,
    demoUrl: clean(import.meta.env.VITE_NEWS_PORTAL_DEMO_URL),
    healthUrl: clean(import.meta.env.VITE_NEWS_PORTAL_HEALTH_URL),
  },
  {
    id: "business-scrapper",
    name: "business-scrapper",
    kind: "cli",
    tagline: "Location-agnostic Python lead-discovery pipeline with SSRF-hardened website checks and outreach-ready Excel exports.",
    stack: ["Python 3.11", "Playwright", "Pydantic v2", "httpx", "SQLite", "Streamlit"],
    skills: ["Security", "Data & Automation", "AI Automation", "DevOps"],
    proof: "DNS-pinned SSRF protection, formula-injection-safe Excel export, strict mypy/ruff (Bandit) and offline pytest suite.",
    githubUrl: clean(import.meta.env.VITE_BUSINESS_SCRAPPER_REPO_URL) || `${GITHUB_PROFILE}/business-scrapper`,
    demoUrl: clean(import.meta.env.VITE_BUSINESS_SCRAPPER_DEMO_URL),
    healthUrl: clean(import.meta.env.VITE_BUSINESS_SCRAPPER_HEALTH_URL),
  },
  {
    id: "tourism-portal",
    name: "tourism-portal (Serendib Trails)",
    kind: "web",
    tagline: "Sri Lanka private tour & chauffeur-guide booking portal with interactive MapLibre itineraries and admin demo mode.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Firebase", "MapLibre GL", "Vitest"],
    skills: ["Cloud", "Security", "Full-Stack", "DevOps"],
    proof: "Firestore & Storage security-rules emulator tests, transactional email previews, and Firebase App Hosting launch guide.",
    githubUrl: clean(import.meta.env.VITE_TOURISM_PORTAL_REPO_URL) || `${GITHUB_PROFILE}/tourism-portal`,
    demoUrl: clean(import.meta.env.VITE_TOURISM_PORTAL_DEMO_URL),
    healthUrl: clean(import.meta.env.VITE_TOURISM_PORTAL_HEALTH_URL),
  },
];

/** Sorted, de-duplicated list of every skill used by the project grid. */
export const ALL_SKILLS: string[] = Array.from(new Set(PROJECTS.flatMap((p) => p.skills))).sort();
