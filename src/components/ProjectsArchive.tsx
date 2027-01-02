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
      <section className="band band-ivory archive-hero">
        <div className="container">
          <button type="button" className="back-link" onClick={onBackHome}>
            &larr; Back to Overview
          </button>

          <div className="archive-head">
            <div>
              <p className="eyebrow">Technical Archive &amp; Source Code</p>
              <h1 className="archive-title">All Public Projects &amp; Repositories</h1>
              <p className="archive-lead">
                Every open-source build with its full technology stack, architecture notes, GitHub repository,
                and live deployment links where available.
              </p>
            </div>
            <a
              className="btn btn-outline"
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Profile &#8599;
            </a>
          </div>
        </div>
      </section>

      <section className="band band-white">
        <div className="container">
          <div className="pills" role="group" aria-label="Filter public projects">
            <button
              type="button"
              className={`pill${activeFilter === null ? " pill-active" : ""}`}
              aria-pressed={activeFilter === null}
              onClick={() => setActiveFilter(null)}
            >
              All ({PROJECTS.length})
            </button>
            <button
              type="button"
              className={`pill${activeFilter === LIVE_FILTER ? " pill-active" : ""}`}
              aria-pressed={activeFilter === LIVE_FILTER}
              onClick={() => setActiveFilter(activeFilter === LIVE_FILTER ? null : LIVE_FILTER)}
            >
              Live Demos
            </button>
            {ALL_SKILLS.map((skill) => (
              <button
                key={skill}
                type="button"
                className={`pill${activeFilter === skill ? " pill-active" : ""}`}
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
