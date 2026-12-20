import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Github,
  Hammer,
  Zap,
} from "lucide-react";
import { PROJECTS } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsStackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [leverPulled, setLeverPulled] = useState<boolean>(false);

  // Trigger a brief mechanical pulse on the Forge radio whenever the active project changes
  useEffect(() => {
    setLeverPulled(true);
    const timer = setTimeout(() => setLeverPulled(false), 320);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  // GSAP ScrollTrigger: Smooth Wispr-inspired parallax & active project tracking
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".forge-project-card");

      const xOffset = window.innerWidth >= 768 ? 52 : 0;

      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { x: xOffset, y: 24, opacity: 0.3, scale: 0.97 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              end: "top 50%",
              scrub: 0.65,
            },
          }
        );

        // Accurate center-viewport active tracking for the Forge radio
        if (idx < PROJECTS.length) {
          ScrollTrigger.create({
            trigger: card,
            start: "top 52%",
            end: "bottom 48%",
            onEnter: () => setActiveIndex(idx),
            onEnterBack: () => setActiveIndex(idx),
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToProject = (idx: number) => {
    setActiveIndex(idx);
    const el = document.getElementById(`project-window-${PROJECTS[idx].id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleLaunchNext = () => {
    const nextIdx = (activeIndex + 1) % PROJECTS.length;
    scrollToProject(nextIdx);
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-x-clip border-t border-rust/15 bg-[#F4D9B2]/55 px-5 py-20 sm:px-6 md:px-12 lg:px-16 lg:py-28"
    >
      {/* Subtle warm corner paper cutouts */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        <svg
          className="absolute top-0 right-0 w-[clamp(240px,24vw,420px)] opacity-50"
          viewBox="0 0 420 340"
          fill="none"
        >
          <path
            d="M420,0 L120,0 C165,68 150,155 245,205 C325,248 372,295 420,330 Z"
            fill="#F4C49B"
          />
        </svg>
        <svg
          className="absolute bottom-0 left-0 w-[clamp(240px,26vw,440px)] opacity-45"
          viewBox="0 0 440 320"
          fill="none"
        >
          <path
            d="M0,320 L0,40 C88,78 135,148 228,186 C312,220 365,268 420,320 Z"
            fill="#E6B45D"
            opacity="0.45"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 22, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-hand text-2xl font-bold text-burnt-orange">
              Project Forge · 01 In Progress · 07 Shipped
            </span>
            <h2
              id="projects-heading"
              className="mt-1.5 font-serif text-[clamp(2.2rem,3.8vw,3.6rem)] leading-[1.08] font-extrabold tracking-[-0.025em] text-chocolate"
              style={{ fontVariationSettings: '"opsz" 96' }}
            >
              Things built from{" "}
              <span className="font-bold italic text-burnt-orange">
                rabbit holes.
              </span>
            </h2>
          </div>

          <p className="font-hand text-lg text-rust">
            Scroll or pull the forge lever on the right →
          </p>
        </motion.div>

        {/* =========================================================
            SPLIT LAYOUT:
            LEFT (7 cols): Parallax Browser-Window Project Cards + GitHub Card
            RIGHT (5 cols): Sticky Interactive "Project Forge" Machine
           ========================================================= */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Parallax Browser-Window Project Stack */}
          <div ref={cardsStackRef} className="space-y-8 lg:col-span-7">
            {PROJECTS.map((project, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              const domainLabel = project.liveUrl
                ? project.liveUrl.replace("https://", "").replace(/\/$/, "")
                : `github.com/VedrajSingh21/${project.id}`;

              return (
                <article
                  key={project.id}
                  id={`project-window-${project.id}`}
                  className="forge-project-card group relative overflow-hidden rounded-[22px] border-2 border-rust/25 bg-cream shadow-[0_18px_42px_rgba(58,29,19,0.16),0_6px_14px_rgba(113,53,31,0.1)] transition-all duration-300 hover:border-burnt-orange/55 hover:shadow-[0_24px_54px_rgba(58,29,19,0.22),0_10px_22px_rgba(201,77,32,0.14)]"
                >
                  {/* Top Browser Chrome Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rust/15 bg-[#FBF0DC] px-5 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-burnt-orange/85" />
                      <span className="h-3 w-3 rounded-full bg-amber" />
                      <span className="h-3 w-3 rounded-full bg-golden" />
                    </div>

                    <span className="truncate font-mono text-xs font-medium text-rust">
                      {domainLabel}
                    </span>

                    {project.isCurrent ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-burnt-orange/40 bg-burnt-orange/12 px-3 py-0.5 text-[11px] font-bold text-burnt-orange">
                        <Hammer className="h-3 w-3" />
                        In Progress
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-peach/70 px-3 py-0.5 text-[11px] font-semibold text-chocolate">
                        <CheckCircle2 className="h-3 w-3 text-burnt-orange" />
                        Deployed
                      </span>
                    )}
                  </div>

                  {/* Project Window Body */}
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-burnt-orange">
                        {num} · {project.category}
                      </span>
                      <span className="rounded-full border border-rust/20 bg-peach/45 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-chocolate">
                        {project.language}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-extrabold tracking-tight text-chocolate sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-bold tracking-wider text-terracotta uppercase">
                      {project.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-[1.7] text-[#5E2D1B] sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-rust/20 bg-peach/35 px-2.5 py-0.5 text-xs font-semibold text-chocolate"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-rust/15 pt-5">
                      <motion.a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-rust bg-burnt-orange px-4.5 py-2 text-xs font-semibold text-cream no-underline shadow-xs hover:bg-[#b44219] sm:text-sm"
                      >
                        <Github className="h-4 w-4" />
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </motion.a>

                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ y: -2, scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-terracotta/65 bg-peach/70 px-4.5 py-2 text-xs font-semibold text-chocolate no-underline transition-colors hover:border-rust hover:bg-amber sm:text-sm"
                        >
                          <span>Live Site</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </motion.a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}

            {/* FINAL CARD: See All Projects on GitHub */}
            <article className="forge-project-card relative overflow-hidden rounded-[22px] border-2 border-dashed border-burnt-orange/45 bg-gradient-to-br from-[#FBF0DC] to-[#F4C49B]/65 shadow-[0_18px_42px_rgba(58,29,19,0.16),0_6px_14px_rgba(113,53,31,0.1)] transition-all duration-300 hover:border-burnt-orange/70 hover:shadow-[0_24px_54px_rgba(58,29,19,0.22),0_10px_22px_rgba(201,77,32,0.14)]">
              <div className="flex items-center justify-between border-b border-rust/15 bg-[#FBF0DC] px-5 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-burnt-orange/85" />
                  <span className="h-3 w-3 rounded-full bg-amber" />
                  <span className="h-3 w-3 rounded-full bg-golden" />
                </div>
                <span className="font-mono text-xs font-medium text-rust">
                  github.com/VedrajSingh21?tab=repositories
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-burnt-orange/15 px-3 py-0.5 text-[11px] font-bold text-burnt-orange">
                  Archive
                </span>
              </div>

              <div className="flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-9">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-hand text-xl font-bold text-burnt-orange">
                    <FolderGit2 className="h-4 w-4" />
                    More Experiments &amp; Code
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-extrabold text-chocolate sm:text-3xl">
                    See All Projects on GitHub
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5E2D1B]">
                    Explore every repository, experiment, and open-source
                    sandbox I&apos;ve shipped on GitHub.
                  </p>
                </div>

                <motion.a
                  href="https://github.com/VedrajSingh21?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border-[1.5px] border-rust bg-burnt-orange px-6 py-3 text-sm font-bold text-cream no-underline shadow-[0_8px_20px_rgba(201,77,32,0.24)] hover:bg-[#b44219]"
                >
                  <Github className="h-4 w-4" />
                  <span>Explore GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </motion.a>
              </div>
            </article>
          </div>

          {/* RIGHT: Sticky Interactive "Project Forge" Radio Machine (hidden on mobile, shown on tablet/laptop/desktop) */}
          <aside className="hidden md:block lg:sticky lg:top-24 lg:col-span-5">
            <div className="relative overflow-hidden rounded-[28px] border-2 border-rust/30 bg-cream p-7 shadow-[0_20px_54px_rgba(58,29,19,0.12)]">
              <div className="flex items-center justify-between">
                <span className="font-hand text-xl font-bold text-burnt-orange">
                  Project Forge · Active Feed
                </span>
                <motion.span
                  key={activeIndex}
                  initial={{ scale: 0.85, opacity: 0.6 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 360, damping: 20 }}
                  className="rounded-full bg-burnt-orange px-3 py-1 font-mono text-xs font-bold text-cream"
                >
                  {String(activeIndex + 1).padStart(2, "0")} / 08
                </motion.span>
              </div>

              {/* Illustrated Interactive Forge Machine (Animates on Project Change) */}
              <motion.div
                animate={{ scale: leverPulled ? 1.025 : 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 18 }}
                className="relative mt-4 flex items-center justify-center rounded-2xl border border-rust/20 bg-[#FBF0DC] p-4"
              >
                <svg
                  viewBox="0 0 380 220"
                  className="h-auto w-full"
                  fill="none"
                  role="img"
                  aria-label="Interactive Project Forge machine launching projects onto the screen"
                >
                  {/* Left-shooting Launch Beam */}
                  <motion.path
                    d="M92 112 L8 112"
                    stroke="#C94D20"
                    strokeWidth="3.5"
                    strokeDasharray="8 6"
                    strokeLinecap="round"
                    animate={{ strokeDashoffset: [0, -28] }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <polygon points="14,105 0,112 14,119" fill="#C94D20" />

                  {/* Output Chute Funnel on Left of Machine */}
                  <path
                    d="M90 90 L118 98 L118 126 L90 134 Z"
                    fill="#71351F"
                    stroke="#3A1D13"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  />

                  {/* Larger Terracotta & Brass Machine Body */}
                  <rect
                    x="118"
                    y="38"
                    width="212"
                    height="148"
                    rx="18"
                    fill="#B95B35"
                    stroke="#3A1D13"
                    strokeWidth="3"
                  />
                  <rect
                    x="132"
                    y="52"
                    width="184"
                    height="84"
                    rx="10"
                    fill="#3A1D13"
                    stroke="#241009"
                    strokeWidth="2.4"
                  />

                  {/* Live Machine Terminal Readout */}
                  <text
                    x="224"
                    y="80"
                    textAnchor="middle"
                    fill="#E99A37"
                    fontFamily="monospace"
                    fontSize="11"
                    fontWeight="700"
                  >
                    NOW FORGING:
                  </text>

                  {/* Animated Project Title Switch inside Radio Screen */}
                  <AnimatePresence mode="wait">
                    <motion.text
                      key={PROJECTS[activeIndex].id}
                      x="224"
                      y="108"
                      textAnchor="middle"
                      fill="#F8E4C5"
                      fontFamily="Fraunces, serif"
                      fontSize={
                        PROJECTS[activeIndex].title.length > 11 ? "14.5" : "17"
                      }
                      fontWeight="800"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {PROJECTS[activeIndex].title}
                    </motion.text>
                  </AnimatePresence>

                  {/* Spinning Brass Gear */}
                  <motion.g
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    style={{ transformOrigin: "168px 162px" }}
                  >
                    <circle
                      cx="168"
                      cy="162"
                      r="12"
                      fill="#E6B45D"
                      stroke="#3A1D13"
                      strokeWidth="2.2"
                    />
                    <circle cx="168" cy="162" r="4" fill="#3A1D13" />
                  </motion.g>

                  {/* Pulsing Energy Core (flashes brighter on project change) */}
                  <motion.circle
                    cx="280"
                    cy="162"
                    r="10"
                    fill={leverPulled ? "#C94D20" : "#E99A37"}
                    stroke="#3A1D13"
                    strokeWidth="2.2"
                    animate={{
                      scale: leverPulled ? [1, 1.35, 1] : [1, 1.18, 1],
                      opacity: [0.75, 1, 0.75],
                    }}
                    transition={{
                      duration: leverPulled ? 0.35 : 1.8,
                      repeat: leverPulled ? 0 : Infinity,
                      ease: "easeInOut",
                    }}
                    style={{ transformOrigin: "280px 162px" }}
                  />

                  {/* Interactive Pull Lever on Right Side of Machine */}
                  <motion.g
                    animate={{ rotate: leverPulled ? 38 : 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 18 }}
                    style={{ transformOrigin: "330px 118px" }}
                  >
                    <line
                      x1="330"
                      y1="118"
                      x2="362"
                      y2="74"
                      stroke="#3A1D13"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="364"
                      cy="72"
                      r="9"
                      fill="#C94D20"
                      stroke="#3A1D13"
                      strokeWidth="2.4"
                    />
                  </motion.g>
                </svg>
              </motion.div>

              {/* Interactive Launch Next Button */}
              <motion.button
                type="button"
                onClick={handleLaunchNext}
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-[1.5px] border-rust bg-burnt-orange px-5 py-3 text-sm font-bold text-cream shadow-[0_8px_20px_rgba(201,77,32,0.24)] transition-colors hover:bg-[#b44219]"
              >
                <Zap className="h-4 w-4 text-golden" />
                <span>Launch Next Project</span>
              </motion.button>

              {/* Quick Jump Index Pills */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {PROJECTS.map((proj, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => scrollToProject(idx)}
                      className={[
                        "cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors",
                        isSelected
                          ? "border-rust bg-chocolate text-cream"
                          : "border-rust/25 bg-peach/45 text-chocolate hover:bg-peach",
                      ].join(" ")}
                    >
                      {String(idx + 1).padStart(2, "0")} {proj.title}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
