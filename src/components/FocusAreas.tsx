import React from "react";
import { CORE_STRENGTHS, FOCUS_AREAS, FocusArea } from "../data/portfolio";
import { LayersIcon, RadarIcon, ShieldCheckIcon } from "./Icons";

function renderFocusIcon(accent: FocusArea["accent"]) {
  switch (accent) {
    case "indigo":
      return <RadarIcon />;
    case "teal":
      return <ShieldCheckIcon />;
    case "amber":
      return <LayersIcon />;
  }
}

export function FocusAreas() {
  return (
    <section id="focus" className="content-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">What I work on</h2>
          <p className="section-lead">
            Designing, evaluating, and securing detection and decisioning systems
            for teams operating under adversarial pressure and strict false-positive
            constraints.
          </p>
        </div>

        <div className="focus-grid">
          {FOCUS_AREAS.map((area) => (
            <article
              key={area.title}
              className={`surface-card focus-card focus-card--${area.accent}`}
            >
              <div className="focus-card-top">
                <span className={`focus-icon-badge focus-icon-badge--${area.accent}`}>
                  {renderFocusIcon(area.accent)}
                </span>
                <span className="focus-number">{area.number}</span>
              </div>
              <h3 className="card-title">{area.title}</h3>
              <p className="card-body">{area.description}</p>
            </article>
          ))}
        </div>

        <div className="strengths-band" aria-label="Core technical strengths">
          <div className="strengths-heading">
            <span className="strengths-label">Core strengths</span>
          </div>
          <ul className="strengths-list">
            {CORE_STRENGTHS.map((strength) => (
              <li key={strength} className="strength-pill">
                {strength}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default FocusAreas;
