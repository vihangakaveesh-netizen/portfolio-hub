export interface Project {
  id: string;
  name: string;
  /** "web" (default) has a live URL and /health check; "cli" is a local pipeline/CLI tool. */
  kind?: "web" | "cli";
  tagline: string;
  /** Technology stack badges. */
  stack: string[];
  /** CV skills this project proves; used by the filter pills. */
  skills: string[];
  /** One-line statement of the CV skill proof. */
  proof: string;
  githubUrl: string;
  /** Live demo URL, or "" when not configured. */
  demoUrl: string;
  /** Full URL of the service /health endpoint, or "" when not configured. */
  healthUrl: string;
}

export interface HighlightWork {
  id: string;
  number: string;
  title: string;
  category: string;
  audience: "client" | "app";
  year: string;
  summary: string;
  outcome: string;
  image?: string;
  imageAlt?: string;
  demoUrl?: string;
  caseStudyUrl?: string;
  statusLabel: string;
  highlights: string[];
}

export interface ServicePillar {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface TimelineItem {
  org: string;
  period: string;
  role: string;
  detail: string;
}

export type ServiceState = "UP" | "COLD-STARTING" | "OFFLINE" | "NOT-CONFIGURED" | "CHECKING";

export interface ServiceStatus {
  state: ServiceState;
  /** Round-trip time in milliseconds, when a response was received. */
  latencyMs: number | null;
  /** HTTP status code, when a response was received. */
  httpStatus: number | null;
  checkedAt: number | null;
}
