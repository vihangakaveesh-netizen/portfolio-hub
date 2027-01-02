import type { Project } from "../types";

interface Props {
  project: Project;
}

export default function ProjectCard({ project }: Props) {
  const isLive = Boolean(project.demoUrl);
  const primaryHref = isLive ? project.demoUrl : project.githubUrl;

  return (
    <article className="archive-card">
      <div className="archive-card-top">
        <h3>
          <a className="card-title-link" href={primaryHref} target="_blank" rel="noopener noreferrer">
            {project.name}
          </a>
        </h3>
        {isLive ? (
          <span className="live-pill">
            <span className="live-dot" aria-hidden="true" />
            Live
          </span>
        ) : (
          <span className="repo-pill">Repo</span>
        )}
      </div>

      <p className="archive-card-desc">{project.tagline}</p>

      <ul className="chips" aria-label="Technology stack">
        {project.stack.map((s) => (
          <li key={s} className="chip">
            {s}
          </li>
        ))}
      </ul>

      <div className="archive-card-actions">
        {isLive ? (
          <>
            <a className="btn btn-primary btn-sm" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              Open Live App &#8599;
            </a>
            <a className="btn btn-outline btn-sm" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub &#8599;
            </a>
          </>
        ) : (
          <a className="btn btn-outline btn-sm" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            View on GitHub &#8599;
          </a>
        )}
      </div>
    </article>
  );
}
