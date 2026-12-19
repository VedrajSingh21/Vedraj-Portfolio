import React from "react";
import { motion } from "motion/react";
import { EXPERIENCES } from "../data/portfolioData";

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-rust/15 bg-cream px-6 py-24 md:px-12 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-hand text-2xl font-bold text-burnt-orange">
            Journey &amp; Practice
          </span>
          <h2
            id="experience-heading"
            className="mt-2 font-serif text-4xl font-extrabold tracking-tight text-chocolate sm:text-5xl"
          >
            Experience
          </h2>
        </motion.div>

        <div className="mt-12 space-y-8 border-l-2 border-terracotta/35 pl-6 sm:pl-8">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.role}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative rounded-2xl border border-rust/20 bg-peach/30 p-7"
            >
              <span
                aria-hidden="true"
                className="absolute top-8 -left-[33px] h-3.5 w-3.5 rounded-full border-2 border-cream bg-burnt-orange sm:-left-[41px]"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-2xl font-bold text-chocolate">
                  {exp.role}
                </h3>
                <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-rust">
                  {exp.period}
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-burnt-orange">
                {exp.organization}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-rust">
                {exp.summary}
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-chocolate">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-burnt-orange" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
