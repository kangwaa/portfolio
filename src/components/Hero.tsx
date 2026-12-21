import React from "react";
import { PROFILE, SocialLink } from "../data/portfolio";
import { GitHubIcon, LinkedInIcon, MediumIcon } from "./Icons";
import kangwaPortrait from "../assets/images/kangwa.jpeg";

function renderSocialIcon(label: SocialLink["label"]) {
  switch (label) {
    case "LinkedIn":
      return <LinkedInIcon />;
    case "GitHub":
      return <GitHubIcon />;
    case "Medium":
      return <MediumIcon />;
  }
}

export function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="kicker-dot" aria-hidden="true" />
            <span>
              {PROFILE.location} · Trust &amp; Safety · Fraud &amp; Abuse ·
              Secure AI
            </span>
          </p>

          <h1 className="hero-name">{PROFILE.name}</h1>
          <p className="hero-headline">{PROFILE.headline}</p>
          <p className="hero-lede">{PROFILE.lede}</p>

          <div className="hero-actions">
            <a href="#work" className="hero-primary-btn">
              Selected work
            </a>

            <div className="hero-links" aria-label="Profile links">
              {PROFILE.socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-link"
                >
                  {renderSocialIcon(link.label)}
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-photo-frame">
          <div className="hero-photo-backdrop" aria-hidden="true" />
          <img
            src={kangwaPortrait}
            alt="Kangwa Ng'omalala"
            className="hero-photo"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
