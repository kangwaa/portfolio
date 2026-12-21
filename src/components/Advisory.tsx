import React from "react";
import { ADVISORY_OFFERINGS, AdvisoryOffering } from "../data/portfolio";
import { CompassIcon, ExternalArrowIcon, UsersIcon } from "./Icons";

function renderOfferingIcon(accent: AdvisoryOffering["accent"]) {
  if (accent === "indigo") {
    return <CompassIcon />;
  }
  return <UsersIcon />;
}

export function Advisory() {
  return (
    <section id="advisory" className="content-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Advisory &amp; Mentorship</h2>
          <p className="section-lead">
            General analytics, ML, and AI guidance for both individuals and teams.
          </p>
        </div>

        <div className="advisory-grid">
          {ADVISORY_OFFERINGS.map((item) => (
            <article
              key={item.title}
              className={`surface-card advisory-card advisory-card--${item.accent}`}
            >
              <div className="advisory-card-body">
                <span className={`focus-icon-badge focus-icon-badge--${item.accent}`}>
                  {renderOfferingIcon(item.accent)}
                </span>
                <h3 className="advisory-title">{item.title}</h3>
                <p className="card-body">{item.description}</p>
              </div>

              <div className="advisory-card-footer">
                <a
                  href={item.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`advisory-link advisory-link--${item.accent}`}
                >
                  <span>{item.ctaLabel}</span>
                  <ExternalArrowIcon />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Advisory;
