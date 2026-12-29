export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export type ProjectCategory =
  | "All"
  | "AI-Integrated Apps"
  | "Software Engineering"
  | "Developer & Data Tools";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  language: string;
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  evidenceUrl?: string;
  evidenceLabel?: string;
  resourceUrl?: string;
  resourceLabel?: string;
  highlight?: string;
  year: string;
  metric: string;
  isCurrent?: boolean;
  statusLabel?: string;
  accentColor: string;
}

export interface JourneyMilestone {
  id: string;
  kind: "Building" | "Leadership" | "Hackathon" | "Education";
  title: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
  linkLabel?: string;
  linkUrl?: string;
}

export type CertificateCategory =
  | "All"
  | "Hackathons & Wins"
  | "AI & Tech Workshops"
  | "Academic & Campus";

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CertificateCategory, "All">;
  fileUrl: string;
}

export const CERTIFICATES_DRIVE_URL =
  "https://drive.google.com/drive/folders/1ysjHmprYjXL131E26W5n1zLgYWDnQD77?usp=drive_link";

export type SkillFamiliarity =
  | "Used in Projects"
  | "Basic Familiarity"
  | "Currently Learning";

export interface ToolkitSkill {
  id: string;
  name: string;
  familiarity: SkillFamiliarity;
  emphasis?: "primary" | "standard";
  note: string;
  projectIds?: string[];
}

