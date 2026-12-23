import React from "react";
import { render, screen, within } from "@testing-library/react";
import App from "./App";

describe("Portfolio page", () => {
  test("renders hero identity, headline, links, and portrait", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Kangwa Ng'omalala/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Machine Learning Engineer · Secure AI Systems · Fraud & Abuse Detection"
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "I build machine-learning systems for high-risk workflows: detection, investigation and decisioning where false positives, adversarial behaviour and human oversight matter. Background in Trust & Safety at Google and Meta."
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: /Kangwa Ng'omalala/i })
    ).toBeInTheDocument();

    const heroLinks = screen.getByLabelText("Profile links");
    expect(within(heroLinks).getByRole("link", { name: /LinkedIn/i })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/kangwa-j-f-ng-omalala/"
    );
    expect(within(heroLinks).getByRole("link", { name: /GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/kangwaa"
    );
    expect(within(heroLinks).getByRole("link", { name: /Medium/i })).toHaveAttribute(
      "href",
      "https://medium.com/@kangwangomalala"
    );
  });

  test("renders only the three selected work items in exact order", () => {
    render(<App />);
    const workSection = document.getElementById("work");
    expect(workSection).not.toBeNull();

    const titles = within(workSection as HTMLElement)
      .getAllByRole("heading", { level: 3 })
      .map((el) => el.textContent);

    expect(titles).toEqual([
      "Secure Fraud Investigation Workbench",
      "LexiMap: Interactive Vocabulary Graph Builder",
      "K-Means Clustering: A Hands-On Image Compression Example",
    ]);

    expect(
      screen.getByText("Curiosity Project · Work in progress")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Full demo available on request")
    ).toBeInTheDocument();

    const spotlightCard = (workSection as HTMLElement).querySelector(".work-spotlight");
    expect(spotlightCard).not.toBeNull();
    expect(within(spotlightCard as HTMLElement).queryAllByRole("link")).toHaveLength(0);
    const videoEl = (spotlightCard as HTMLElement).querySelector("video");
    expect(videoEl).not.toBeNull();
    const sourceEl = (spotlightCard as HTMLElement).querySelector("video source");
    expect(sourceEl).toHaveAttribute("src", "/fraud_detection_demo.mp4");
    const spotlightText = (spotlightCard as HTMLElement).textContent || "";
    [
      "System Design & Safeguards",
      "Current evaluation & red-team results",
      "0.497",
      "87%",
      "3/9",
      "9/9",
      "IEEE-CIS",
      "Kaggle",
      "client_proxy",
      "lookup_device",
      "Streamlit",
      "Live app pending",
    ].forEach((removedClaim) => {
      expect(spotlightText).not.toMatch(new RegExp(removedClaim, "i"));
    });
    expect(screen.getByRole("link", { name: /Live app/i })).toHaveAttribute(
      "href",
      "https://vocab-builder-prototype.netlify.app/"
    );
    expect(screen.getByRole("link", { name: /Video walkthrough/i })).toHaveAttribute(
      "href",
      "https://www.youtube.com/watch?v=ec8qKat_ucc"
    );
    expect(screen.getByRole("link", { name: /Read on Medium/i })).toHaveAttribute(
      "href",
      "https://medium.com/@kangwangomalala/k-means-clustering-a-hands-on-image-compression-example-6cc99af9c8a7"
    );
  });

  test("excludes removed projects, unverified tools, and template credits", () => {
    render(<App />);
    const bodyText = document.body.textContent || "";

    const forbiddenTerms = [
      "Capital Market",
      "PageRank",
      "Newsvendor",
      "Network Intrusion",
      "Spotify",
      "TensorFlow",
      "Tableau",
      "PostgreSQL",
      "Excel",
      "Streamlit",
      "spaCy",
      "BERT",
      "FastText",
      "Word2Vec",
      "GloVe",
      "Yuji Sato",
      "Email me for access",
      "\\$100M",
      "96% reduction",
      "75% in detecting",
    ];

    forbiddenTerms.forEach((term) => {
      expect(bodyText).not.toMatch(new RegExp(term, "i"));
    });
    expect(bodyText).not.toContain("\u2014");

    const toolsSection = document.getElementById("tools");
    expect(toolsSection).not.toBeNull();
    const toolsHeadings = within(toolsSection as HTMLElement)
      .getAllByRole("heading", { level: 3 })
      .map((el) => el.textContent);
    expect(toolsHeadings).toEqual([
      "Data & Analytics",
      "ML & AI",
      "Engineering & Deployment",
    ]);
    const toolsText = (toolsSection as HTMLElement).textContent || "";
    expect(toolsText).not.toMatch(/word embeddings/i);
    expect(toolsText).not.toMatch(/dashboards & metrics/i);
  });

  test("renders experience timeline and clean footer", () => {
    render(<App />);

    expect(screen.getByText("Engineering Analyst, AdSpam Trust & Safety")).toBeInTheDocument();
    expect(screen.getByText("Data Analytics Specialist, Global Risk Operations")).toBeInTheDocument();
    expect(screen.getByText("Data & Analytics Associate")).toBeInTheDocument();
    expect(screen.getByText("MSc Computational Data Analytics")).toBeInTheDocument();
    expect(
      screen.getByText("BEng Aeronautical Engineering (Aircraft Design)")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Nanjing University of Aeronautics and Astronautics (NUAA)")
    ).toBeInTheDocument();
    expect(screen.getByText("Analytics, ML & AI Advisory")).toBeInTheDocument();
    expect(screen.getByText("Mentorship")).toBeInTheDocument();

    const footerLinks = screen.getByLabelText("Footer links");
    expect(within(footerLinks).getByRole("link", { name: /LinkedIn/i })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/kangwa-j-f-ng-omalala/"
    );
    expect(within(footerLinks).getByRole("link", { name: /GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/kangwaa"
    );
  });
});
