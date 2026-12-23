import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Layers,
  Sparkles,
} from "lucide-react";
import {
  PROJECTS,
  TOOLKIT_CLUSTERS,
  type SkillFamiliarity,
  type ToolkitCluster,
  type ToolkitSkill,
} from "../data/portfolioData";

const FAMILIARITY_STYLES: Record<
  SkillFamiliarity,
  { badge: string; dot: string }
> = {
  "Used in Projects": {
    badge: "border-burnt-orange/40 bg-burnt-orange/12 text-burnt-orange",
    dot: "bg-burnt-orange",
  },
  "Basic Familiarity": {
    badge: "border-rust/30 bg-peach/65 text-chocolate",
    dot: "bg-amber",
  },
  "Currently Learning": {
    badge: "border-dashed border-terracotta bg-golden/35 text-chocolate",
    dot: "bg-golden",
  },
};

const CLUSTER_SURFACES: Record<string, { card: string; eyebrow: string }> = {
  "used-in-projects": {
    card: "border-rust/25 bg-cream shadow-[0_10px_28px_rgba(58,29,19,0.06)]",
    eyebrow: "Stage 01 · Demonstrated in Projects",
  },
  "basic-foundations": {
    card: "border-terracotta/35 bg-peach/55 shadow-[0_10px_26px_rgba(58,29,19,0.06)]",
    eyebrow: "Stage 02 · Foundations & Coursework",
  },
  "currently-learning": {
    card: "border-chocolate bg-chocolate text-cream shadow-[0_14px_34px_rgba(58,29,19,0.16)]",
    eyebrow: "Stage 03 · Recently Started Roadmap",
  },
};