export interface ToolkitCluster {
  id: string;
  title: string;
  subtitle: string;
  skills: ToolkitSkill[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Journey", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "workee",
    title: "Workee",
    subtitle: "Local-first Developer Intelligence CLI",
    description:
      "Released an early-stage Python CLI for inspecting codebases and turning findings into traceable development tasks. Four specialist agents work with a CTO coordinator, and the default workflow needs no API key.",
    category: "Developer & Data Tools",
    language: "Python",
    tags: ["Python", "AST Parsing", "Repository Mapping", "Validation Scripts"],
    repoUrl: "https://github.com/VedrajSingh21/workee",
    year: "2026",
    metric: "v0.1.0 Alpha",
    highlight: "Installed-wheel checks verified report-only commands, reviewed local Python changes with rollback, and four passing fixture tests. Remote audits do not execute target code; generated tests are scaffolds. This is an alpha release, not production certification.",
    evidenceUrl: "https://github.com/VedrajSingh21/workee/releases/tag/v0.1.0",
    evidenceLabel: "GitHub alpha release",
    resourceUrl: "https://github.com/VedrajSingh21/workee/blob/v0.1.0/docs/RELEASE_READINESS.md",
    resourceLabel: "Release readiness",
    isCurrent: true,
    statusLabel: "Alpha · Active",
    accentColor: "#C94D20",
  },
  {
    id: "root-shala",
    title: "RootShala",
    subtitle: "School Management Web App with AI Assistance",
    description:
      "Built to simplify repetitive school administration tasks—a React and TypeScript web app backed by Firebase, integrating the Google Gemini API and OCR to assist with conflict-free timetable drafting and extracting text from uploaded documents.",
    category: "AI-Integrated Apps",
    language: "TypeScript",
    tags: ["React 19", "TypeScript", "Firebase", "Google Gemini API", "OCR"],
    repoUrl: "https://github.com/VedrajSingh21/RootShala",
    liveUrl: "https://root-shala.vercel.app/",
    year: "2026",
    metric: "Live Web App",
    highlight: "Built role-specific dashboards and administrative workflows around Firebase, with constraint-based timetable drafting and Gemini-assisted document extraction. The repository includes a guide for its demo roles.",
    evidenceUrl: "https://github.com/VedrajSingh21/RootShala#readme",
    evidenceLabel: "Architecture & demo guide",
    accentColor: "#B95B35",
  },
  {
    id: "devdata-01",
    title: "DevData-01",
    subtitle: "Synthetic B2B SaaS Relational Dataset",
    description:
      "Solved the lack of clean, multi-table practice datasets—generated and published a realistic B2B SaaS dataset with 19,800 records across six interrelated SQL tables, modeling $224,892 in transactions with zero orphan foreign keys.",
    category: "Developer & Data Tools",
    language: "Python",
    tags: ["Python", "SQL", "Relational Modeling", "Kaggle"],
    repoUrl:
      "https://github.com/VedrajSingh21/devdata-01-synthetic-saas-dataset",
    year: "2026",
    metric: "19,800 Records",
    highlight: "Built a deterministic, seed-based generator for six related tables. The published audit reports 19,800 rows, zero duplicate primary keys, zero orphan foreign keys and zero cross-tenant ticket leakage.",
    evidenceUrl: "https://github.com/VedrajSingh21/devdata-01-synthetic-saas-dataset/blob/main/docs/DATA_QUALITY_REPORT.md",
    evidenceLabel: "Data quality audit",
    resourceUrl: "https://www.kaggle.com/datasets/vedrajsingh/devdata-01-synthetic-saas-dataset",
    resourceLabel: "Dataset on Kaggle",
    accentColor: "#71351F",
  },
  {
    id: "yojana-saathi",
    title: "Yojana Saathi",
    subtitle: "Civic Scheme Discovery & Guidance Companion",
    description:
      "Created to make government welfare schemes easier to navigate—a React web app with clear step-by-step discovery and eligibility guidance so citizens can quickly find relevant programs.",
    category: "Software Engineering",
    language: "JavaScript",
    tags: ["JavaScript", "React", "Civic Tech", "Vercel"],
    repoUrl: "https://github.com/VedrajSingh21/Yojana-Saathi",
    liveUrl: "https://yojana-saathi-neon.vercel.app",
    year: "2026",
    metric: "Civic-tech Prototype",
    highlight: "Implemented a hash-routed React prototype with scheme discovery, eligibility comparisons, family views and language-aware navigation. It is not an official government service.",
    evidenceUrl: "https://github.com/VedrajSingh21/Yojana-Saathi/blob/main/src/App.jsx",
    evidenceLabel: "Application workflow",
    accentColor: "#E99A37",
  },
  {
    id: "ems",
    title: "EMS",
    subtitle: "Role-Based Employee Management System",
    description:
      "Built for structured team coordination—a role-based web application using React, Vite, Tailwind CSS, and Supabase to handle employee records, task assignments, and status updates.",
    category: "Software Engineering",
    language: "JavaScript",
    tags: ["React", "Supabase", "Tailwind CSS", "RBAC"],
    repoUrl: "https://github.com/VedrajSingh21/Employee-management-system",
    liveUrl: "https://employee-management-system-theta-blue.vercel.app/",
    year: "2026",
    metric: "Admin & Employee Roles",
    highlight: "Designed an administrator-to-employee task lifecycle with status transitions, Supabase data persistence and a local demo fallback. The repository documents auth and database-policy hardening required before real employee data is used.",
    evidenceUrl: "https://github.com/VedrajSingh21/Employee-management-system#how-it-works",
    evidenceLabel: "Task workflow",
    accentColor: "#C94D20",
  },
  {
    id: "outfyt",
    title: "OUTFYT",
    subtitle: "Conversational Outfit Assistant via Gemini API",
    description:
      "Explored multimodal API integration by building a TypeScript styling web app that sends outfit queries and visual context to the Google Gemini API for conversational outfit feedback.",
    category: "AI-Integrated Apps",
    language: "TypeScript",
    tags: ["TypeScript", "Gemini API", "Multimodal", "Web UI"],
    repoUrl: "https://github.com/VedrajSingh21/OUTFYT",
    year: "2026",
    metric: "Multimodal Prototype",
    highlight: "Explored Gemini live-session integration through a dedicated client and Live Mirror UI, alongside the conversational styling experience.",
    evidenceUrl: "https://github.com/VedrajSingh21/OUTFYT/blob/main/src/app/pages/LiveMirror.tsx",
    evidenceLabel: "Live Mirror implementation",
    accentColor: "#E6B45D",
  },
  {
    id: "orbital-journeys",
    title: "Orbital Journeys",
    subtitle: "Interactive Space & Trajectory Web Experience",
    description:
      "A TypeScript interactive web project focused on visual storytelling, smooth motion choreography, and responsive frontend architecture.",
    category: "Software Engineering",
    language: "TypeScript",
    tags: ["TypeScript", "Interactive UI", "Motion", "Vercel"],
    repoUrl: "https://github.com/VedrajSingh21/orbital-journeys",
    liveUrl: "https://workspace-lac-three-76.vercel.app",
    year: "2026",
    metric: "Live Web App",
    accentColor: "#B95B35",
  },
  {
    id: "apple-clone",
    title: "Apple Clone",
    subtitle: "Responsive Product Showcase & UI Craft",
    description:
      "A frontend craft exercise recreating clean product hierarchy, smooth section transitions, and responsive layouts in JavaScript and CSS.",
    category: "Software Engineering",
    language: "JavaScript",
    tags: ["JavaScript", "UI Craft", "Responsive", "Vercel"],
    repoUrl: "https://github.com/VedrajSingh21/Apple-clone",
    liveUrl: "https://apple-clone-five-omega.vercel.app",
    year: "2026",
    metric: "Frontend Craft Study",
    highlight: "Separated the product grid, hero, navigation and Apple TV slider into reusable React components for a focused interaction and composition exercise.",
    evidenceUrl: "https://github.com/VedrajSingh21/Apple-clone/blob/main/src/App.jsx",
    evidenceLabel: "Component structure",
    accentColor: "#71351F",
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "ai-event-lead",
    kind: "Leadership",
    title: "Founder & Event Lead — Build The AI For YOU",
    organization: "Independent Event Initiative (Not a Registered Company)",
    period: "September 2026 – November 2026",
    summary:
      "Founded and led an independent student-run AI hackathon and expert seminar, bringing together participants, mentors, and industry partners to encourage practical AI learning.",
    highlights: [
      "Created an open platform for students to identify everyday problems and prototype AI-assisted applications.",
      "Coordinated the event with 260 registered builders (as reported on Craftora), alongside guest speakers, mentors and community partners. Recognized seven winning teams.",
    ],
    linkLabel: "Craftora – Registration & Submissions",
    linkUrl: "https://craftora.tech/hackathons/build-the-ai-for-you-2026/",
  },
  {
    id: "hackathons-2026",
    kind: "Hackathon",
    title: "Hackathon Wins & Rapid Prototyping",
    organization: "Jaipur · Campus & National Hackathons",
    period: "Apr 2026 — Jul 2026",
    summary:
      "Put classroom fundamentals into practice under tight deadlines—shipping working frontend interfaces and API-backed prototypes across multiple hackathons.",
    highlights: [
      "1st Prize — HackMatrix Hackathon at CompuCom Institute of Technology and Management (Apr 2026).",
      "2nd Prize — The Next Big UI Hackathon by TechVerse Solutions (2026).",
      "Completed Build in AI for India (7-Day Hackathon, Jul 2026).",
    ],
  },
  {
    id: "project-milestones-2026",
    kind: "Building",
    title: "Independent Software & AI-Integrated Builds",
    organization: "Self-Directed Learning & Structured AI Roadmap",
    period: "2026",
    summary:
      "Transitioned from small UI experiments to full database-backed web apps, synthetic relational datasets, and a structured learning roadmap toward Applied AI Engineering.",
    highlights: [
      "Shipped React + TypeScript web apps backed by Firebase and Supabase (RootShala, EMS, Yojana Saathi).",
      "Published DevData-01 (19,800 relational records) and released Workee v0.1.0 alpha while deepening Python fundamentals.",
    ],
  },
  {
    id: "bca-degree",
    kind: "Education",
    title: "Bachelor of Computer Applications (BCA)",
    organization: "CompuCom Institute of Technology and Management · Sitapura, Jaipur",
    period: "Jun 2025 — Present",
    summary:
      "Building a solid computer science foundation in C programming, data structures, relational databases, and software development while actively shipping personal projects.",
    highlights: [
      "Studying core BCA subjects including C, Data Structures & Algorithms, DBMS, and web technologies.",
      "Active participant in campus tech events, hackathons, and Literary Club activities.",
    ],
  },
  {
    id: "schooling",
    kind: "Education",
    title: "Senior Secondary (XII) & Secondary (X) Foundations",
    organization: "Ajmer (2024–2025) · Kuchaman City, Rajasthan (2022–2023)",
    period: "Jul 2022 — 2025",
    summary:
      "Completed schooling across Kuchaman City and Ajmer, sparking an early curiosity for technology, problem-solving, and software.",
    highlights: [
      "Senior Secondary Education (Class XII), Ajmer · Jul 2024 – 2025.",
      "Secondary Education (Class X), Kuchaman City · Jul 2022 – 2023.",
    ],
  },
];

