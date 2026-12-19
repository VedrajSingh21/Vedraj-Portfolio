import React from "react";
import { motion } from "motion/react";

const PILLARS = [
  {
    label: "01 · Curiosity",
    title: "Following the Rabbit Hole",
    text: "Whether it is an unfamiliar paper, a retrieval bottleneck, or a compiler quirk, I like digging past surface abstractions until the mechanics click.",
  },
  {
    label: "02 · Experimentation",
    title: "Prototyping With Intent",
    text: "I build small, focused experiments to test hypotheses quickly—evaluating model behavior, latency budgets, and real-world edge cases.",
  },
  {
    label: "03 · Craft",
    title: "Shipping Tangible Software",
    text: "Ideas matter most when people can use them. I care about clean architecture, readable TypeScript/Python, and interfaces with warmth.",
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-rust/15 bg-cream px-6 py-24 md:px-12 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="font-hand text-2xl font-bold text-burnt-orange">
            About the Studio
          </span>
          <h2
            id="about-heading"
            className="mt-2 font-serif text-4xl leading-tight font-extrabold tracking-tight text-chocolate sm:text-5xl"
          >
            Engineering at the intersection of{" "}
            <span className="font-bold italic text-burnt-orange">
              applied AI
            </span>{" "}
            and thoughtful software.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-rust sm:text-lg">
            I’m Vedraj Singh, an aspiring Applied AI Engineer and Software
            Developer. My workflow blends systematic engineering with creative
            exploration—turning late-night questions about retrieval, agents,
            and system design into documented, reproducible repositories.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-2xl border border-rust/20 bg-peach/35 p-7 shadow-[0_6px_20px_rgba(113,53,31,0.06)]"
            >
              <span className="text-xs font-bold tracking-widest text-burnt-orange uppercase">
                {pillar.label}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold text-chocolate">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-rust">
                {pillar.text}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
