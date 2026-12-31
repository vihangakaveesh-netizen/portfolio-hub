import type { Project } from "../types";

interface Props {
  project: Project;
}

export default function ProjectCard({ project }: Props) {
  return (
    <article className="card project-card">
      <h3>{project.name}</h3>
      <p className="muted">{project.tagline}</p>

      <ul className="chips" aria-label="Technology stack">
        {project.stack.map((s) => (
          <li key={s} className="chip">
            {s}
          </li>
        ))}
      </ul>

      <p className="proof">
        <strong>CV skill proof:</strong> {project.proof}
      </p>

      <div className="card-actions">
        <a className="btn btn-ghost" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        {project.demoUrl ? (
          <a className="btn" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
            Live Demo
          </a>
        ) : project.kind === "cli" ? (
          <span className="btn btn-disabled" aria-disabled="true" title="Run locally via CLI or Streamlit dashboard">
            CLI &amp; Local Dashboard
          </span>
        ) : (
          <span className="btn btn-disabled" aria-disabled="true" title="Source & CI verified on GitHub">
            CI Verified on GitHub
          </span>
        )}
      </div>
    </article>
  );
}