export const TechnicalToolkit: React.FC = () => {
  const defaultSkill = TOOLKIT_CLUSTERS[0].skills[0];
  const [selected, setSelected] = useState<{
    skill: ToolkitSkill;
    cluster: ToolkitCluster;
  }>({ skill: defaultSkill, cluster: TOOLKIT_CLUSTERS[0] });

  const linkedProjects = (selected.skill.projectIds ?? [])
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const scrollToProject = (projectId: string) => {
    const el = document.getElementById(`project-window-${projectId}`);
    el?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "center" });
  };

  return (
    <div className="mt-20">
      {/* Header + Honest Familiarity Legend (No fake ratings/percentages) */}
      <motion.div
        initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
      >
        <div>
          <span className="inline-flex items-center gap-1.5 font-hand text-2xl font-bold text-burnt-orange">
            <motion.span
              aria-hidden="true"
              animate={{ rotate: [0, 12, 0, -10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex"
            >
              <Compass className="h-4.5 w-4.5" />
            </motion.span>
            Engineering Field Notes · Capability Map
          </span>
          <h3 className="mt-1 font-serif text-3xl font-extrabold tracking-tight text-chocolate sm:text-4xl">
            Technical{" "}
            <span className="font-bold italic text-burnt-orange">Toolkit</span>
          </h3>
        </div>

        {/* Honest 3-State Legend */}
        <div className="flex flex-wrap items-center gap-2.5">
          {(
            [
              "Used in Projects",
              "Basic Familiarity",
              "Currently Learning",
            ] as SkillFamiliarity[]
          ).map((level) => (
            <span
              key={level}
              className={[
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold",
                FAMILIARITY_STYLES[level].badge,
              ].join(" ")}
            >
              <motion.span
                animate={{ scale: [1, 1.25, 1], opacity: [0.75, 1, 0.75] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className={`h-2 w-2 rounded-full ${FAMILIARITY_STYLES[level].dot}`}
              />
              {level}
            </span>
          ))}
        </div>
      </motion.div>

      {/* =========================================================
          3-STAGE CAPABILITY MAP (Left 7 cols) + FIELD NOTE INSPECTOR (Right 5 cols)
         ========================================================= */}
      <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* LEFT: 3 Visually Distinct Learning-Stage Clusters */}
        <div className="relative flex flex-col gap-5 lg:col-span-7">
          {TOOLKIT_CLUSTERS.map((cluster, clusterIdx) => {
            const isDark = cluster.id === "currently-learning";
            const surface = CLUSTER_SURFACES[cluster.id] ?? {
              card: "border-rust/25 bg-cream",
              eyebrow: `0${clusterIdx + 1} · Stage`,
            };

            return (
              <motion.div
                key={cluster.id}
                initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                whileHover={{ y: -2 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: clusterIdx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={[
                  "relative rounded-[22px] border-2 p-5 sm:p-6",
                  surface.card,
                ].join(" ")}
              >
                {/* Cluster Header */}
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span
                      className={[
                        "font-mono text-[10px] font-bold tracking-widest uppercase",
                        isDark ? "text-amber" : "text-burnt-orange",
                      ].join(" ")}
                    >
                      {surface.eyebrow}
                    </span>
                    <h4
                      className={[
                        "mt-0.5 font-serif text-xl font-extrabold",
                        isDark ? "text-cream" : "text-chocolate",
                      ].join(" ")}
                    >
                      {cluster.title}
                    </h4>
                  </div>
                  {isDark && (
                    <span className="rounded-full border border-amber/40 bg-amber/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-amber uppercase">
                      Actively Studying · Not Yet Mastered
                    </span>
                  )}
                </div>
                <p
                  className={[
                    "mt-1 text-xs",
                    isDark ? "text-peach/80" : "text-rust",
                  ].join(" ")}
                >
                  {cluster.subtitle}
                </p>

                {/* Varied-Emphasis Interactive Skill Nodes */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {cluster.skills.map((skill) => {
                    const isSelected = selected.skill.id === skill.id;
                    const isPrimary = skill.emphasis === "primary";
                    const isLearning = skill.familiarity === "Currently Learning";

                    return (
                      <motion.button
                        key={skill.id}
                        type="button"
                        onClick={() => setSelected({ skill, cluster })}
                        whileHover={{ y: -2, scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        aria-pressed={isSelected}
                        className={[
                          "relative isolate inline-flex cursor-pointer items-center gap-2 rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange",
                          isPrimary
                            ? "px-4 py-2 text-xs font-extrabold sm:text-sm"
                            : "px-3 py-1.5 text-xs font-semibold",
                          isSelected
                            ? "border-burnt-orange text-cream shadow-[0_6px_16px_rgba(201,77,32,0.28)]"
                            : isDark
                              ? "border-peach/25 bg-chocolate/80 text-cream hover:border-amber hover:bg-rust"
                              : isLearning
                                ? "border-dashed border-burnt-orange/70 bg-golden/30 text-chocolate hover:bg-golden/55"
                                : "border-rust/25 bg-cream/90 text-chocolate hover:border-burnt-orange hover:bg-peach/65",
                        ].join(" ")}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="toolkit-active-node"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 -z-10 rounded-full bg-burnt-orange"
                          />
                        )}
                        <span
                          className={[
                            "h-2 w-2 shrink-0 rounded-full",
                            isSelected
                              ? "bg-golden"
                              : FAMILIARITY_STYLES[skill.familiarity].dot,
                          ].join(" ")}
                        />
                        <span>{skill.name}</span>
                        {isLearning && !isSelected && (
                          <span className="rounded-full bg-cream/80 px-1.5 py-0.5 text-[9px] font-bold text-burnt-orange uppercase">
                            Learning
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* RIGHT: Sticky Field Note Inspector */}
        <aside className="lg:sticky lg:top-24 lg:col-span-5">
          <div
            data-bird-perch="toolkit"
            className="relative rounded-[24px] border-2 border-rust/25 bg-[#FBF0DC] p-7 shadow-[0_18px_42px_rgba(58,29,19,0.1)]"
          >
            {/* Washi Tape Accent */}
            <div
              aria-hidden="true"
              className="absolute -top-3 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-1 border border-rust/20 bg-golden/60"
            />

            <div className="flex items-center justify-between text-xs font-semibold text-rust">
              <span className="inline-flex items-center gap-1.5 font-hand text-xl font-bold text-burnt-orange">
                <BookOpen className="h-4 w-4" />
                Field Note Inspector
              </span>
              <span className="font-mono text-[11px] uppercase">
                Click any node
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selected.skill.id}
                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-rust/20 bg-cream px-3 py-1 text-[11px] font-bold text-rust">
                    {selected.cluster.title}
                  </span>
                  <span
                    className={[
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold",
                      FAMILIARITY_STYLES[selected.skill.familiarity].badge,
                    ].join(" ")}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${FAMILIARITY_STYLES[selected.skill.familiarity].dot}`}
                    />
                    {selected.skill.familiarity}
                  </span>
                </div>

                <h4 className="mt-4 font-serif text-3xl font-extrabold tracking-tight text-chocolate">
                  {selected.skill.name}
                </h4>

                <p className="mt-3 text-sm leading-[1.7] text-[#5E2D1B] sm:text-base">
                  {selected.skill.note}
                </p>

                {/* Real Project Cross-References */}
                <div className="mt-6 border-t border-rust/15 pt-5">
                  <p className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-burnt-orange uppercase">
                    <Layers className="h-3.5 w-3.5" />
                    {linkedProjects.length > 0
                      ? "Applied in Projects"
                      : "Practice & Foundations"}
                  </p>

                  {linkedProjects.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {linkedProjects.map((proj) => (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => scrollToProject(proj.id)}
                          className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rust/25 bg-cream px-3.5 py-1.5 text-xs font-bold text-chocolate shadow-xs transition-all hover:border-burnt-orange hover:bg-burnt-orange hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange"
                        >
                          <Sparkles className="h-3 w-3 text-burnt-orange transition-colors group-hover:text-cream" />
                          <span>{proj.title}</span>
                          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-2 text-xs text-rust">
                      Applied across coursework, problem-solving practice, and
                      backend tooling exploration.
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </aside>
      </div>
    </div>
  );
};
