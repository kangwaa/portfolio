import React from "react";
import { PROFILE, SocialLink } from "../data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./Icons";

function renderFooterIcon(label: SocialLink["label"]) {
  if (label === "LinkedIn") {
    return <LinkedInIcon />;
  }
  return <GitHubIcon />;
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-links" aria-label="Footer links">
          {PROFILE.footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              {renderFooterIcon(link.label)}
              <span>{link.label}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
