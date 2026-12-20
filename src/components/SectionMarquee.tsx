import React from "react";
import { motion } from "motion/react";

interface SectionMarqueeProps {
  variant: "tilted-tape" | "dual-opposing";
}

const TAPE_ITEMS =
  "✦ BCA STUDENT ✦ ASPIRING SOFTWARE & APPLIED AI DEVELOPER ✦ JAIPUR, INDIA ✦ TURNING RABBIT HOLES INTO REPOSITORIES ✦ BUILD · LEARN · REPEAT ";

const TECH_TOP =
  "REACT  ·  TYPESCRIPT  ·  JAVASCRIPT  ·  TAILWIND CSS  ·  SUPABASE  ·  FIREBASE  ·  SQL  ·  GOOGLE GEMINI API  ·  ";

const TECH_BOTTOM =
  "PROBLEM SOLVING  ·  BUILDING IN PUBLIC  ·  LEARNING BY SHIPPING  ·  SOFTWARE ENGINEERING FUNDAMENTALS  ·  CURIOSITY FIRST  ·  ";

export const SectionMarquee: React.FC<SectionMarqueeProps> = ({ variant }) => {
  if (variant === "tilted-tape") {
    return (
      <div
        aria-hidden="true"
        className="relative z-20 -my-5 w-full overflow-hidden py-6"
      >
        <div className="-mx-4 -rotate-[1.3deg] border-y-2 border-chocolate/25 bg-burnt-orange py-3 shadow-[0_8px_22px_rgba(58,29,19,0.14)]">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="flex w-max whitespace-nowrap"
          >
            <span className="pr-4 font-sans text-xs font-extrabold tracking-[0.18em] text-cream uppercase sm:text-sm">
              {TAPE_ITEMS + TAPE_ITEMS}
            </span>
            <span className="pr-4 font-sans text-xs font-extrabold tracking-[0.18em] text-cream uppercase sm:text-sm">
              {TAPE_ITEMS + TAPE_ITEMS}
            </span>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative z-20 w-full overflow-hidden border-y border-rust/20 bg-cream"
    >
      {/* Top Track: Deep Chocolate scrolling left */}
      <div className="overflow-hidden bg-chocolate py-2.5">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          className="flex w-max whitespace-nowrap"
        >
          <span className="pr-4 font-mono text-xs font-bold tracking-[0.16em] text-golden uppercase sm:text-sm">
            {TECH_TOP + TECH_TOP}
          </span>
          <span className="pr-4 font-mono text-xs font-bold tracking-[0.16em] text-golden uppercase sm:text-sm">
            {TECH_TOP + TECH_TOP}
          </span>
        </motion.div>
      </div>

      {/* Bottom Track: Soft Peach scrolling right (opposing direction!) */}
      <div className="overflow-hidden border-t border-rust/20 bg-peach/80 py-2.5">
        <motion.div
          animate={{ x: ["-50%", "0%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex w-max whitespace-nowrap"
        >
          <span className="pr-4 font-serif text-sm font-bold italic tracking-wide text-chocolate sm:text-base">
            {TECH_BOTTOM + TECH_BOTTOM}
          </span>
          <span className="pr-4 font-serif text-sm font-bold italic tracking-wide text-chocolate sm:text-base">
            {TECH_BOTTOM + TECH_BOTTOM}
          </span>
        </motion.div>
      </div>
    </div>
  );
};
