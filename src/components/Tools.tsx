import React from "react";
import { TOOL_GROUPS } from "../data/portfolio";

export function Tools() {
  return (
    <section id="tools" className="content-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Tools I use</h2>
        </div>

        <div className="tools-bento">
          {TOOL_GROUPS.map((group) => (
            <div
              key={group.category}
              className={`surface-card tool-group-card tool-group-card--${group.accent}`}
            >
              <div className="tool-group-header">
                <span
                  className={`tool-group-dot tool-group-dot--${group.accent}`}
                  aria-hidden="true"
                />
                <h3 className="tool-group-title">{group.category}</h3>
              </div>
              <ul className="tool-chip-list">
                {group.tools.map((tool) => (
                  <li key={tool} className="tool-chip">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Tools;
