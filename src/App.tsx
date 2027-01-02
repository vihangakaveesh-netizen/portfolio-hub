import { useEffect, useMemo, useState } from "react";
import FeaturedWorkItem from "./components/FeaturedWorkItem";
import ProjectsArchive from "./components/ProjectsArchive";
import ThemeToggle from "./components/ThemeToggle";
import { HIGHLIGHTS, PROFILE, SERVICES, TIMELINE } from "./config/projects";

type View = "home" | "projects";
type AudienceFilter = "all" | "client" | "app";

function viewFromPath(): View {
  return window.location.pathname.replace(/\/+$/, "") === "/projects" ? "projects" : "home";
}

export default function App() {
  const [view, setView] = useState<View>(viewFromPath);
  const [audience, setAudience] = useState<AudienceFilter>("all");

  useEffect(() => {
    const onPopState = () => {
      setView(viewFromPath());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = (next: View, hash?: string) => {
    const targetPath = next === "projects" ? "/projects" : "/";
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
    }
    setView(next);
    if (hash) {
      window.requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo(0, 0);
    }
  };

  const filteredHighlights = useMemo(() => {
    if (audience === "all") return HIGHLIGHTS;
    return HIGHLIGHTS.filter((item) => item.audience === audience);
  }, [audience]);

  const clientCount = useMemo(() => HIGHLIGHTS.filter((h) => h.audience === "client").length, []);
  const appCount = useMemo(() => HIGHLIGHTS.filter((h) => h.audience === "app").length, []);

  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <a
            className="brand"
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("home");
            }}
          >
            {PROFILE.name}
          </a>

          <nav className="topnav" aria-label="Primary">
            <a
              href="/#work"
              onClick={(e) => {
                e.preventDefault();
                navigate("home", "work");
              }}
            >
              Selected Work
            </a>
            <a
              href="/#services"
              onClick={(e) => {
                e.preventDefault();
                navigate("home", "services");
              }}
            >
              How I Help
            </a>
            <a
              href="/#story"
              onClick={(e) => {
                e.preventDefault();
                navigate("home", "story");
              }}
            >
              Story
            </a>
            <a
              href="/projects"
              className={view === "projects" ? "nav-active" : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigate("projects");
              }}
            >
              All Projects
            </a>
          </nav>

          <div className="topbar-actions">
            <ThemeToggle />
            <a className="btn btn-primary btn-sm" href={`mailto:${PROFILE.email}`}>
              Let&apos;s Talk
            </a>
          </div>
        </div>
      </header>

      <main>
        {view === "projects" ? (
          <ProjectsArchive onBackHome={() => navigate("home")} />
        ) : (
          <>
            {/* BAND 1: HERO (WARM IVORY) */}
            <section className="band band-ivory hero-band">
              <div className="container hero-grid">
                <div className="hero-copy">
                  <div className="availability">
                    <span className="avail-dot" aria-hidden="true" />
                    <span>Colombo, Sri Lanka &middot; Available for client work &amp; full-time roles</span>
                  </div>

                  <h1 className="hero-title">
                    I build calm, practical web platforms&mdash;and turn messy workflows into clear systems.
                  </h1>

                  <p className="hero-lead">
                    I work with business owners to launch e-commerce storefronts and booking portals that feel
                    effortless to use, while bringing enterprise operations and business analysis rigor to every
                    release.
                  </p>

                  <div className="hero-actions">
                    <a
                      className="btn btn-primary"
                      href="#work"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("home", "work");
                      }}
                    >
                      See Selected Work &#8595;
                    </a>
                    <a className="btn btn-outline" href={`mailto:${PROFILE.email}`}>
                      Let&apos;s Talk
                    </a>
                    <a
                      className="text-link"
                      href={PROFILE.caseStudyPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Read PM Case Study (PDF) &#8599;
                    </a>
                  </div>
                </div>

                <div className="hero-portrait-wrap">
                  <div className="portrait-backing" aria-hidden="true" />
                  <figure className="portrait-frame">
                    <img
                      src="/images/vihanga-portrait.jpg"
                      alt="Vihanga Kaveesh outdoors in Sri Lanka"
                    />
                  </figure>
                </div>
              </div>
            </section>

            {/* BAND 2: HOW I HELP (CRISP WHITE) */}
            <section id="services" className="band band-white">
              <div className="container">
                <div className="section-head">
                  <div>
                    <p className="eyebrow">How I Help</p>
                    <h2 className="section-title">Practical delivery from first idea to steady production.</h2>
                  </div>
                  <p className="section-aside">
                    Whether you are a business launching a storefront or a team untangling daily operations, the goal is
                    the same: clear scope, clean UX, and zero guesswork.
                  </p>
                </div>

                <div className="services-grid">
                  {SERVICES.map((service) => (
                    <article key={service.number} className="service-card">
                      <span className="service-num">{service.number}</span>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                      <ul className="service-list">
                        {service.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* BAND 3: SELECTED WORK (SOFT STONE) */}
            <section id="work" className="band band-stone">
              <div className="container">
                <div className="section-head">
                  <div>
                    <p className="eyebrow">Selected Work</p>
                    <h2 className="section-title">Client storefronts, booking portals &amp; live web apps.</h2>
                  </div>
                  <div className="pills" role="group" aria-label="Filter selected work">
                    <button
                      type="button"
                      className={`pill${audience === "all" ? " pill-active" : ""}`}
                      aria-pressed={audience === "all"}
                      onClick={() => setAudience("all")}
                    >
                      All Highlights ({HIGHLIGHTS.length})
                    </button>
                    <button
                      type="button"
                      className={`pill${audience === "client" ? " pill-active" : ""}`}
                      aria-pressed={audience === "client"}
                      onClick={() => setAudience("client")}
                    >
                      Client Websites ({clientCount})
                    </button>
                    <button
                      type="button"
                      className={`pill${audience === "app" ? " pill-active" : ""}`}
                      aria-pressed={audience === "app"}
                      onClick={() => setAudience("app")}
                    >
                      Live Web Apps ({appCount})
                    </button>
                  </div>
                </div>

                <div className="work-list">
                  {filteredHighlights.map((item, idx) => (
                    <FeaturedWorkItem key={item.id} item={item} reversed={idx % 2 === 1} />
                  ))}
                </div>

                <div className="archive-banner">
                  <div>
                    <h3>Looking for source code, tech stacks, or live API health?</h3>
                    <p>
                      Browse all 6 public repositories, architecture details, and real-time service status in the
                      technical archive.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => navigate("projects")}
                  >
                    Browse All Projects &amp; GitHub &#8594;
                  </button>
                </div>
              </div>
            </section>

            {/* BAND 4: STORY & EXPERIENCE (CRISP WHITE) */}
            <section id="story" className="band band-white">
              <div className="container">
                <blockquote className="pull-quote">
                  &ldquo;Good software should feel effortless to use&mdash;and clear to maintain long after launch
                  day.&rdquo;
                </blockquote>

                <div className="story-grid">
                  <div className="story-narrative">
                    <p className="eyebrow">Background &amp; Perspective</p>
                    <h2 className="section-title">Bridging business goals and live production systems.</h2>
                    <p>
                      My work sits at the intersection of client delivery and enterprise operations. On the enterprise
                      side, I support live telecom systems&mdash;handling change requests, REST/SOAP validation, and
                      keeping production steady. On the client side, I partner directly with founders to ship clean
                      e-commerce stores and custom booking platforms.
                    </p>
                    <p>
                      Because I see both sides, I do not build bloated interfaces or over-engineered tools. Every
                      project starts with how real people will actually use it on a Monday morning.
                    </p>
                  </div>

                  <div className="timeline-list" aria-label="Experience and education timeline">
                    {TIMELINE.map((item) => (
                      <article key={item.org} className="timeline-row">
                        <div className="timeline-top">
                          <h3>{item.org}</h3>
                          <span className="timeline-period">{item.period}</span>
                        </div>
                        <p className="timeline-role">{item.role}</p>
                        <p className="timeline-detail">{item.detail}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* BAND 5: HOW WORKING TOGETHER FEELS (WARM IVORY) */}
            <section className="band band-ivory process-band">
              <div className="container">
                <div className="section-head">
                  <div>
                    <p className="eyebrow">Working Together</p>
                    <h2 className="section-title">Simple, transparent steps from conversation to launch.</h2>
                  </div>
                </div>

                <div className="process-grid">
                  <article className="process-step">
                    <span className="process-num">01.</span>
                    <h3>Listen &amp; Map</h3>
                    <p>
                      We clarify what your customers or team actually need, lock down the core pages and workflows, and
                      cut out unnecessary clutter before writing code.
                    </p>
                  </article>
                  <article className="process-step">
                    <span className="process-num">02.</span>
                    <h3>Design &amp; Build</h3>
                    <p>
                      I build in clear milestones with real previews you can click through on your phone and laptop, so
                      there are no surprises at the end.
                    </p>
                  </article>
                  <article className="process-step">
                    <span className="process-num">03.</span>
                    <h3>Launch &amp; Hand Over</h3>
                    <p>
                      Every form, payment or order flow, and domain setting is tested before go-live, followed by a
                      clean handover and steady post-launch support.
                    </p>
                  </article>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* BAND 6: CLOSING CTA & FOOTER (DEEP INK) */}
      <footer className="band band-ink footer-band">
        <div className="container">
          <div className="cta-block">
            <p className="eyebrow eyebrow-light">Start a Conversation</p>
            <h2 className="cta-title">
              Have a storefront, web platform, or operational problem you want solved?
            </h2>
            <p className="cta-sub">
              Reach out with a short note about what you are building or hiring for. I respond personally within a day.
            </p>
            <div className="cta-actions">
              <a className="btn btn-light" href={`mailto:${PROFILE.email}`}>
                Email {PROFILE.email}
              </a>
              <button
                type="button"
                className="btn btn-ink-outline"
                onClick={() => navigate("projects")}
              >
                Browse All Projects
              </button>
              <a
                className="btn btn-ink-outline"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub &#8599;
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              &copy; {new Date().getFullYear()} {PROFILE.name} &middot; {PROFILE.location}
            </span>
            <div className="footer-links">
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <a href={PROFILE.caseStudyPdfUrl} target="_blank" rel="noopener noreferrer">
                PM Case Study (PDF)
              </a>
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