const CERT_DIR = "/Certificates-20261218T051737Z-1-001/Certificates";

export const CERTIFICATES: CertificateItem[] = [
  {
    title: "HackMatrix Hackathon — 1st Prize",
    issuer: "CompuCom Institute, Jaipur",
    date: "Apr 2026",
    category: "Hackathons & Wins",
    fileUrl: `${CERT_DIR}/Participation%20in%20hackmatrix%20hackathon.png`,
  },
  {
    title: "The Next Big UI Hackathon — 2nd Prize",
    issuer: "TechVerse Solutions",
    date: "2026",
    category: "Hackathons & Wins",
    fileUrl: `${CERT_DIR}/The%20Next%20Big%20UI.png`,
  },
  {
    title: "Build in AI for India (7-Day Hackathon)",
    issuer: "Build in AI for India",
    date: "Jul 2026",
    category: "Hackathons & Wins",
    fileUrl: `${CERT_DIR}/BuildInAIForIndia_Certificate_Vedraj_Singh.png`,
  },
  {
    title: "Gemini Cup 1.0",
    issuer: "Google Gemini",
    date: "2026",
    category: "Hackathons & Wins",
    fileUrl: `${CERT_DIR}/Gemini%20cup%201.0.png`,
  },
  {
    title: "Gemini Cup 2.0",
    issuer: "Google Gemini",
    date: "2026",
    category: "Hackathons & Wins",
    fileUrl: `${CERT_DIR}/Gemini%20Cup%202.0.png`,
  },
  {
    title: "TradeHacks Hackathon",
    issuer: "TradeHacks",
    date: "2026",
    category: "Hackathons & Wins",
    fileUrl: `${CERT_DIR}/Tradehacks.jpg`,
  },
  {
    title: "Generative AI for Developers",
    issuer: "Physics Wallah (PW)",
    date: "Jun 2026",
    category: "AI & Tech Workshops",
    fileUrl: `${CERT_DIR}/PW%20Generative%20ai%20for%20developers.png`,
  },
  {
    title: "AI for Educators",
    issuer: "Claude / Anthropic",
    date: "2026",
    category: "AI & Tech Workshops",
    fileUrl: `${CERT_DIR}/claude%20certificate%20of%20ai%20for%20educators.png`,
  },
  {
    title: "Designing Scalable RAG Pipelines",
    issuer: "Scaler",
    date: "Jun 2026",
    category: "AI & Tech Workshops",
    fileUrl: `${CERT_DIR}/RAG%20certificate.png`,
  },
  {
    title: "Generative AI Basics",
    issuer: "AI Foundations",
    date: "2026",
    category: "AI & Tech Workshops",
    fileUrl: `${CERT_DIR}/Gen%20AI%20Basics.png`,
  },
  {
    title: "FutureReady Participation",
    issuer: "FutureReady",
    date: "2026",
    category: "AI & Tech Workshops",
    fileUrl: `${CERT_DIR}/futureready%20participation.png`,
  },
  {
    title: "On-the-Job Training (1st Year)",
    issuer: "CompuCom Institute",
    date: "2025",
    category: "Academic & Campus",
    fileUrl: `${CERT_DIR}/on%20job%20training%201st%20year.jpg`,
  },
  {
    title: "On-the-Job Training (2nd Year)",
    issuer: "CompuCom Institute",
    date: "2026",
    category: "Academic & Campus",
    fileUrl: `${CERT_DIR}/on%20job%20training%202nd%20year.jpg`,
  },
  {
    title: "QuizVerse Competition",
    issuer: "QuizVerse",
    date: "2026",
    category: "Academic & Campus",
    fileUrl: `${CERT_DIR}/Quiz%20verse.jpg`,
  },
  {
    title: "Literary Club Certificate",
    issuer: "CompuCom Institute",
    date: "2026",
    category: "Academic & Campus",
    fileUrl: `${CERT_DIR}/Litrary%20club%20certificate.png`,
  },
  {
    title: "Extempore Competition",
    issuer: "CompuCom Institute",
    date: "2026",
    category: "Academic & Campus",
    fileUrl: `${CERT_DIR}/participation%20of%20extempre%20compedition.png`,
  },
  {
    title: "Participation Certificate",
    issuer: "Campus Tech Event",
    date: "2026",
    category: "Academic & Campus",
    fileUrl: `${CERT_DIR}/Participation%20certificate.jpg`,
  },
];

