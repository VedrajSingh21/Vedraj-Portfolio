import React from "react";
import { motion } from "motion/react";
import { FileText } from "lucide-react";

export const HeroActions: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="mt-5 flex flex-wrap items-center justify-center gap-3.5 lg:mt-6"
    >
      <motion.a
        href="#projects"
        whileHover={{ y: -2, scale: 1.015 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 420, damping: 34 }}
        className="group inline-flex items-center gap-2 rounded-full border-[1.5px] border-rust bg-burnt-orange px-6 py-3 text-[0.94rem] font-semibold tracking-[-0.01em] text-cream no-underline shadow-[0_6px_16px_rgba(201,77,32,0.24)] transition-[background-color,border-color,box-shadow] hover:bg-[#b44219] hover:shadow-[0_10px_24px_rgba(201,77,32,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      >
        <span>Explore My Work</span>
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
        >
          →
        </span>
      </motion.a>

      <motion.a
        href="#contact"
        whileHover={{ y: -2, scale: 1.015 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 420, damping: 34 }}
        className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-terracotta/65 bg-peach/75 px-6 py-3 text-[0.94rem] font-semibold tracking-[-0.01em] text-chocolate no-underline shadow-[0_4px_12px_rgba(113,53,31,0.08)] transition-[background-color,border-color,box-shadow] hover:border-rust hover:bg-amber hover:shadow-[0_8px_18px_rgba(113,53,31,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      >
        <span>Contact Me</span>
      </motion.a>

      <motion.a
        href="/resume.html"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -2, scale: 1.015 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 420, damping: 34 }}
        className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-rust/45 bg-cream/85 px-5.5 py-3 text-[0.94rem] font-semibold tracking-[-0.01em] text-chocolate no-underline shadow-[0_4px_12px_rgba(113,53,31,0.06)] transition-[background-color,border-color,box-shadow] hover:border-burnt-orange hover:bg-peach/65 hover:shadow-[0_8px_18px_rgba(113,53,31,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      >
        <FileText className="h-4 w-4 text-burnt-orange" strokeWidth={2} />
        <span>My Resume</span>
      </motion.a>
    </motion.div>
  );
};
