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

export interface ExperienceStat {
  value: string;
  suffix: string;
  label: string;
  icon: "award" | "thumbs" | "check" | "globe";
}

export interface ShowcaseMedia {
  src: string;
  alt: string;
  caption: string;
  type?: "image" | "video";
  poster?: string;
}

export type StackVariant = "right-up" | "left-up" | "right-down";

export interface ShowcaseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  images: ShowcaseMedia[];
  stackVariant: StackVariant;
  aspectRatio: string;
  demoUrl?: string;
  caseStudyUrl?: string;
  statusLabel?: string;
}

export interface ExtraLiveApp {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  demoUrl: string;
  caseStudyUrl?: string;
}

export interface RecognitionItem {
  title: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type ServiceState = "UP" | "COLD-STARTING" | "OFFLINE" | "NOT-CONFIGURED" | "CHECKING";

export interface ServiceStatus {
  state: ServiceState;
  latencyMs: number | null;
  httpStatus: number | null;
  checkedAt: number | null;
}
