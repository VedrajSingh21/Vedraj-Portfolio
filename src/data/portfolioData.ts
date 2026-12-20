export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export type ProjectCategory = "All" | "Applied AI" | "Full-Stack" | "Data & Tools";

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
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  fileUrl: string;
}

export const CERTIFICATES_DRIVE_URL =
  "https://drive.google.com/drive/folders/1ysjHmprYjXL131E26W5n1zLgYWDnQD77?usp=drive_link";

export interface SkillGroup {
  label: string;
  items: string[];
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
    subtitle: "AI-Powered Repository Intelligence & Task Generation",
    description:
      "Developing an intelligent repository analysis system using Python AST-based code analysis to map architecture, generate implementation-ready task specifications, and run automated validation workflows.",
    category: "Applied AI",
    language: "Python",
    tags: ["Python", "AST Analysis", "Repository Analysis", "Automated Testing"],
    repoUrl: "https://github.com/VedrajSingh21/workee",
    year: "2026",
    metric: "Currently Working",
    isCurrent: true,
    accentColor: "#C94D20",
  },
  {
    id: "root-shala",
    title: "RootShala",
    subtitle: "AI-Powered Educational ERP",
    description:
      "Developed an AI-powered school management platform integrating Google Gemini API to automate administrative workflows, generate conflict-free timetables, and process documents using OCR.",
    category: "Full-Stack",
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
      "A citizen-focused web application simplifying discovery and eligibility understanding for government schemes with clear, guided navigation.",
    category: "Full-Stack",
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
      "Built and published a realistic B2B SaaS analytics dataset containing 19,800 records across six interrelated relational tables—modeling $224,892 in transactions with zero orphan foreign keys.",
    category: "Data & Tools",
    language: "Python",
    tags: ["Python", "SQL", "Data Modeling", "Kaggle"],
    repoUrl:
      "https://github.com/VedrajSingh21/devdata-01-synthetic-saas-dataset",
    year: "2026",
    metric: "19,800 Records",
    accentColor: "#71351F",
  },
  {
    id: "ems",
    title: "EMS",
    subtitle: "Employee Management System",
    description:
      "Role-based Employee Management System built with React, Vite, Tailwind CSS, and Supabase for managing employees, task assignments, and status workflows.",
    category: "Full-Stack",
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
    subtitle: "Conversational AI Stylist & Live Mirror",
    description:
      "A conversational AI stylist powered by Gemini with Live Mirror real-time outfit feedback, combining multimodal vision understanding with a responsive styling interface.",
    category: "Applied AI",
    language: "TypeScript",
    tags: ["TypeScript", "Gemini AI", "Multimodal", "Live Mirror"],
    repoUrl: "https://github.com/VedrajSingh21/OUTFYT",
    year: "2026",
    metric: "Gemini Multimodal",
    accentColor: "#E6B45D",
  },
  {
    id: "orbital-journeys",
    title: "Orbital Journeys",
    subtitle: "Interactive Space & Trajectory Experience",
    description:
      "A TypeScript-powered interactive web experience exploring orbital journeys with rich visual storytelling and responsive motion.",
    category: "Full-Stack",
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
    subtitle: "Precision Product Showcase & Motion Craft",
    description:
      "A high-craft interactive product showcase recreating Apple-grade visual hierarchy, smooth transitions, and responsive layout precision.",
    category: "Full-Stack",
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
    title: "Event Lead & Founder — Build The AI For YOU 2026",
    organization: "Independent Student-Led Open Innovation Challenge",
    period: "Sep 2026 — Present",
    summary:
      "Conceptualized and led a student-driven AI hackathon—managing event planning, team coordination, participant engagement, industry partnerships, and execution.",
    highlights: [
      "Created a platform for students to identify real-world problems and build AI-powered solutions.",
      "Coordinated cross-functional student teams and external industry mentors.",
    ],
  },
  {
    id: "hackathons-2026",
    kind: "Hackathon",
    title: "Hackathon Wins & Applied AI Milestones",
    organization: "Jaipur · National & Campus Hackathons",
    period: "Apr 2026 — Jul 2026",
    summary:
      "Tested ideas under tight deadlines—shipping UI and AI systems across multiple hackathons while building foundational depth in RAG pipelines and GenAI.",
    highlights: [
      "1st Prize — HackMatrix Hackathon at CompuCom Institute of Technology and Management (Apr 2026).",
      "2nd Prize — The Next Big UI Hackathon by TechVerse Solutions (2026).",
      "Completed Build in AI for India (7-Day Hackathon, Jul 2026) and Literary Club volunteering.",
    ],
  },
  {
    id: "bca-degree",
    kind: "Education",
    title: "Bachelor of Computer Applications (BCA) · 8.92 CGPA",
    organization: "CompuCom Institute of Technology and Management · Sitapura, Jaipur",
    period: "Jun 2025 — Present",
    summary:
      "Building strong computer science fundamentals in C, DSA, relational databases, software engineering, and modern full-stack & AI application development.",
    highlights: [
      "Maintaining an 8.92 CGPA while shipping independent full-stack and AI projects.",
      "Active in technical and literary campus communities.",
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
    title: "Designing Scalable RAG Pipelines",
    issuer: "Scaler",
    date: "Jun 2026",
    fileUrl: `${CERT_DIR}/RAG%20certificate.png`,
  },
  {
    title: "Generative AI for Developers",
    issuer: "Physics Wallah (PW)",
    date: "Jun 2026",
    fileUrl: `${CERT_DIR}/PW%20Generative%20ai%20for%20developers.png`,
  },
  {
    title: "HackMatrix Hackathon — 1st Prize",
    issuer: "CompuCom Institute, Jaipur",
    date: "Apr 2026",
    fileUrl: `${CERT_DIR}/Participation%20in%20hackmatrix%20hackathon.png`,
  },
  {
    title: "The Next Big UI Hackathon — 2nd Prize",
    issuer: "TechVerse Solutions",
    date: "2026",
    fileUrl: `${CERT_DIR}/The%20Next%20Big%20UI.png`,
  },
  {
    title: "Build in AI for India (7-Day Hackathon)",
    issuer: "Build in AI for India",
    date: "Jul 2026",
    fileUrl: `${CERT_DIR}/BuildInAIForIndia_Certificate_Vedraj_Singh.png`,
  },
  {
    title: "AI for Educators",
    issuer: "Claude / Anthropic",
    date: "2026",
    fileUrl: `${CERT_DIR}/claude%20certificate%20of%20ai%20for%20educators.png`,
  },
  {
    title: "Gemini Cup 1.0",
    issuer: "Google Gemini",
    date: "2026",
    fileUrl: `${CERT_DIR}/Gemini%20cup%201.0.png`,
  },
  {
    title: "Gemini Cup 2.0",
    issuer: "Google Gemini",
    date: "2026",
    fileUrl: `${CERT_DIR}/Gemini%20Cup%202.0.png`,
  },
  {
    title: "Generative AI Basics",
    issuer: "AI Foundations",
    date: "2026",
    fileUrl: `${CERT_DIR}/Gen%20AI%20Basics.png`,
  },
  {
    title: "FutureReady Participation",
    issuer: "FutureReady",
    date: "2026",
    fileUrl: `${CERT_DIR}/futureready%20participation.png`,
  },
  {
    title: "TradeHacks Hackathon",
    issuer: "TradeHacks",
    date: "2026",
    fileUrl: `${CERT_DIR}/Tradehacks.jpg`,
  },
  {
    title: "QuizVerse Competition",
    issuer: "QuizVerse",
    date: "2026",
    fileUrl: `${CERT_DIR}/Quiz%20verse.jpg`,
  },
  {
    title: "On-the-Job Training (1st Year)",
    issuer: "CompuCom Institute",
    date: "2025",
    fileUrl: `${CERT_DIR}/on%20job%20training%201st%20year.jpg`,
  },
  {
    title: "On-the-Job Training (2nd Year)",
    issuer: "CompuCom Institute",
    date: "2026",
    fileUrl: `${CERT_DIR}/on%20job%20training%202nd%20year.jpg`,
  },
  {
    title: "Literary Club Certificate",
    issuer: "CompuCom Institute",
    date: "2026",
    fileUrl: `${CERT_DIR}/Litrary%20club%20certificate.png`,
  },
  {
    title: "Extempore Competition",
    issuer: "CompuCom Institute",
    date: "2026",
    fileUrl: `${CERT_DIR}/participation%20of%20extempre%20compedition.png`,
  },
  {
    title: "Participation Certificate",
    issuer: "Campus Tech Event",
    date: "2026",
    fileUrl: `${CERT_DIR}/Participation%20certificate.jpg`,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Frontend & Full-Stack",
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Tailwind CSS",
      "Vite",
      "Supabase",
      "Firebase",
      "HTML5 / CSS3",
    ],
  },
  {
    label: "AI, Data & Core CS",
    items: [
      "Python",
      "Google Gemini API",
      "LLM API Integration",
      "Prompt Engineering",
      "AST & Repo Analysis",
      "OCR",
      "SQL & Relational DBs",
      "C & DSA",
      "Automated Testing",
    ],
  },
];
