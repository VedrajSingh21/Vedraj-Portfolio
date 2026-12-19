import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-rust/15 bg-[#F4D9B2]/65 px-6 py-24 md:px-12 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-hand text-2xl font-bold text-burnt-orange">
              Selected Repositories
            </span>
            <h2
              id="projects-heading"
              className="mt-2 font-serif text-4xl font-extrabold tracking-tight text-chocolate sm:text-5xl"
            >
              Things built from{" "}
              <span className="font-bold italic text-burnt-orange">
                rabbit holes.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-rust">
            Focused systems, evaluation harnesses, and applied AI tools crafted
            with clean code and measurable behavior.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className="group flex flex-col justify-between rounded-2xl border border-rust/25 bg-cream p-7 shadow-[0_8px_24px_rgba(58,29,19,0.07)] transition-shadow hover:shadow-[0_14px_30px_rgba(58,29,19,0.12)]"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-terracotta">
                  <span className="rounded-full bg-peach/65 px-3 py-1 text-chocolate">
                    {project.highlight}
                  </span>
                  <span>{project.year}</span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-bold text-chocolate">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-semibold tracking-wide text-burnt-orange uppercase">
                  {project.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-rust">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 border-t border-rust/15 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-rust/20 bg-peach/35 px-2.5 py-0.5 text-xs font-medium text-chocolate"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-burnt-orange no-underline transition-colors hover:text-chocolate"
                >
                  <span>View Repository</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
