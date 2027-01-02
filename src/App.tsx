import { type FormEvent, useEffect, useRef, useState } from "react";
import ProjectsArchive from "./components/ProjectsArchive";
import ShowcaseGallery from "./components/ShowcaseGallery";
import {
  EXPERIENCE_STATS,
  EXTRA_LIVE_APPS,
  FAQ_ITEMS,
  HERO_AVATARS,
  HERO_SERVICES,
  PROFILE,
  RECOGNITION_ITEMS,
  SHOWCASE_ITEMS,
  TICKER_ITEMS,
} from "./config/projects";

type View = "home" | "projects";

function viewFromPath(): View {
  return window.location.pathname.replace(/\/+$/, "") === "/projects" ? "projects" : "home";
}

function StatWatermark({ icon }: { icon: "award" | "thumbs" | "check" | "globe" }) {
  if (icon === "award") {
    return (
      <svg className="stat-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2">
        <circle cx="32" cy="24" r="14" />
        <path d="M24 36l-4 20 12-6 12 6-4-20" />
      </svg>
    );
  }
  if (icon === "thumbs") {
    return (
      <svg className="stat-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M20 28v24H10V28h10zm0 0l10-18c3 0 6 2 6 6v8h14c3 0 5 2 5 5l-3 18c-.5 3-3 5-6 5H20" />
      </svg>
    );
  }
  if (icon === "check") {
    return (
      <svg className="stat-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2">
        <circle cx="32" cy="32" r="22" />
        <path d="M22 33l7 7 14-16" />
      </svg>
    );
  }
  return (
    <svg className="stat-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2">
      <circle cx="32" cy="32" r="22" />
      <ellipse cx="32" cy="32" rx="10" ry="22" />
      <path d="M11 26h42M11 38h42" />
    </svg>
  );
}