export const TOOLKIT_CLUSTERS: ToolkitCluster[] = [
  {
    id: "used-in-projects",
    title: "Technologies I've Used in Projects",
    subtitle: "Tools and technologies I have directly applied in personal and hackathon builds",
    skills: [
      {
        id: "react",
        name: "React",
        familiarity: "Used in Projects",
        emphasis: "primary",
        note: "Built component-based interfaces, dashboards, and interactive user flows across personal web applications.",
        projectIds: ["root-shala", "ems", "yojana-saathi"],
      },
      {
        id: "javascript",
        name: "JavaScript",
        familiarity: "Used in Projects",
        note: "Core language used for interactive frontend logic, state handling, and web apps.",
        projectIds: ["yojana-saathi", "ems", "apple-clone"],
      },
      {
        id: "typescript",
        name: "TypeScript",
        familiarity: "Used in Projects",
        emphasis: "primary",
        note: "Used for typed React components and cleaner data structures in web applications.",
        projectIds: ["root-shala", "outfyt", "orbital-journeys"],
      },
      {
        id: "html-css",
        name: "HTML5 & CSS3",
        familiarity: "Used in Projects",
        note: "Semantic page structure, responsive layouts, and custom visual styling.",
        projectIds: ["apple-clone"],
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        familiarity: "Used in Projects",
        emphasis: "primary",
        note: "Styled responsive layouts and consistent UI components across projects.",
        projectIds: ["root-shala", "ems"],
      },
      {
        id: "vite",
        name: "Vite",
        familiarity: "Used in Projects",
        note: "Used for local development and production builds in React and TypeScript projects.",
        projectIds: ["root-shala", "ems"],
      },
      {
        id: "supabase-firebase",
        name: "Supabase & Firebase",
        familiarity: "Used in Projects",
        emphasis: "primary",
        note: "Used for authentication, role-based access, and realtime/relational data storage in web apps.",
        projectIds: ["ems", "root-shala"],
      },
      {
        id: "sql-rdb",
        name: "SQL & Relational Databases",
        familiarity: "Used in Projects",
        emphasis: "primary",
        note: "Structured multi-table relational data with foreign-key integrity in DevData-01 and app backends.",
        projectIds: ["devdata-01", "ems"],
      },
      {
        id: "gemini-api",
        name: "Google Gemini API",
        familiarity: "Used in Projects",
        emphasis: "primary",
        note: "Integrated hosted Gemini API calls for timetable drafting, document assistance, and conversational styling.",
        projectIds: ["root-shala", "outfyt"],
      },
      {
        id: "ocr",
        name: "OCR Integration",
        familiarity: "Used in Projects",
        note: "Integrated OCR text extraction into RootShala to parse uploaded document content.",
        projectIds: ["root-shala"],
      },
      {
        id: "ast-analysis",
        name: "AST & Repository Analysis",
        familiarity: "Used in Projects",
        note: "Experimenting with Python's ast module in Workee to inspect repository structure and map files.",
        projectIds: ["workee"],
      },
      {
        id: "automated-testing",
        name: "Automated Testing",
        familiarity: "Used in Projects",
        note: "Writing basic validation checks and automated test scripts for project workflows in Workee.",
        projectIds: ["workee"],
      },
      {
        id: "git-github",
        name: "Git & GitHub",
        familiarity: "Used in Projects",
        note: "Version control, repository organization, and publishing open-source projects.",
        projectIds: ["workee", "root-shala", "devdata-01"],
      },
    ],
  },
  {
    id: "basic-foundations",
    title: "Basic Familiarity & Foundations",
    subtitle: "Foundational concepts and tools I am actively strengthening through coursework and projects",
    skills: [
      {
        id: "python-basic",
        name: "Python (Basic)",
        familiarity: "Basic Familiarity",
        emphasis: "primary",
        note: "Using foundational Python syntax and standard library tools while building Workee and DevData-01.",
        projectIds: ["workee", "devdata-01"],
      },
      {
        id: "c-lang",
        name: "C",
        familiarity: "Basic Familiarity",
        note: "Practicing procedural programming, pointers, and memory basics in BCA coursework.",
      },
      {
        id: "dsa",
        name: "Data Structures & Algorithms",
        familiarity: "Basic Familiarity",
        note: "Developing core problem-solving skills with arrays, strings, stacks, queues, and basic algorithms.",
      },
      {
        id: "sql-fundamentals",
        name: "SQL Fundamentals",
        familiarity: "Basic Familiarity",
        note: "Writing SELECT queries, joins, aggregations, and schema constraints.",
        projectIds: ["devdata-01"],
      },
      {
        id: "prompt-eng",
        name: "Prompt Engineering",
        familiarity: "Basic Familiarity",
        note: "Structuring clear instructions and output formats when calling hosted LLM APIs.",
        projectIds: ["root-shala", "outfyt"],
      },
      {
        id: "llm-integration",
        name: "LLM API Integration",
        familiarity: "Basic Familiarity",
        note: "Connecting hosted language model APIs into frontend and backend application flows.",
        projectIds: ["root-shala", "outfyt"],
      },
      {
        id: "data-modeling",
        name: "Data Modeling",
        familiarity: "Basic Familiarity",
        note: "Designing normalized tables and entity relationships for synthetic and app datasets.",
        projectIds: ["devdata-01"],
      },
      {
        id: "data-analytics",
        name: "Data Analytics",
        familiarity: "Basic Familiarity",
        note: "Exploring summary metrics, distributions, and tabular dataset validation.",
        projectIds: ["devdata-01"],
      },
    ],
  },
  {
    id: "currently-learning",
    title: "Currently Learning & Exploring",
    subtitle: "Topics on my recently started structured roadmap — actively studying, not yet mastered",
    skills: [
      {
        id: "learning-python-dev",
        name: "Python Development",
        familiarity: "Currently Learning",
        emphasis: "primary",
        note: "Building cleaner, modular Python codebases, CLI tooling, and project structure.",
        projectIds: ["workee"],
      },
      {
        id: "learning-ml",
        name: "Machine Learning Fundamentals",
        familiarity: "Currently Learning",
        note: "Recently started studying core ML concepts, terminology, and foundational workflows.",
      },
      {
        id: "learning-llm-eng",
        name: "LLM Engineering",
        familiarity: "Currently Learning",
        note: "Exploring how reliable LLM-powered applications are structured beyond basic API calls.",
      },
      {
        id: "learning-rag",
        name: "RAG Fundamentals",
        familiarity: "Currently Learning",
        note: "Introductory familiarity from a Scaler workshop; currently learning retrieval concepts (not production experience).",
      },
      {
        id: "learning-agents",
        name: "AI Agents",
        familiarity: "Currently Learning",
        note: "Studying tool-use patterns and multi-step workflows conceptually as part of my roadmap.",
      },
      {
        id: "learning-eval",
        name: "AI Evaluation",
        familiarity: "Currently Learning",
        note: "Learning how outputs from AI-assisted tools are checked for accuracy and consistency.",
      },
      {
        id: "learning-backend",
        name: "Backend & Production Engineering",
        familiarity: "Currently Learning",
        note: "Studying API design, server architecture, error handling, and deployment reliability.",
      },
    ],
  },
];
