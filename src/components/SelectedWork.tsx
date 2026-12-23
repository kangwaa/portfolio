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
              <div className="spotlight-copy">
                <div className="work-card-header">
                  <span className={`work-badge work-badge--${featuredItem.accent}`}>
                    {featuredItem.context}
                  </span>
                  <h3 className="work-title work-title--featured">
                    {featuredItem.title}
                  </h3>
                </div>

                <p className="work-description">{featuredItem.description}</p>
              </div>

              <div className="work-card-bottom">
                {featuredItem.tools && featuredItem.tools.length > 0 && (
                  <ul className="work-tool-list" aria-label="Tools used">
                    {featuredItem.tools.map((tool) => (
                      <li key={tool} className="work-tool-tag">
                        {tool}
                      </li>
                    ))}
                  </ul>
                )}

                {featuredItem.statusNote && (
                  <div className="work-actions">
                    <span className="work-status-pill">
                      {featuredItem.statusNote}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {featuredItem.demoVideo && (
              <div className="spotlight-aside spotlight-aside--video">
                {featuredItem.demoVideoLabel && (
                  <p className="aside-label">{featuredItem.demoVideoLabel}</p>
                )}
                <div className="demo-video-frame">
                  <video
                    className="demo-video"
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={`${featuredItem.title} demo video`}
                  >
                    <source
                      src={`${process.env.PUBLIC_URL}${featuredItem.demoVideo}`}
                      type="video/mp4"
                    />
                    Your browser does not support embedded video playback.
                  </video>
                </div>
              </div>
            )}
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