export default function App() {
  const [view, setView] = useState<View>(viewFromPath);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [recIdx, setRecIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [sentNotice, setSentNotice] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onPopState = () => setView(viewFromPath());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (view !== "home") return;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (targets.length === 0) return;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [view]);

  useEffect(() => {
    if (view !== "home") return;
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reducedMotion) {
      heroEl.style.setProperty("--hero-p", "0");
      return;
    }

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const progress = Math.min(1, Math.max(0, window.scrollY / 260));
      heroEl.style.setProperty("--hero-p", progress.toFixed(3));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [view]);

  const navigate = (next: View, hash?: string) => {
    setMobileMenuOpen(false);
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

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${contactName || "Client"}`);
    const body = encodeURIComponent(
      `Name: ${contactName}\nEmail: ${contactEmail}\n\n${contactMessage}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
  };

  const currentRec = RECOGNITION_ITEMS[recIdx];

  return (
    <div className="gloryn-shell">
      {/* TOP NAVIGATION BAR */}
      <header className="g-nav-wrap">
        <div className="g-container g-nav">
          <a
            href="/"
            className="g-logo"
            onClick={(e) => {
              e.preventDefault();
              navigate("home");
            }}
          >
            {PROFILE.brand}
          </a>

          <nav className="g-nav-links" aria-label="Primary">
            <a
              href="/"
              className={view === "home" ? "active" : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigate("home");
              }}
            >
              Home
            </a>
            <a
              href="/#about"
              onClick={(e) => {
                e.preventDefault();
                navigate("home", "about");
              }}
            >
              About
            </a>
            <a
              href="/#work"
              onClick={(e) => {
                e.preventDefault();
                navigate("home", "work");
              }}
            >
              Work
            </a>
            <a
              href="/projects"
              className={view === "projects" ? "active" : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigate("projects");
              }}
            >
              All Projects
            </a>
          </nav>

          <div className="g-nav-right">
            <a
              href="/#contact"
              className="g-hire-btn"
              onClick={(e) => {
                e.preventDefault();
                navigate("home", "contact");
              }}
            >
              Hire Me
            </a>
            <button
              type="button"
              className="g-menu-toggle"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              {mobileMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="g-mobile-drawer" aria-label="Mobile navigation">
            <a
              href="/"
              className={view === "home" ? "active" : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigate("home");
              }}
            >
              Home
            </a>
            <a
              href="/#about"
              onClick={(e) => {
                e.preventDefault();
                navigate("home", "about");
              }}
            >
              About
            </a>
            <a
              href="/#work"
              onClick={(e) => {
                e.preventDefault();
                navigate("home", "work");
              }}
            >
              Work
            </a>
            <a
              href="/projects"
              className={view === "projects" ? "active" : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigate("projects");
              }}
            >
              All Projects
            </a>
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                navigate("home", "contact");
              }}
            >
              Contact
            </a>
          </nav>
        )}
      </header>

      <main>
        {view === "projects" ? (
          <ProjectsArchive onBackHome={() => navigate("home")} />
        ) : (
          <>
            {/* BAND 1: HERO (01/ INTRODUCTION) */}
            <section ref={heroRef} className="g-band g-light g-hero">
              <div className="g-container">
                <p className="g-eyebrow">01/ INTRODUCTION</p>

                <div className="hero-headline-top">
                  <h1>INDEPENDENT &ndash; WEB</h1>
                  <span className="hero-asterisk" aria-hidden="true">
                    <svg viewBox="0 0 36 36" fill="none" stroke="#17181E" strokeWidth="3.2" strokeLinecap="round">
                      <path d="M18 5v26M5 18h26M8.8 8.8l18.4 18.4M27.2 8.8L8.8 27.2" />
                    </svg>
                  </span>
                </div>

                <div className="hero-headline-bottom">
                  <div className="hero-mini-proof">
                    <div className="mini-circles" aria-hidden="true">
                      {HERO_AVATARS.map((abbr) => (
                        <span key={abbr}>{abbr}</span>
                      ))}
                    </div>
                    <p>
                      Bringing clarity and clean design to real business websites and live operational systems.
                    </p>
                  </div>
                  <div className="hero-display-right">DEVELOPER</div>
                </div>

                <div className="hero-stage">
                  <span className="hero-watermark" aria-hidden="true">
                    {PROFILE.brand}
                  </span>

                  <ul className="hero-services" aria-label="Core areas">
                    {HERO_SERVICES.map((srv) => (
                      <li key={srv}>{srv}</li>
                    ))}
                  </ul>

                  <div className="hero-portrait-box">
                    <div className="hero-portrait-tilt">
                      <img
                        src="/images/vihanga-gloryn.jpg"
                        alt="Vihanga Kaveesh — Independent Web Developer"
                      />
                      <div className="mobile-only mobile-portrait-badge">
                        <span className="pulse-dot" aria-hidden="true" />
                        <span>Colombo &middot; Available for work</span>
                      </div>
                    </div>
                    <a
                      href="#work"
                      className="scroll-badge"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("home", "work");
                      }}
                    >
                      Scroll
                      <br />
                      Down
                    </a>
                  </div>

                  <div className="hero-intro-right">
                    <h2>Creating Digital Experiences</h2>
                    <p>
                      I build mobile-first e-commerce storefronts and booking portals for clients, and design
                      practical workflow systems backed by enterprise QA &amp; business analysis.
                    </p>
                    <a
                      href="#work"
                      className="view-work-link"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate("home", "work");
                      }}
                    >
                      <span>View My Work</span>
                      <span className="g-lime-circle" aria-hidden="true">
                        &#8599;
                      </span>
                    </a>
                  </div>
                </div>

                <div className="hero-ticker" aria-label="Capabilities">
                  {TICKER_ITEMS.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </section>

            {/* BAND 2: ELECTRIC LIME BANNER */}
            <section className="g-lime-banner" aria-label="Delivery milestone">
              <div className="g-container g-lime-inner">
                <p>DELIVERY &amp; MILESTONES</p>
                <strong>2026</strong>
              </div>
            </section>

            {/* BAND 3: 02/ HISTORY — MY EXPERIENCE */}
            <section className="g-band g-dark reveal">
              <div className="g-container">
                <div className="exp-header">
                  <span className="g-eyebrow g-eyebrow-dark">
                    02/
                    <br />
                    HISTORY
                  </span>
                  <div className="exp-title-col">
                    <h2 className="g-h2 g-h2-light">
                      MY
                      <br />
                      EXPERIENCE
                    </h2>
                    <p className="g-muted-dark">
                      Currently employed at Virtusa supporting enterprise telecom operations&mdash;combining
                      First-Class Software Engineering foundations with independent client web delivery across Colombo.
                    </p>
                  </div>
                </div>

                <div className="stats-grid">
                  {EXPERIENCE_STATS.map((stat) => (
                    <article key={stat.label} className="stat-card">
                      <StatWatermark icon={stat.icon} />
                      <div className="stat-num">
                        {stat.value}
                        {stat.suffix && <span className="stat-accent">{stat.suffix}</span>}
                      </div>
                      <p className="stat-label">{stat.label}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* BAND 4: 03/ ABOUT ME */}
            <section id="about" className="g-band g-about reveal">
              <div className="g-container about-grid">
                <div className="about-left">
                  <span className="g-eyebrow">
                    03/
                    <br />
                    ABOUT ME
                  </span>
                  <p className="about-bio">
                    Currently employed at Virtusa in enterprise telecom operations while partnering independently with
                    businesses to build custom storefronts and booking portals.
                  </p>
                </div>

                <div className="about-right">
                  <div className="short-rule" aria-hidden="true" />
                  <p className="about-statement">
                    <span className="tone-dark">
                      I&apos;m a software engineer at Virtusa and independent web builder focused on practical,
                      user-centered platforms. From client storefronts to{" "}
                    </span>
                    <span className="tone-muted">
                      live enterprise operations, I build clean digital products that solve real bottlenecks.
                    </span>
                  </p>

                  <div className="about-actions">
                    <a
                      className="g-pill-cta g-pill-cta-dark"
                      href={PROFILE.caseStudyPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Read Case Study</span>
                      <span className="g-lime-circle" aria-hidden="true">
                        &#8599;
                      </span>
                    </a>
                    <button
                      type="button"
                      className="g-outline-btn"
                      onClick={() => navigate("projects")}
                    >
                      All Public Repos &#8594;
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* BAND 5: DELIVERY OVERVIEW BANNER + FLOATING WIDGET */}
            <section className="g-banner-media reveal">
              <div className="g-container media-banner-grid">
                <div className="media-banner-copy">
                  <span className="lime-short-bar" aria-hidden="true" />
                  <h2>
                    DELIVERY &amp;
                    <br />
                    SYSTEMS
                    <br />
                    OVERVIEW
                  </h2>
                </div>

                <div className="snapshot-widget">
                  <div className="snapshot-top">
                    <span className="g-lime-circle g-lime-sm" aria-hidden="true">
                      &#8599;
                    </span>
                    <span className="snapshot-title">Delivery Snapshot</span>
                    <span className="snapshot-dots" aria-hidden="true">
                      &bull;&bull;&bull;
                    </span>
                  </div>

                  <div className="snapshot-body">
                    <div className="snapshot-subhead">
                      <span>Shipped Builds</span>
                      <span className="snapshot-year">/2026</span>
                    </div>

                    <div className="gauge-wrap" aria-hidden="true">
                      <svg viewBox="0 0 200 110" className="gauge-svg">
                        <path
                          d="M 20 100 A 80 80 0 0 1 180 100"
                          fill="none"
                          stroke="#E5E7EB"
                          strokeWidth="16"
                          strokeLinecap="round"
                        />
                        <path
                          d="M 20 100 A 80 80 0 0 1 138 29"
                          fill="none"
                          stroke="#C6F10E"
                          strokeWidth="16"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="gauge-center">
                        <strong>9+</strong>
                        <span>Live &amp; Client</span>
                      </div>
                    </div>

                    <div className="snapshot-chips">
                      <span className="snap-chip">
                        <i className="dot-lime" /> 3 Client Sites
                      </span>
                      <span className="snap-chip">
                        <i className="dot-gray" /> 6 Public Repos
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* BAND 6: 04/ SELECTED WORK */}
            <section id="work" className="g-band g-work reveal">
              <div className="g-container">
                <p className="g-eyebrow">04/ SELECTED WORK</p>
                <div className="work-header-split">
                  <h2 className="g-h2">
                    CRAFTED FOR REAL
                    <br />
                    USERS &amp; TEAMS
                  </h2>
                  <p className="work-header-note">
                    A mix of client e-commerce storefronts, hospitality booking portals, and live operational tools
                    built to solve real workflow problems.
                  </p>
                </div>

                <div className="expertise-rows">
                  {SHOWCASE_ITEMS.map((item, idx) => {
                    const mediaFirst = idx % 2 === 1;
                    return (
                      <article
                        key={item.id}
                        className={`expertise-row${mediaFirst ? " expertise-row-flip" : ""}`}
                      >
                        <div className="exp-row-copy">
                          <h3>
                            <span>{item.number}</span> {item.title}
                          </h3>
                          <div className="exp-row-bottom">
                            <p>{item.description}</p>
                            <div className="exp-tags">
                              {item.tags.map((tag) => (
                                <span key={tag} className="g-tag-pill">
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <div className="exp-actions">
                              {item.demoUrl ? (
                                <a
                                  className="g-pill-cta g-pill-cta-dark g-pill-sm"
                                  href={item.demoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <span>Open Live Demo</span>
                                  <span className="g-lime-circle" aria-hidden="true">
                                    &#8599;
                                  </span>
                                </a>
                              ) : (
                                <span className="status-tag">{item.statusLabel}</span>
                              )}
                              {item.caseStudyUrl && (
                                <a
                                  className="g-outline-btn"
                                  href={item.caseStudyUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  Case Study (PDF) &#8599;
                                </a>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="exp-row-media">
                          <ShowcaseGallery
                            images={item.images}
                            variant={item.stackVariant}
                            aspectRatio={item.aspectRatio}
                          />
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Live Web Apps Row (Text-Only Cards) */}
                <div className="extra-apps-grid">
                  {EXTRA_LIVE_APPS.map((app) => (
                    <article key={app.id} className="extra-app-card">
                      <div className="extra-app-top">
                        <span className="extra-app-num">{app.number}</span>
                        <span className="extra-app-cat">{app.category}</span>
                      </div>
                      <h4>{app.title}</h4>
                      <p>{app.description}</p>
                      <div className="exp-tags">
                        {app.tags.map((t) => (
                          <span key={t} className="g-tag-pill">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="extra-app-foot">
                        <a
                          className="view-work-link"
                          href={app.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>Open Demo</span>
                          <span className="g-lime-circle" aria-hidden="true">
                            &#8599;
                          </span>
                        </a>
                        {app.caseStudyUrl && (
                          <a
                            className="g-outline-btn"
                            href={app.caseStudyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Case Study &#8599;
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </div>

                <div className="archive-strip">
                  <div>
                    <strong>Want to inspect source code &amp; live service health?</strong>
                    <p>View all 6 public repositories, stacks, and real-time /health checks.</p>
                  </div>
                  <button
                    type="button"
                    className="g-pill-cta g-pill-cta-dark"
                    onClick={() => navigate("projects")}
                  >
                    <span>All Public Projects</span>
                    <span className="g-lime-circle" aria-hidden="true">
                      &#8594;
                    </span>
                  </button>
                </div>
              </div>
            </section>

            {/* BAND 7: 05/ RECOGNITION — WHAT LEADERS SAY */}
            <section className="g-band g-dark g-testimonial reveal">
              <div className="g-container test-grid">
                <div>
                  <span className="g-eyebrow g-eyebrow-dark">
                    05/
                    <br />
                    RECOGNITION
                  </span>
                  <h2 className="g-h2 g-h2-light">
                    WHAT LEADERS
                    <br />
                    &amp; CLIENTS SAY
                  </h2>
                  <p className="g-muted-dark test-sub">
                    Feedback from enterprise production recognition and independent client work.
                  </p>
                </div>

                <div className="test-quote-col">
                  <h3 className="test-title">&ldquo;{currentRec.title}&rdquo;</h3>
                  <p className="test-quote">{currentRec.quote}</p>

                  <div className="test-stars" aria-label="5 out of 5 recognition">
                    &#9733;&#9733;&#9733;&#9733;&#9733;
                  </div>

                  <div className="test-footer">
                    <div className="test-author">
                      <span className="test-avatar">{currentRec.initials}</span>
                      <div>
                        <strong>{currentRec.author}</strong>
                        <span>{currentRec.role}</span>
                      </div>
                    </div>

                    <div className="test-arrows">
                      <button
                        type="button"
                        className="arrow-circle arrow-dark"
                        aria-label="Previous note"
                        onClick={() =>
                          setRecIdx((i) => (i - 1 + RECOGNITION_ITEMS.length) % RECOGNITION_ITEMS.length)
                        }
                      >
                        &larr;
                      </button>
                      <button
                        type="button"
                        className="arrow-circle arrow-light"
                        aria-label="Next note"
                        onClick={() => setRecIdx((i) => (i + 1) % RECOGNITION_ITEMS.length)}
                      >
                        &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* BAND 8: 06/ FAQ */}
            <section className="g-band g-faq reveal">
              <div className="g-container faq-grid">
                <div>
                  <p className="g-eyebrow">06/ FAQ</p>
                  <h2 className="g-h2">
                    DISCOVER
                    <br />
                    FREQUENTLY ASKED
                    <br />
                    QUESTIONS
                  </h2>
                </div>

                <div className="faq-list">
                  {FAQ_ITEMS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={item.question} className="faq-item">
                        <button
                          type="button"
                          className="faq-trigger"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                        >
                          <span>{item.question}</span>
                          <span className="faq-chevron" aria-hidden="true">
                            {isOpen ? "\u2228" : "\u2227"}
                          </span>
                        </button>
                        {isOpen && <p className="faq-answer">{item.answer}</p>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* BAND 9: LETS GET IN TOUCH */}
            <section id="contact" className="g-band g-dark g-contact reveal">
              <div className="g-container contact-grid">
                <div className="contact-heading">
                  <span className="lets-italic">Lets</span>
                  <h2>
                    GET IN
                    <br />
                    TOUCH
                  </h2>

                  <div className="contact-direct-links">
                    <a href={`mailto:${PROFILE.email}`} className="contact-direct-card">
                      <span className="cd-label">EMAIL</span>
                      <span className="cd-value">{PROFILE.email}</span>
                    </a>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-direct-card"
                    >
                      <span className="cd-label">LINKEDIN</span>
                      <span className="cd-value">linkedin.com/in/vihanga-kaveesh-36ab63275 &#8599;</span>
                    </a>
                  </div>
                </div>

                <form className="contact-form" onSubmit={handleContactSubmit}>
                  <label className="underline-field">
                    <span className="sr-only">Name</span>
                    <input
                      type="text"
                      placeholder="Name"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      required
                    />
                  </label>

                  <label className="underline-field">
                    <span className="sr-only">Email</span>
                    <input
                      type="email"
                      placeholder="Email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      required
                    />
                  </label>

                  <label className="underline-field underline-tall">
                    <span className="sr-only">Message</span>
                    <textarea
                      rows={3}
                      placeholder="Tell me about your storefront, website, or role"
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      required
                    />
                  </label>

                  <div className="contact-submit-row">
                    <button type="submit" className="g-pill-cta g-pill-cta-light">
                      <span>Send Message</span>
                      <span className="g-lime-circle" aria-hidden="true">
                        &#8599;
                      </span>
                    </button>
                    {sentNotice && (
                      <span className="sent-note">
                        Opening your email client to {PROFILE.email}...
                      </span>
                    )}
                  </div>
                </form>
              </div>
            </section>
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="g-dark g-footer">
        <div className="g-container">
          <div className="footer-top-bar">
            <span className="footer-brand">{PROFILE.brand}</span>
            <div className="footer-socials">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                in
              </a>
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                GH
              </a>
              <a href={`mailto:${PROFILE.email}`} aria-label="Email">
                @
              </a>
            </div>
          </div>

          <div className="footer-cols">
            <div>
              <h4>Services</h4>
              <ul>
                <li className="lime-link">Web Platforms</li>
                <li>E-Commerce</li>
                <li>Workflow Tools</li>
                <li>IT Operations</li>
              </ul>
            </div>

            <div>
              <h4>Client Work</h4>
              <ul>
                <li>Serendib Trails</li>
                <li>Next Level Mobile</li>
                <li>Amour Florals</li>
                <li>
                  <a href={PROFILE.caseStudyPdfUrl} target="_blank" rel="noopener noreferrer">
                    PM Case Study (PDF)
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4>Live Demos</h4>
              <ul>
                <li>
                  <a href="https://vihanga-pm-tool.web.app" target="_blank" rel="noopener noreferrer">
                    PM-Tool Portal
                  </a>
                </li>
                <li>
                  <a href="https://vihanga-wattwise.web.app" target="_blank" rel="noopener noreferrer">
                    WattWise Simulator
                  </a>
                </li>
                <li>
                  <a
                    href="https://fake-news-app-157451883219.us-central1.run.app"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Fake News Detector
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer-btn-link"
                    onClick={() => navigate("projects")}
                  >
                    All Public Repos
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4>Contact</h4>
              <ul>
                <li>{PROFILE.name}</li>
                <li>
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                </li>
                <li>
                  <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    LinkedIn &#8599;
                  </a>
                </li>
                <li>{PROFILE.location}</li>
              </ul>
            </div>
          </div>

          <div className="footer-legal">
            <span>&copy;{new Date().getFullYear()} {PROFILE.name} Portfolio</span>
            <span>Built in Colombo, Sri Lanka</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
