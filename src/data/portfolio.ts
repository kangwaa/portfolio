export interface SocialLink {
  label: "LinkedIn" | "GitHub" | "Medium";
  href: string;
}

export interface FocusArea {
  number: string;
  accent: "indigo" | "teal" | "amber";
  title: string;
  description: string;
}

export interface ToolGroup {
  category: string;
  accent: "indigo" | "teal" | "amber";
  tools: string[];
}

export interface SafeguardItem {
  label: string;
  detail: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "app" | "video" | "article";
}

export interface SelectedWorkItem {
  title: string;
  context: string;
  subtitle?: string;
  accent: "indigo" | "teal" | "amber";
  featured?: boolean;
  description: string;
  safeguardsTitle?: string;
  safeguards?: SafeguardItem[];
  tools?: string[];
  links?: ProjectLink[];
}

export interface ExperienceItem {
  organization: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  accent: "indigo" | "amber";
}

export interface AdvisoryOffering {
  title: string;
  accent: "indigo" | "teal";
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export const PROFILE = {
  name: "Kangwa Ng'omalala",
  location: "Dublin, Ireland",
  headline: "Machine Learning Engineer · Secure AI Systems · Fraud & Abuse Detection",
  lede:
    "I build machine-learning systems for high-risk workflows: detection, investigation and decisioning where false positives, adversarial behaviour and human oversight matter. Background in Trust & Safety at Google and Meta.",
  socialLinks: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/kangwa-j-f-ng-omalala/",
    },
    {
      label: "GitHub",
      href: "https://github.com/kangwaa",
    },
    {
      label: "Medium",
      href: "https://medium.com/@kangwangomalala",
    },
  ] as SocialLink[],
  footerLinks: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/kangwa-j-f-ng-omalala/",
    },
    {
      label: "GitHub",
      href: "https://github.com/kangwaa",
    },
  ] as SocialLink[],
};

export const FOCUS_AREAS: FocusArea[] = [
  {
    number: "01",
    accent: "indigo",
    title: "Fraud & Abuse Detection",
    description:
      "Supervised and unsupervised learning, anomaly detection, graph and network analysis, risk scoring, and false-positive reduction for phishing, spam, invalid traffic, and platform abuse.",
  },
  {
    number: "02",
    accent: "teal",
    title: "Secure AI Systems",
    description:
      "LLM applications and agents with read-only tools, guardrails, prompt-injection defence, evaluation, red-teaming, and human-in-the-loop approval.",
  },
  {
    number: "03",
    accent: "amber",
    title: "ML Engineering",
    description:
      "Model training and evaluation, APIs and model serving, data pipelines, testing, Docker, and CI.",
  },
];

export const CORE_STRENGTHS: string[] = [
  "Data Analytics",
  "Network & Graph Analytics",
  "NLP",
  "Model Evaluation",
  "AI Security & Red-Teaming",
];

export const TOOL_GROUPS: ToolGroup[] = [
  {
    category: "Data & Analytics",
    accent: "amber",
    tools: ["SQL", "Presto SQL", "pandas", "NumPy", "Power BI", "Alteryx"],
  },
  {
    category: "ML & AI",
    accent: "indigo",
    tools: [
      "Python",
      "scikit-learn",
      "PyTorch",
      "NetworkX",
      "NLTK",
      "Hugging Face Models",
    ],
  },
  {
    category: "Engineering & Deployment",
    accent: "teal",
    tools: [
      "FastAPI",
      "Pydantic",
      "SQLite",
      "Docker",
      "Git/GitHub",
      "CI/CD",
      "React",
      "D3",
    ],
  },
];

