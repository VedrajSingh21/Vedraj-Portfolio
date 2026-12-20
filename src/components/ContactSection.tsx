import React from "react";
import { motion } from "motion/react";
import { Mail, Github, Linkedin } from "lucide-react";

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-rust/15 bg-[#F4D9B2]/65 px-6 py-24 md:px-12 lg:px-16 lg:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl rounded-3xl border border-rust/25 bg-cream p-8 text-center shadow-[0_12px_36px_rgba(58,29,19,0.08)] sm:p-12"
      >
        <span className="font-hand text-2xl font-bold text-burnt-orange">
          Say Hello
        </span>
        <h2
          id="contact-heading"
          className="mt-2 font-serif text-4xl font-extrabold tracking-tight text-chocolate sm:text-5xl"
        >
          Let’s explore an idea{" "}
          <span className="font-bold italic text-burnt-orange">together.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-rust">
          Open to Applied AI Engineering roles, research collaborations, and
          interesting technical rabbit holes.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href="mailto:vedrajsingh@example.com"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-rust bg-burnt-orange px-6 py-3 text-sm font-semibold text-cream no-underline shadow-[0_6px_16px_rgba(201,77,32,0.22)] transition-colors hover:bg-[#b44219]"
          >
            <Mail className="h-4 w-4" />
            <span>Send an Email</span>
          </motion.a>

          <motion.a
            href="https://github.com/VedrajSingh21"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-terracotta/65 bg-peach/70 px-6 py-3 text-sm font-semibold text-chocolate no-underline transition-colors hover:border-rust hover:bg-amber"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/vedrajsingh/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-terracotta/65 bg-peach/70 px-6 py-3 text-sm font-semibold text-chocolate no-underline transition-colors hover:border-rust hover:bg-amber"
          >
            <Linkedin className="h-4 w-4" />
            <span>LinkedIn</span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};
