import { useMemo, useState } from "react";
import { ALL_SKILLS, PROFILE, PROJECTS } from "../config/projects";
import ProjectCard from "./ProjectCard";
import StatusMonitor from "./StatusMonitor";

const LIVE_FILTER = "__LIVE__";

interface Props {
  onBackHome: () => void;
}

export default function ProjectsArchive({ onBackHome }: Props) {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const visible = useMemo(() => {
    if (activeFilter === LIVE_FILTER) {
      return PROJECTS.filter((p) => Boolean(p.demoUrl));
    }
    if (activeFilter) {
      return PROJECTS.filter((p) => p.skills.includes(activeFilter));
    }
    return PROJECTS;
  }, [activeFilter]);

  return (
    <div className="archive-shell">
      <section className="g-band g-light archive-hero">
        <div className="g-container">
          <button type="button" className="back-link" onClick={onBackHome}>
            &larr; BACK TO OVERVIEW
          </button>

          <div className="archive-head">
            <div>
              <p className="g-eyebrow">04B/ TECHNICAL ARCHIVE</p>
              <h1 className="archive-title">ALL PUBLIC PROJECTS &amp; REPOSITORIES</h1>
              <p className="archive-lead">
                Every open-source build with its full technology stack, GitHub repository, and live deployment
                links where available.
              </p>
            </div>

            <a
              className="g-pill-cta g-pill-cta-dark"
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>GitHub Profile</span>
              <span className="g-lime-circle" aria-hidden="true">
                &#8599;
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="g-band g-light archive-list-band">
        <div className="g-container">
          <div className="g-pills" role="group" aria-label="Filter public projects">
            <button
              type="button"
              className={`g-filter-pill${activeFilter === null ? " active" : ""}`}
              aria-pressed={activeFilter === null}
              onClick={() => setActiveFilter(null)}
            >
              All ({PROJECTS.length})
            </button>
            <button
              type="button"
              className={`g-filter-pill${activeFilter === LIVE_FILTER ? " active" : ""}`}
              aria-pressed={activeFilter === LIVE_FILTER}
              onClick={() => setActiveFilter(activeFilter === LIVE_FILTER ? null : LIVE_FILTER)}
            >
              Live Demos
            </button>
            {ALL_SKILLS.map((skill) => (
              <button
                key={skill}
                type="button"
                className={`g-filter-pill${activeFilter === skill ? " active" : ""}`}
                aria-pressed={activeFilter === skill}
                onClick={() => setActiveFilter(activeFilter === skill ? null : skill)}
              >
                {skill}
              </button>
            ))}
          </div>

          <div className="archive-grid">
            {visible.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>

      <StatusMonitor projects={PROJECTS} />
    </div>
  );
}
