import type { HighlightWork } from "../types";

interface Props {
  item: HighlightWork;
  reversed?: boolean;
}

export default function FeaturedWorkItem({ item, reversed = false }: Props) {
  return (
    <article className={`work-row${reversed ? " work-row-reversed" : ""}`}>
      <div className="work-visual">
        {item.image ? (
          <div className="work-frame">
            <img
              src={item.image}
              alt={item.imageAlt || item.title}
              loading="lazy"
            />
          </div>
        ) : (
          <div className="work-preview-card" aria-label={`${item.title} preview`}>
            <div className="preview-chrome">
              <span className="preview-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="preview-label">{item.statusLabel}</span>
            </div>
            <div className="preview-body">
              <span className="preview-index">{item.number}</span>
              <p className="preview-title">{item.title}</p>
              <ul className="preview-points">
                {item.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="work-copy">
        <div className="work-meta">
          <span className="work-number">{item.number}</span>
          <span className="work-cat">{item.category}</span>
          <span className="work-year">{item.year}</span>
        </div>

        <h3 className="work-title">{item.title}</h3>
        <p className="work-summary">{item.summary}</p>
        <p className="work-outcome">{item.outcome}</p>

        <ul className="work-highlights">
          {item.highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <div className="work-actions">
          {item.demoUrl ? (
            <a
              className="btn btn-primary"
              href={item.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Live Demo &#8599;
            </a>
          ) : (
            <span className="work-status-note">{item.statusLabel}</span>
          )}

          {item.caseStudyUrl && (
            <a
              className="btn btn-outline"
              href={item.caseStudyUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read Case Study (PDF) &#8599;
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
