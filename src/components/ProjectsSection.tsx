import { useMotionEnabled } from "../motionPolicy";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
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
import { RetroForgeRadio } from "./RetroForgeRadio";

gsap.registerPlugin(ScrollTrigger);

// Curated entry points to engineering evidence, not estimated popularity.
const FEATURED_TRAILS = [
  { id: "workee", label: "Developer tooling", proof: "Alpha release · local analysis" },
  { id: "root-shala", label: "Applied AI", proof: "Role-based workflows + Gemini" },
  { id: "devdata-01", label: "Data engineering", proof: "19,800 rows · 0 orphan keys" },
] as const;

export const ProjectsSection: React.FC = () => {
  const motionEnabled = useMotionEnabled();
  const sectionRef = useRef<HTMLElement>(null);
  const cardsStackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [leverPulled, setLeverPulled] = useState<boolean>(false);

  const requestedProject = useRef<number | null>(null);
  const jumpTimer = useRef<number | undefined>(undefined);

  // Brief tactile response to selection; no perpetual radio flicker.
  useEffect(() => {
    if (!motionEnabled) { setLeverPulled(false); return; }
    setLeverPulled(true);
    const timer = window.setTimeout(() => setLeverPulled(false), 240);
    return () => window.clearTimeout(timer);
  }, [activeIndex, motionEnabled]);

  useEffect(() => () => window.clearTimeout(jumpTimer.current), []);

  // Once-only, low-amplitude reveal: do not scrub cards back into invisibility.
  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".forge-project-card");
      cards.forEach((card, idx) => {
        if (motionEnabled) gsap.fromTo(card,
          { y: 8, opacity: 0.9 },
          { y: 0, opacity: 1, duration: 0.38, ease: "power2.out", clearProps: "transform,opacity",
            scrollTrigger: { trigger: card, start: "top 94%", once: true }
          }
        );
        const activate = () => {
          if (requestedProject.current !== null && requestedProject.current !== idx) return;
          requestedProject.current = null;
          setActiveIndex(idx);
        };
        if (idx < PROJECTS.length) ScrollTrigger.create({
          trigger: card, start: "top 52%", end: "bottom 48%",
          onEnter: activate, onEnterBack: activate,
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [motionEnabled]);

  const scrollToProject = (idx: number) => {
    setActiveIndex(idx);
    requestedProject.current = idx;
    window.clearTimeout(jumpTimer.current);
    jumpTimer.current = window.setTimeout(() => { requestedProject.current = null; }, 1000);
    document.getElementById(`project-window-${PROJECTS[idx].id}`)?.scrollIntoView({
      behavior: motionEnabled ? "smooth" : "instant", block: "start"
    });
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
          initial={motionEnabled ? { opacity: 0, y: 10 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: motionEnabled ? 0.38 : 0, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-hand text-2xl font-bold text-burnt-orange">Project Forge</span>
              <span className="rounded-full border border-rust/20 bg-[#FBF0DC]/75 px-3 py-1 font-mono text-[10px] font-bold tracking-wide text-rust">
                {String(PROJECTS.filter(p => p.isCurrent).length).padStart(2, "0")} ACTIVE · {String(PROJECTS.filter(p => !p.isCurrent).length).padStart(2, "0")} SHOWCASED
              </span>
            </div>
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
            <span className="hidden lg:inline">Scroll or pull the forge lever on the right →</span><span className="lg:hidden">Browse projects below ↓</span>
          </p>
        </motion.div>

        <nav aria-label="Featured engineering trails" className="mt-8 rounded-[20px] border border-rust/20 bg-[#FBF0DC]/80 p-4 shadow-[0_6px_18px_rgba(58,29,19,0.05)] sm:p-5">
          <p className="font-hand text-xl font-bold text-burnt-orange">Start with the evidence.</p>
          <p className="mt-1 text-sm leading-relaxed text-chocolate">Three ways into my work, from code quality to applied AI and relational data.</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {FEATURED_TRAILS.map(trail => {
              const project = PROJECTS.find(item => item.id === trail.id);
              if (!project) return null;
              return (
                <a key={trail.id} href={`#project-window-${trail.id}`} className="group rounded-xl border border-rust/20 bg-[#FBF0DC] p-3.5 text-chocolate transition-colors hover:border-burnt-orange hover:bg-peach/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burnt-orange">
                  <span className="flex items-center justify-between gap-2 text-sm font-bold">
                    {project.title} <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-burnt-orange" />
                  </span>
                  <span className="mt-1 block font-mono text-[11px] text-rust">{trail.label}</span>
                  <span className="mt-2 block text-xs leading-relaxed font-medium">{trail.proof}</span>
                </a>
              );
            })}
          </div>
        </nav>

        <nav aria-label="Jump to a project" className="mt-5 flex flex-wrap gap-2 lg:hidden">
          {PROJECTS.map(project => (
            <a key={project.id} href={`#project-window-${project.id}`} className="rounded-full border border-rust/30 bg-cream px-3 py-2 text-xs font-semibold text-rust hover:bg-peach">
              {project.title}
            </a>
          ))}
        </nav>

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
                : project.repoUrl.replace("https://", "");

              return (
                <article
                  key={project.id}
                  id={`project-window-${project.id}`}
                  data-selected={idx === activeIndex ? "true" : "false"}
                  className="forge-project-card project-paper group scroll-mt-24 relative overflow-hidden rounded-[22px] border-2 border-rust/25 bg-cream shadow-[0_18px_42px_rgba(58,29,19,0.16),0_6px_14px_rgba(113,53,31,0.1)] "
                >
                  {/* Top Browser Chrome Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rust/15 bg-[#FBF0DC] px-5 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-burnt-orange/85" />
                      <span className="h-3 w-3 rounded-full bg-amber" />
                      <span className="h-3 w-3 rounded-full bg-golden" />
                    </div>

                    <span className="min-w-0 max-w-full truncate font-mono text-[11px] font-medium text-rust">
                      {domainLabel}
                    </span>

                    {project.isCurrent ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-burnt-orange/40 bg-burnt-orange/12 px-3 py-0.5 text-[11px] font-bold text-burnt-orange">
                        <motion.span
                          aria-hidden="true"
                          animate={{ rotate: 0 }}
                          transition={{ duration: 1.8, repeat: 0, ease: "easeInOut" }}
                          className="inline-flex"
                        >
                          <Hammer className="h-3 w-3" />
                        </motion.span>
                        {project.statusLabel ?? "In Progress"}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-peach/70 px-3 py-0.5 text-[11px] font-semibold text-chocolate">
                        <CheckCircle2 className="h-3 w-3 text-burnt-orange" />
                        {project.liveUrl ? "Deployed" : "Published"}
                      </span>
                    )}
                  </div>

                  {/* Project Window Body */}
                  <div className="p-5 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-burnt-orange">
                        {num} · {project.category}
                      </span>
                      <span className="rounded-full border border-rust/20 bg-peach/45 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-chocolate">
                        {project.language}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-[clamp(1.7rem,3vw,2.25rem)] font-extrabold tracking-tight text-chocolate">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-bold tracking-wider text-terracotta uppercase">
                      {project.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-[1.7] text-[#5E2D1B] sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-rust">
                      <span className="rounded-full border border-rust/20 bg-[#FBF0DC] px-3 py-1">{project.metric}</span>
                      <span className="font-mono">{project.year}</span>
                    </div>

                    {project.highlight && (
                      <p className="mt-5 rounded-lg border-l-2 border-burnt-orange bg-[#FBF0DC]/85 px-4 py-3 text-sm leading-relaxed text-chocolate">
                        <strong>Engineering highlight:</strong> {project.highlight}
                      </p>
                    )}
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

                      {project.evidenceUrl && (
                        <a href={project.evidenceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-rust/40 px-4 py-2 text-xs font-semibold text-rust hover:bg-peach sm:text-sm">
                          {project.evidenceLabel} <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.resourceUrl && project.resourceLabel && (
                        <a href={project.resourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-rust/40 px-4 py-2 text-xs font-semibold text-rust hover:bg-peach sm:text-sm">
                          {project.resourceLabel} <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                        </a>
                      )}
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

          {/* RIGHT: Sticky Interactive "Project Forge" Radio Machine (shown only when the two-column layout fits) */}
          <aside className="hidden lg:block lg:sticky lg:top-24 lg:col-span-5">
            <div className="forge-console relative overflow-hidden rounded-[24px] border border-rust/35 bg-[#FBF0DC] p-6 shadow-[0_18px_45px_rgba(58,29,19,0.13)]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-hand text-xl font-bold text-burnt-orange">
                  <motion.span
                    aria-hidden="true"
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 2, repeat: 0, ease: "easeInOut" }}
                    className="h-2 w-2 rounded-full bg-burnt-orange"
                  />
                  Project Forge · Active Feed
                </span>
                <motion.span
                  key={activeIndex}
                  initial={motionEnabled ? { opacity: 0.6 } : false}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: motionEnabled ? 0.2 : 0 }}
                  className="rounded-full bg-burnt-orange px-3 py-1 font-mono text-xs font-bold text-cream"
                >
                  {String(activeIndex + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
                </motion.span>
              </div>

              {/* Realistic 1970s 2.5D Skeuomorphic Vintage Radio */}
              <RetroForgeRadio
                projectId={PROJECTS[activeIndex].id}
                projectTitle={PROJECTS[activeIndex].title}
                activeIndex={activeIndex}
                leverPulled={leverPulled}
              />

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
                      aria-pressed={isSelected}
                      aria-controls={`project-window-${proj.id}`}
                      className={[
                        "relative isolate cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors",
                        isSelected
                          ? "border-rust text-cream"
                          : "border-rust/25 bg-peach/45 text-chocolate hover:bg-peach",
                      ].join(" ")}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId={motionEnabled ? "forge-active-pill" : undefined}
                          transition={{ duration: motionEnabled ? 0.25 : 0, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-0 -z-10 rounded-full bg-chocolate"
                        />
                      )}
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
