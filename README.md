<div align="center">

# Vedraj Singh — Personal Portfolio

**Aspiring Applied AI Engineer & Software Developer**

*"I tend to turn rabbit holes into repositories."*

[![React 19](https://img.shields.io/badge/React-19-C94D20?style=for-the-badge&logo=react&logoColor=F8E4C5)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-71351F?style=for-the-badge&logo=typescript&logoColor=F8E4C5)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-B95B35?style=for-the-badge&logo=tailwindcss&logoColor=F8E4C5)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-E99A37?style=for-the-badge&logo=greensock&logoColor=3A1D13)](https://gsap.com/)
[![Motion](https://img.shields.io/badge/Motion-Animations-3A1D13?style=for-the-badge)](https://motion.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-E6B45D?style=for-the-badge&logo=vite&logoColor=3A1D13)](https://vite.dev/)

[Live Portfolio](https://www.vedraj.in/) • [LinkedIn](https://www.linkedin.com/in/vedrajsingh/) • [GitHub](https://github.com/VedrajSingh21) • [Email](mailto:vedraj.singh.in@gmail.com)

</div>

---

## Visual Tour

### 1. Editorial Hero & Animated Studio Workspace
A warm parchment-and-terracotta studio hero featuring a cinematic `VEDRAJ` keyboard-to-screen intro, staggered `Fraunces` editorial typography, oversized `Resourceful` background lettering, handwritten sticky notes, and a multi-layer animated developer character at the desk.

![Hero Section](docs/screenshots/hero.png)

---

### 2. Divided About Section — *"So, who am I?"*
A seamless organic split between warm soft peach and parchment cream divided by a flowing burnt-orange curve, pairing a gently swaying sticky-note photo with a highlighted editorial bio.

![About Section](docs/screenshots/about.png)

---

### 3. Project Forge & Parallax Browser Windows
Browser-chrome project windows with **GSAP ScrollTrigger** parallax paired with a sticky interactive **Project Forge** machine on the right that animates on every project change.

![Projects Section](docs/screenshots/projects.png)

---

### 4. Journey, Fanned Certificates & Curved Golden Marquee
A scroll-drawn timeline of education, hackathon wins, and leadership (*Build The AI For YOU* on Craftora), followed by a horizontal fanned-out gallery of clickable certificates and a curved golden marquee.

![Certificates & Marquee](docs/screenshots/certificates.png)

---

### 5. Interactive Technical Toolkit — Capability Map
An honest, interactive 5-domain capability map distinguishing between **Used in Projects**, **Practical Familiarity**, and **Currently Learning** (`Python`), paired with a sticky **Field Note Inspector** that links directly to real projects.

![Technical Toolkit](docs/screenshots/toolkit.png)

---

### 6. Contact CTA
Bold editorial typography with a floating **`Hire Me`** badge and direct links to email, GitHub, and LinkedIn.

![Contact Section](docs/screenshots/contact.png)

---

## Interactive Deep-Dives

<details>
<summary><strong>1. Animation Architecture &amp; Tech Stack</strong></summary>

| Layer / Library | Responsibility |
| :--- | :--- |
| **React 19 + TypeScript** | Strongly typed modular components and lazy-loaded below-the-fold sections |
| **Tailwind CSS v4** | Warm editorial design tokens (`#F8E4C5`, `#F4C49B`, `#C94D20`, `#B95B35`, `#3A1D13`, `#E99A37`, `#71351F`, `#E6B45D`) |
| **Motion** | Intro/text reveals, Wispr-inspired blur-to-sharp transitions, `layoutId` navbar &amp; inspector pills, idle character blinks, and hover springs |
| **GSAP + ScrollTrigger** | `VEDRAJ` keyboard-to-screen intro camera rig, hero layer scroll parallax, Project Forge scroll sync, and Journey timeline progress line |
| **Lenis** | Smooth wheel scrolling synced with `ScrollTrigger`, automatically disabled when `prefers-reduced-motion` is enabled |

</details>

<details>
<summary><strong>2. Component &amp; Folder Architecture</strong></summary>

```text
├── public/
│   ├── Certificates-20261218T051737Z-1-001/   # Full certificate image archive
│   ├── Vedraj Singh_resume.pdf                # Resume PDF
│   ├── resume.html                            # Custom-titled PDF viewer tab
│   └── vedraj-photo.jpg                       # Sticky-note portrait
├── src/
│   ├── data/portfolioData.ts                  # Typed projects, journey, certificates & toolkit
│   ├── components/
│   │   ├── IntroSequence.tsx                  # Keyboard-to-screen "VEDRAJ" intro
│   │   ├── Navbar.tsx                         # Sticky header with live scroll-spy pill
│   │   ├── HeroSection.tsx                    # 6-layer hero composition
│   │   ├── HeroHeadline.tsx                   # Staggered headline + sticky notes
│   │   ├── HeroActions.tsx                    # Work, Contact & Resume actions
│   │   ├── BackgroundTypography.tsx           # Oversized "Resourceful" layer
│   │   ├── DeveloperIllustration.tsx          # Articulated seated/standing/walking SVG rig
│   │   ├── WorkspaceElements.tsx              # Wooden desk, laptop, lamp, books & papers
│   │   ├── DecorativeElements.tsx             # Pinned notes & code polaroid
│   │   ├── SectionMarquee.tsx                 # Tilted tape & dual-opposing marquees
│   │   ├── AboutSection.tsx                   # Divided peach/cream bio & swaying photo
│   │   ├── ProjectsSection.tsx                # Parallax browser windows + Forge radio
│   │   ├── ExperienceSection.tsx              # Journey timeline, certificates & arch marquee
│   │   ├── TechnicalToolkit.tsx               # 5-domain capability map + Field Note Inspector
│   │   ├── ContactSection.tsx                 # "Let's Work Together" CTA
│   │   └── Footer.tsx
│   ├── App.tsx
│   └── index.css
└── docs/screenshots/                          # README visual tour assets
```

</details>

<details>
<summary><strong>3. Featured Projects Included</strong></summary>

1. **Workee** *(v0.1.1 alpha, active development)* — Local-first Python developer intelligence with specialist agents, evidence-based analysis and reviewed, bounded local fixes. [GitHub pre-release](https://github.com/VedrajSingh21/workee/releases/tag/v0.1.1) · [Release readiness](https://github.com/VedrajSingh21/workee/blob/v0.1.1/docs/RELEASE_READINESS.md). Not production-certified.
2. **RootShala** — AI-powered educational ERP with Google Gemini API & OCR (`TypeScript`)
3. **Yojana Saathi** — Unofficial welfare preparation workspace: seven source-linked scheme entries, local checklists and export; no eligibility determination or application submission (`JavaScript`). [Live workspace](https://yojana-saathi-neon.vercel.app/#workspace)
4. **DevData-01** — Reproducible 19,800-record synthetic B2B SaaS relational dataset (`Python` / `SQL`)
5. **EMS** — Role-based Employee Management System with Supabase (`JavaScript`)
6. **OUTFYT** — Conversational AI stylist powered by Gemini with Live Mirror (`TypeScript`)
7. **Orbital Journeys** — Interactive space & trajectory web experience (`TypeScript`)
8. **Apple Clone** — Precision product showcase & motion craft (`JavaScript`)

</details>

<details>
<summary><strong>4. Run Locally &amp; Deploy</strong></summary>

```bash
# 1. Clone the repository
git clone https://github.com/VedrajSingh21/Vedraj-Portfolio.git
cd Vedraj-Portfolio

# 2. Install dependencies
npm install

# 3. Start local dev server
npm run dev

# 4. Type-check and build for production
npm run build
```

Configured with `vercel.json` for zero-config Vercel deployment.

</details>

---

<div align="center">
  <sub>Crafted by <strong>Vedraj Singh</strong> · Jaipur, India · 2026</sub>
</div>
