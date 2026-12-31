import { useMemo, useState } from "react";
import { ALL_SKILLS, PROFILE, PROJECTS } from "./config/projects";
import ProjectCard from "./components/ProjectCard";
import StatusMonitor from "./components/StatusMonitor";
import ThemeToggle from "./components/ThemeToggle";

export default function App() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  const visible = useMemo(
    () => (activeSkill ? PROJECTS.filter((p) => p.skills.includes(activeSkill)) : PROJECTS),
    [activeSkill],
  );

  return (
    <>
      <header className="topbar">
        <span className="brand">{PROFILE.name}</span>
        <nav aria-label="Primary">
          <a href="#projects">Projects</a>
          <a href="#delivery">Delivery</a>
          <a href="#status">Status</a>
        </nav>
        <ThemeToggle />
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">CV &amp; Portfolio Hub · Colombo, Sri Lanka</p>
          <h1>{PROFILE.name}</h1>
          <p className="lead">{PROFILE.headline}</p>
          <p className="muted">
            BSc (Hons) Software Engineering (First Class) · Extended SE Intern @ Virtusa · AWS CLF-C02 &amp; JSM Admin
            in progress. Every project below is deployed, tested in CI, and monitored live.
          </p>
          <div className="card-actions">
            <a className="btn" href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub Profile
            </a>
            <a className="btn btn-ghost" href="mailto:vihangapalliyage@gmail.com">
              Email Me
            </a>
            <a className="btn btn-ghost" href="#status">
              Live Status
            </a>
          </div>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <div className="section-head">
            <h2 id="projects-title">Projects</h2>
          </div>

          <div className="pills" role="group" aria-label="Filter projects by skill">
            <button
              type="button"
              className={`pill${activeSkill === null ? " pill-active" : ""}`}
              aria-pressed={activeSkill === null}
              onClick={() => setActiveSkill(null)}
            >
              All
            </button>
            {ALL_SKILLS.map((skill) => (
              <button
                key={skill}
                type="button"
                className={`pill${activeSkill === skill ? " pill-active" : ""}`}
                aria-pressed={activeSkill === skill}
                onClick={() => setActiveSkill(activeSkill === skill ? null : skill)}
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
          <h2 id="delivery-title">Enterprise &amp; Client Delivery</h2>
          <div className="grid">
            <article className="card">
              <h3>Telecom Enterprise Support</h3>
              <p className="muted">
                Java and Angular change requests (CR) and keep-the-lights-on (KTLO) support for a production telecom
                platform, covering incident triage, defect resolution, and release coordination.
              </p>
            </article>
            <article className="card">
              <h3>Mobile Accessories E-Commerce</h3>
              <p className="muted">
                End-to-end production e-commerce platform (private repository) covering storefront, catalog and order
                workflows, payment/API integrations, custom domain/DNS configuration, and ongoing support.
              </p>
              <div className="card-actions">
                <a
                  className="btn"
                  href="https://nextlevelmobile01.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Live Store
                </a>
              </div>
            </article>
            <article className="card">
              <h3>Floral E-Commerce Platform</h3>
              <p className="muted">
                End-to-end floral e-commerce storefront and order management delivery for a private client (private
                repository; domain launch pending).
              </p>
            </article>
          </div>
        </section>

        <StatusMonitor projects={PROJECTS} />
      </main>

      <footer className="footer muted">
        <span>&copy; {new Date().getFullYear()} {PROFILE.name}</span>
        <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </footer>
    </>
  );
}
