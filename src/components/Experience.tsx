import React from "react";
import { EDUCATION, EXPERIENCE_TIMELINE } from "../data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="content-section section-tinted">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Experience &amp; Education</h2>
        </div>

        <div className="background-grid">
          <div>
            <h3 className="background-subheading">Experience</h3>
            <ol className="timeline-list" aria-label="Work experience">
              {EXPERIENCE_TIMELINE.map((entry) => (
                <li
                  key={`${entry.organization}-${entry.role}`}
                  className={`timeline-item ${
                    entry.current ? "timeline-item--current" : ""
                  }`}
                >
                  <div className="timeline-marker" aria-hidden="true" />
                  <div className="surface-card timeline-card">
                    <div className="timeline-row">
                      <div>
                        <div className="timeline-org-line">
                          <h4 className="timeline-org">{entry.organization}</h4>
                          <span className="timeline-location">{entry.location}</span>
                        </div>
                        <p className="timeline-role">{entry.role}</p>
                      </div>
                      <div className="timeline-meta">
                        <span className="timeline-period">{entry.period}</span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="background-subheading">Education</h3>
            <div className="education-stack">
              {EDUCATION.map((item) => (
                <article
                  key={item.institution}
                  className={`surface-card education-card education-card--${item.accent}`}
                >
                  <div className="education-card-top">
                    <span className={`education-period education-period--${item.accent}`}>
                      {item.period}
                    </span>
                    <span className="education-location">{item.location}</span>
                  </div>
                  <h4 className="education-degree">{item.degree}</h4>
                  <p className="education-institution">{item.institution}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
