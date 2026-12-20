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
  year: string;
  metric: string;
  isCurrent?: boolean;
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
  | "Practical Familiarity"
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
    subtitle: "Repository Structure & Task Specification Tool (In Progress)",
    description:
      "Currently building a Python tool to help developers understand unfamiliar codebases faster—experimenting with Python AST parsing to map repository files, outline structured task specs, and run basic validation scripts. Still in active development.",
    category: "Developer & Data Tools",
    language: "Python",
    tags: ["Python", "AST Parsing", "Repository Mapping", "Validation Scripts"],
    repoUrl: "https://github.com/VedrajSingh21/workee",
    year: "2026",
    metric: "In Progress (Incomplete)",
    isCurrent: true,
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
    accentColor: "#B95B35",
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
    metric: "Live Web App",
    accentColor: "#E99A37",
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
    accentColor: "#71351F",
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
    metric: "Live on Vercel",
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
    metric: "Gemini API App",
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
    metric: "Live Web App",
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
      "Coordinated student participants, guest speakers, mentors, and community partners across the event.",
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
      "Published DevData-01 (19,800 relational records) and began building Workee to deepen Python fundamentals.",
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
    title: "Scalable AI Systems Workshop",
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
    id: "frontend",
    title: "Frontend & UI",
    subtitle: "Interactive interfaces & responsive web engineering",
    skills: [
      {
        id: "react",
        name: "React",
        familiarity: "Used in Projects",
        emphasis: "primary",
        note: "Built component-driven interfaces, role-based dashboards, and interactive workflows across multiple web applications.",
        projectIds: ["root-shala", "ems", "yojana-saathi"],
      },
      {
        id: "typescript",
        name: "TypeScript",
        familiarity: "Used in Projects",
        emphasis: "primary",
        note: "Used for type-safe React applications, structured data models, and maintainable frontend state.",
        projectIds: ["root-shala", "outfyt", "orbital-journeys"],
      },
      {
        id: "javascript",
        name: "JavaScript",
        familiarity: "Used in Projects",
        note: "Core language for interactive web apps, DOM logic, and client-side state.",
        projectIds: ["yojana-saathi", "ems", "apple-clone"],
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        familiarity: "Used in Projects",
        emphasis: "primary",
        note: "Styled responsive layouts, custom warm color systems, and tactile editorial components.",
        projectIds: ["root-shala", "ems"],
      },
      {
        id: "vite",
        name: "Vite",
        familiarity: "Used in Projects",
        note: "Fast local development and production bundling for React + TypeScript projects.",
        projectIds: ["root-shala", "ems"],
      },
      {
        id: "html-css",
        name: "HTML5 & CSS3",
        familiarity: "Practical Familiarity",
        note: "Semantic markup, responsive layouts, SVG layering, and accessible document structure.",
        projectIds: ["apple-clone"],
      },
    ],
  },
  {
    id: "backend-db",
    title: "Backend & Databases",
    subtitle: "Data persistence, auth & relational modeling",
    skills: [
      {
        id: "supabase",
        name: "Supabase",
        familiarity: "Used in Projects",
        emphasis: "primary",
        note: "Implemented role-based employee & task workflows with authentication and database queries.",
        projectIds: ["ems"],
      },
      {
        id: "firebase",
        name: "Firebase",
        familiarity: "Used in Projects",
        note: "Used Realtime Database for live school management records and dashboard updates.",
        projectIds: ["root-shala"],
      },
      {
        id: "sql-rdb",
        name: "SQL & Relational Databases",
        familiarity: "Used in Projects",
        emphasis: "primary",
        note: "Designed a 6-table relational schema with strict foreign-key referential integrity across 19,800 synthetic records.",
        projectIds: ["devdata-01"],
      },
      {
        id: "nodejs",
        name: "Node.js",
        familiarity: "Practical Familiarity",
        note: "Familiar with server-side JavaScript tooling, package ecosystems, and backend integration.",
      },
    ],
  },
  {
    id: "ai-integration",
    title: "AI & Integration",
    subtitle: "Applying LLM APIs & multimodal tools in real apps",
    skills: [
      {
        id: "gemini-api",
        name: "Google Gemini API",
        familiarity: "Used in Projects",
        emphasis: "primary",
        note: "Integrated Gemini for automated timetable generation, document workflows, and conversational outfit feedback.",
        projectIds: ["root-shala", "outfyt"],
      },
      {
        id: "llm-integration",
        name: "LLM API Integration",
        familiarity: "Practical Familiarity",
        note: "Connecting hosted LLM APIs into web applications with structured prompts and clear user flows.",
        projectIds: ["root-shala", "outfyt"],
      },
      {
        id: "prompt-eng",
        name: "Prompt Engineering",
        familiarity: "Practical Familiarity",
        note: "Crafting structured prompts for reliable JSON/schedule outputs and assistant behavior.",
        projectIds: ["root-shala"],
      },
      {
        id: "ocr",
        name: "OCR",
        familiarity: "Used in Projects",
        note: "Applied OCR document processing to extract structured information inside RootShala.",
        projectIds: ["root-shala"],
      },
    ],
  },
  {
    id: "devtools",
    title: "Developer Tools & Engineering",
    subtitle: "Code analysis, testing & ongoing language study",
    skills: [
      {
        id: "python",
        name: "Python",
        familiarity: "Currently Learning",
        emphasis: "primary",
        note: "Part of my ongoing learning journey—using Python fundamentals for dataset generation and repository analysis experiments.",
        projectIds: ["workee", "devdata-01"],
      },
      {
        id: "ast-analysis",
        name: "AST & Repository Mapping",
        familiarity: "Currently Learning",
        note: "Experimenting with Python's ast module in Workee to inspect repository structure and map files.",
        projectIds: ["workee"],
      },
      {
        id: "automated-testing",
        name: "Validation & Testing Scripts",
        familiarity: "Practical Familiarity",
        note: "Writing basic validation checks and test scripts for project workflows in Workee.",
        projectIds: ["workee"],
      },
    ],
  },
  {
    id: "cs-foundations",
    title: "Computer Science Foundations",
    subtitle: "Core BCA academics & problem-solving",
    skills: [
      {
        id: "c-dsa",
        name: "C & Data Structures & Algorithms",
        familiarity: "Practical Familiarity",
        note: "Practicing core problem solving, memory concepts, and foundational data structures alongside my BCA coursework.",
      },
    ],
  },
];
