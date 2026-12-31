import type { Project } from "../types";

const GITHUB_PROFILE = "https://github.com/vihangakaveesh-netizen";

export const PROFILE = {
  name: "Vihanga Kaveesh",
  headline: "Software Engineering, DevOps & ITSM Automation",
  githubUrl: GITHUB_PROFILE,
} as const;

/** Trim an env value and return "" when it is missing. */
function clean(value: string | undefined): string {
  return (value ?? "").trim();
}

export const PROJECTS: Project[] = [
  {
    id: "pm-tool",
    name: "PM-Tool",
    tagline: "AI standup-to-ticket tracker with human-in-the-loop approval and audit logs.",
    stack: ["FastAPI", "React 19", "TypeScript", "MongoDB", "Docker"],
    skills: ["AI & ML", "ITSM & Governance", "DevOps & Cloud"],
    proof: "",
    githubUrl: clean(import.meta.env.VITE_PM_TOOL_REPO_URL) || `${GITHUB_PROFILE}/PM-Tool`,
    demoUrl: clean(import.meta.env.VITE_PM_TOOL_DEMO_URL),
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
    demoUrl: clean(import.meta.env.VITE_WATTWISE_DEMO_URL),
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
    demoUrl: clean(import.meta.env.VITE_FAKE_NEWS_DEMO_URL),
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
