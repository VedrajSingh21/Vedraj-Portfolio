export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  repoUrl: string;
  year: string;
  highlight?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "ContextGraph RAG",
    subtitle: "Hybrid Retrieval & Citation Engine",
    description:
      "An applied AI retrieval pipeline combining dense vector embeddings with lightweight knowledge-graph traversal for verifiable, source-grounded answers.",
    tags: ["Python", "PyTorch", "FastAPI", "Vector Search"],
    repoUrl: "https://github.com/VedrajSingh21",
    year: "2026",
    highlight: "Applied AI",
  },
  {
    title: "TraceBench",
    subtitle: "LLM Agent Evaluation Harness",
    description:
      "Deterministic regression suite and latency profiler for multi-step tool-calling agents, tracking prompt drift and structured output fidelity.",
    tags: ["TypeScript", "React", "Evals", "Observability"],
    repoUrl: "https://github.com/VedrajSingh21",
    year: "2026",
    highlight: "Tooling",
  },
  {
    title: "SketchToSchema",
    subtitle: "Multimodal Diagram-to-SQL Compiler",
    description:
      "Translates hand-drawn entity-relationship sketches into validated PostgreSQL migrations and typed TypeScript models.",
    tags: ["Vision Models", "TypeScript", "PostgreSQL"],
    repoUrl: "https://github.com/VedrajSingh21",
    year: "2025",
    highlight: "Experiment",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Applied AI Engineer (Research & Systems)",
    organization: "Independent Lab & Open Source",
    period: "2025 — Present",
    summary:
      "Designing agentic workflows, evaluation harnesses, and retrieval architectures that bridge experimental ML research with reliable production software.",
    highlights: [
      "Built end-to-end RAG & tool-use pipelines with strict latency and accuracy budgets.",
      "Authored open-source evaluation utilities for structured LLM outputs.",
    ],
  },
  {
    role: "Software Developer",
    organization: "Full-Stack & Product Engineering",
    period: "2024 — 2025",
    summary:
      "Shipped interactive web applications, APIs, and developer tools with a focus on clean architecture, type safety, and thoughtful user experience.",
    highlights: [
      "Architected React + TypeScript frontends backed by Python and Node.js services.",
      "Improved query throughput and frontend rendering performance across core workflows.",
    ],
  },
];