export const SELECTED_WORK: SelectedWorkItem[] = [
  {
    title: "Secure Fraud Investigation Workbench",
    context: "Personal learning project",
    subtitle:
      "Personal learning project · Work in progress · Zambia-calibrated synthetic data · Private codebase · Demo available on request",
    accent: "indigo",
    featured: true,
    description:
      "A personal learning system for mobile-money fraud detection and investigation, built on Zambia-calibrated synthetic data. ML detectors flag risky transfers, a case network shows linked wallets, agents, tills and devices, and a read-only investigation agent gathers evidence and recommends allow, review or block for human sign-off.",
    safeguardsTitle: "System Design & Safeguards",
    safeguards: [
      {
        label: "Chronological ML prioritization",
        detail:
          "calibrated tabular and entity-graph detectors trained on step-ordered data without target or future leakage.",
      },
      {
        label: "Strictly prior case network",
        detail:
          "interactive wallet, agent, till, and device exploration scoped to transactions strictly before the focal step.",
      },
      {
        label: "Read-only agent guardrails",
        detail:
          "five case-bound tools, untrusted-data delimiters around notes and policies, deterministic offline demo isolation vs. private local LLM mode, and advisory human sign-off with zero automated execution.",
      },
      {
        label: "Currently in progress",
        detail:
          "API access control, rate limiting, and lightweight packaging for an interview-only hosted demo.",
      },
    ],
  },
  {
    title: "LexiMap: Interactive Vocabulary Graph Builder",
    context: "Georgia Tech CSE-6242 · Standalone hosted edition",
    accent: "teal",
    description:
      "Georgia Tech CSE-6242 team project. I built the ingestion and ML pipeline: multilingual corpora, word embeddings, cosine-similarity semantic links, and bigram collocation scoring across English, French, Spanish, and Portuguese. I built and maintain this standalone hosted edition.",
    tools: ["Python", "NLTK", "Hugging Face Models", "D3"],
    links: [
      {
        label: "Live app",
        href: "https://vocab-builder-prototype.netlify.app/",
        kind: "app",
      },
      {
        label: "Video walkthrough",
        href: "https://www.youtube.com/watch?v=ec8qKat_ucc",
        kind: "video",
      },
    ],
  },
  {
    title: "K-Means Clustering: A Hands-On Image Compression Example",
    context: "Technical writing · Medium",
    accent: "amber",
    description:
      "A hands-on Medium article exploring K-Means clustering through a practical image compression example.",
    links: [
      {
        label: "Read on Medium",
        href: "https://medium.com/@kangwangomalala/k-means-clustering-a-hands-on-image-compression-example-6cc99af9c8a7",
        kind: "article",
      },
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    organization: "Google",
    role: "Engineering Analyst, AdSpam Trust & Safety",
    location: "Dublin, Ireland",
    period: "2025–present",
    current: true,
  },
  {
    organization: "Meta",
    role: "Data Analytics Specialist, Global Risk Operations",
    location: "Dublin, Ireland",
    period: "2021–2025",
  },
  {
    organization: "PwC Zambia",
    role: "Data & Analytics Associate",
    location: "Lusaka, Zambia",
    period: "2020–2021",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Georgia Institute of Technology",
    degree: "MSc Computational Data Analytics",
    location: "Atlanta, USA",
    period: "2023–2026",
    accent: "indigo",
  },
  {
    institution: "Nanjing University of Aeronautics and Astronautics (NUAA)",
    degree: "BEng Aeronautical Engineering (Aircraft Design)",
    location: "Nanjing, China",
    period: "2015–2019",
    accent: "amber",
  },
];

export const ADVISORY_OFFERINGS: AdvisoryOffering[] = [
  {
    title: "Analytics, ML & AI Advisory",
    accent: "indigo",
    description:
      "Supporting individuals and teams with general analytics, machine learning, and AI work: problem framing, data and ML pipelines, model training and evaluation, and building practical LLM workflows.",
    ctaLabel: "Discuss an advisory project",
    ctaHref: "https://www.linkedin.com/in/kangwa-j-f-ng-omalala/",
  },
  {
    title: "Mentorship",
    accent: "teal",
    description:
      "Practical 1:1 guidance for students, analysts, and engineers growing in analytics, machine learning, and AI systems, covering project scoping and career direction.",
    ctaLabel: "Reach out for mentorship",
    ctaHref: "https://www.linkedin.com/in/kangwa-j-f-ng-omalala/",
  },
];
