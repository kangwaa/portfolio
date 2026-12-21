import React from "react";
import { ProjectLink, SELECTED_WORK } from "../data/portfolio";
import { ExternalArrowIcon, PlayIcon } from "./Icons";

function renderLinkIcon(kind: ProjectLink["kind"]) {
  if (kind === "video") {
    return <PlayIcon />;
  }
  return <ExternalArrowIcon />;
}

export function SelectedWork() {
  const [featuredItem, ...secondaryItems] = SELECTED_WORK;

  return (
    <section id="work" className="content-section section-tinted">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Selected work</h2>
          <p className="section-lead">
            Representative systems and technical work showing how I scope,
            evaluate, and build end-to-end.
          </p>
        </div>

        {featuredItem && (
          <article className="surface-card work-spotlight">
            <div className="spotlight-main">
              <div className="work-card-header">
                <div className="work-badge-row">
                  <span className={`work-badge work-badge--${featuredItem.accent}`}>
                    {featuredItem.context}
                  </span>
                  {featuredItem.status && (
                    <span className="work-status-badge">
                      <span className="work-status-dot" aria-hidden="true" />
                      {featuredItem.status}
                    </span>
                  )}
                </div>
                <h3 className="work-title work-title--featured">
                  {featuredItem.title}
                </h3>
              </div>

              <p className="work-description">{featuredItem.description}</p>

              {featuredItem.tools && featuredItem.tools.length > 0 && (
                <ul className="work-tool-list" aria-label="Tools used">
                  {featuredItem.tools.map((tool) => (
                    <li key={tool} className="work-tool-tag">
                      {tool}
                    </li>
                  ))}
                </ul>
              )}

              <div className="work-actions">
                {featuredItem.links?.map((link, idx) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`work-link ${
                      idx === 0
                        ? `work-link--${featuredItem.accent}`
                        : "work-link--secondary"
                    }`}
                  >
                    <span>{link.label}</span>
                    {renderLinkIcon(link.kind)}
                  </a>
                ))}
                {featuredItem.linkPlaceholder && (
                  <span className="work-link-placeholder">
                    {featuredItem.linkPlaceholder}
                  </span>
                )}
              </div>
            </div>

            <div className="spotlight-aside">
              {featuredItem.metrics && featuredItem.metrics.length > 0 && (
                <div className="aside-block">
                  <p className="aside-label">
                    {featuredItem.status
                      ? "Current evaluation & red-team results"
                      : "Evaluation & red-team results"}
                  </p>
                  <dl className="metrics-stack" aria-label="Evaluation metrics">
                    {featuredItem.metrics.map((metric) => (
                      <div key={metric.label} className="metric-row">
                        <dt className="metric-label">{metric.label}</dt>
                        <dd className="metric-value">{metric.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {featuredItem.workflowSteps && featuredItem.workflowSteps.length > 0 && (
                <div className="aside-block aside-block--flow">
                  <p className="aside-label">Bounded loop</p>
                  <ol className="workflow-steps">
                    {featuredItem.workflowSteps.map((step, index) => (
                      <li key={step} className="workflow-step">
                        <span className="workflow-index">0{index + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </article>
        )}

        <div className="work-secondary-grid">
          {secondaryItems.map((item) => (
            <article
              key={item.title}
              className={`surface-card work-card work-card--${item.accent}`}
            >
              <div className="work-card-body">
                <div className="work-card-header">
                  <span className={`work-badge work-badge--${item.accent}`}>
                    {item.context}
                  </span>
                  <h3 className="work-title">{item.title}</h3>
                </div>

                <p className="work-description">{item.description}</p>
              </div>

              <div className="work-card-bottom">
                {item.tools && item.tools.length > 0 && (
                  <ul className="work-tool-list" aria-label="Tools used">
                    {item.tools.map((tool) => (
                      <li key={tool} className="work-tool-tag">
                        {tool}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="work-actions">
                  {item.links?.map((link, idx) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`work-link ${
                        idx === 0
                          ? `work-link--${item.accent}`
                          : "work-link--secondary"
                      }`}
                    >
                      <span>{link.label}</span>
                      {renderLinkIcon(link.kind)}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SelectedWork;
