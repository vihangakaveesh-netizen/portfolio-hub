import { useMemo, useState } from "react";
import { ALL_SKILLS, PROFILE, PROJECTS } from "./config/projects";
import ProjectCard from "./components/ProjectCard";
import StatusMonitor from "./components/StatusMonitor";
import ThemeToggle from "./components/ThemeToggle";

const LIVE_FILTER = "__LIVE__";

export default function App() {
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
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#">
            {PROFILE.name}
          </a>
          <nav aria-label="Primary">
            <a href="#projects">Projects</a>
            <a href="#delivery">Client Delivery</a>
            <a href="#status">Status</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">Software Engineering &middot; DevOps &middot; ITSM &middot; Colombo, Sri Lanka</p>
          <h1>{PROFILE.name}</h1>
          <p className="lead">
            First-Class BSc (Hons) Software Engineering graduate &amp; Extended SE Intern at Virtusa. Building reliable
            cloud deployments, workflow automation, and full-stack applications.
          </p>

          <ul className="cred-list" aria-label="Highlights">
            <li className="cred-item">BSc SE (First Class)</li>
            <li className="cred-item">Virtusa (Java / Angular / ITSM)</li>
            <li className="cred-item">AWS CLF-C02 (In Progress)</li>
          </ul>

          <div className="hero-actions">
            <a className="btn" href="#projects">
              Explore Projects &#8595;
            </a>
            <a className="btn btn-ghost" href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub Profile &#8599;
            </a>
            <a className="btn btn-ghost" href="mailto:vihangapalliyage@gmail.com">
              Email Me
            </a>
          </div>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <div className="section-head">
            <div>
              <h2 id="projects-title">Featured Projects</h2>
              <p className="muted">Click any live app to test it immediately, or inspect the source on GitHub.</p>
            </div>
          </div>

          <div className="pills" role="group" aria-label="Filter projects">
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

          <div className="grid">
            {visible.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </section>

        <section id="delivery" className="section" aria-labelledby="delivery-title">
          <div className="section-head">
            <div>
              <h2 id="delivery-title">Enterprise &amp; Client Delivery</h2>
              <p className="muted">Production systems and private client platforms delivered end-to-end.</p>
            </div>
          </div>

          <div className="grid grid-2">
            <article className="card delivery-card">
              <div className="card-top">
                <h3>Telecom Enterprise Operations</h3>
                <span className="chip">Virtusa</span>
              </div>
              <p className="muted">
                Java and Angular change requests (CR), keep-the-lights-on (KTLO) maintenance, incident triage, and
                REST/SOAP release validation.
              </p>
            </article>

            <article className="card delivery-card">
              <div className="card-top">
                <h3>Next Level Mobile &mdash; E-Commerce</h3>
                <span className="chip">Client Delivery</span>
              </div>
              <p className="muted">
                Production mobile-accessories storefront with catalog, order workflows, custom domain setup, and ongoing
                cloud support.
              </p>
              <div className="card-actions">
                <a className="btn" href="https://nextlevelmobile01.com" target="_blank" rel="noopener noreferrer">
                  Visit Live Site &#8599;
                </a>
              </div>
            </article>

            <article className="card delivery-card">
              <div className="card-top">
                <h3>Serendib Trails &mdash; Tourism Portal</h3>
                <span className="chip">Private Repo</span>
              </div>
              <p className="muted">
                Sri Lanka private tour and chauffeur-guide booking platform built with Next.js, TypeScript, Firebase,
                and interactive MapLibre itineraries.
              </p>
            </article>

            <article className="card delivery-card">
              <div className="card-top">
                <h3>Floral E-Commerce Platform</h3>
                <span className="chip">Domain Pending</span>
              </div>
              <p className="muted">
                Custom floral storefront, product catalog, and order management platform delivered for a private client.
              </p>
            </article>
          </div>
        </section>

        <StatusMonitor projects={PROJECTS} />
      </main>

      <footer className="footer muted">
        <span>
          &copy; {new Date().getFullYear()} {PROFILE.name} &middot; Colombo, Sri Lanka
        </span>
        <div className="footer-links">
          <a href="mailto:vihangapalliyage@gmail.com">vihangapalliyage@gmail.com</a>
          <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </footer>
    </>
  );
}
