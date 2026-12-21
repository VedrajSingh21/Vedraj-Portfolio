import React, { useState } from "react";
import { motion } from "motion/react";
import { Check, Copy, Github, Linkedin, Mail } from "lucide-react";

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("vedraj.singh.in@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-chocolate py-24 text-cream lg:py-32"
    >
      {/* Subtle warm radial glow behind CTA (gentle breathing loop) */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.1, 1], opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-burnt-orange/15 blur-3xl"
      />
      {/* =========================================================
          BOLD "LET'S WORK TOGETHER" EDITORIAL CTA
         ========================================================= */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          data-bird-perch="contact"
          initial={{ opacity: 0, y: 22, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative inline-block"
        >
          <h2
            id="contact-heading"
            className="font-serif text-[clamp(2.35rem,7vw,5.8rem)] leading-[0.95] font-black tracking-tight text-cream uppercase"
          >
            Let&apos;s Work
            <br />
            Together
          </h2>

          {/* Overlapping Warm Amber "Hire Me" Circle Badge */}
          <motion.a
            href="mailto:vedraj.singh.in@gmail.com"
            whileHover={{ scale: 1.1, rotate: -6 }}
            whileTap={{ scale: 0.95 }}
            animate={{ y: [0, -5, 0] }}
            transition={{
              y: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute top-1/2 left-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-chocolate bg-amber text-xs font-extrabold text-chocolate no-underline shadow-[0_12px_28px_rgba(0,0,0,0.35)] sm:h-28 sm:w-28 sm:text-base"
          >
            Hire Me
          </motion.a>
        </motion.div>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-peach/90 sm:text-base">
          Currently open to{" "}
          <span className="font-semibold text-cream">
            software development internships
          </span>
          ,{" "}
          <span className="font-semibold text-cream">
            beginner-friendly AI opportunities
          </span>
          , and{" "}
          <span className="font-semibold text-cream">
            collaborative projects
          </span>{" "}
          where I can contribute, learn, and grow.
        </p>

        {/* Contact Pills */}
        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <div className="inline-flex items-center overflow-hidden rounded-full border border-peach/35 bg-chocolate transition-colors hover:border-amber">
            <motion.a
              href="mailto:vedraj.singh.in@gmail.com"
              whileHover={{ backgroundColor: "rgba(113,53,31,0.9)" }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-cream no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
            >
              <Mail className="h-4 w-4 text-amber" />
              <span>vedraj.singh.in@gmail.com</span>
            </motion.a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex cursor-pointer items-center gap-1.5 border-l border-peach/25 bg-rust/45 px-3.5 py-2.5 text-xs font-bold text-amber transition-colors hover:bg-burnt-orange hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Copy</span>
                </>
              )}
            </button>
          </div>

          <motion.a
            href="https://github.com/VedrajSingh21"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full border border-peach/35 bg-chocolate px-5 py-2.5 text-sm font-semibold text-cream no-underline transition-all hover:border-amber hover:bg-rust hover:shadow-[0_8px_20px_rgba(0,0,0,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
          >
            <Github className="h-4 w-4 text-amber" />
            <span>GitHub</span>
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/vedrajsingh/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full border border-peach/35 bg-chocolate px-5 py-2.5 text-sm font-semibold text-cream no-underline transition-all hover:border-amber hover:bg-rust hover:shadow-[0_8px_20px_rgba(0,0,0,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
          >
            <Linkedin className="h-4 w-4 text-amber" />
            <span>LinkedIn</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
