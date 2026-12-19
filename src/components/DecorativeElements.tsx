import React from "react";
import { motion } from "motion/react";

export const DecorativeElements: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[4] hidden lg:block"
    >
      {/* LEFT: Pinned Handwritten Paper Note */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-[clamp(235px,31vh,350px)] left-[clamp(28px,6vw,120px)] w-[clamp(136px,10.5vw,178px)] -rotate-4.5 rounded-[3px] border border-rust/25 px-4.5 pt-5.5 pb-4.5 shadow-[4px_8px_18px_var(--paper-shadow)]"
        style={{
          background: "linear-gradient(160deg, #FBF0DC 0%, #F4C49B 145%)",
        }}
      >
        <div
          className="absolute -top-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-[1.5px] border-chocolate shadow-[0_2px_4px_rgba(58,29,19,0.3)]"
          style={{
            background: "radial-gradient(circle at 35% 35%, #E99A37, #C94D20)",
          }}
        />
        <div className="absolute -top-2.5 right-3.5 h-3.5 w-9.5 rotate-12 border border-dashed border-rust/20 bg-golden/45" />
        <p className="font-hand text-[clamp(1.35rem,1.55vw,1.75rem)] leading-[1.15] font-bold text-chocolate">
          Build.
          <br />
          Learn.
          <br />
          Repeat.
        </p>
      </motion.div>

      {/* LEFT-MIDDLE: Hand-drawn curved trail, stars & </> */}
      <motion.svg
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ duration: 0.8, delay: 0.65 }}
        className="absolute top-[clamp(370px,48vh,515px)] left-[clamp(32px,7.8vw,155px)] w-[clamp(130px,11vw,200px)]"
        viewBox="0 0 240 240"
        fill="none"
      >
        <path
          d="M24 44 C78 24, 118 68, 108 118 C100 156, 148 176, 196 154"
          stroke="#71351F"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="5 6"
          opacity="0.65"
        />
        <path
          d="M188 147 L199 153 L191 164"
          stroke="#71351F"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.65"
        />
        <path
          d="M168 38 L171 48 L181 51 L171 54 L168 64 L165 54 L155 51 L165 48 Z"
          fill="#E99A37"
          opacity="0.85"
        />
        <path
          d="M48 158 L50 164 L56 166 L50 168 L48 174 L46 168 L40 166 L46 164 Z"
          fill="#C94D20"
          opacity="0.7"
        />
        <text
          x="58"
          y="198"
          fill="#71351F"
          fontFamily="Caveat, cursive"
          fontSize="22"
          fontWeight="700"
          opacity="0.72"
        >
          &lt;/&gt;
        </text>
      </motion.svg>

      {/* RIGHT: Pinned Vintage Landscape Photograph */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-[clamp(175px,23.5vh,270px)] right-[clamp(28px,6.2vw,125px)] w-[clamp(148px,11.5vw,198px)] rotate-5"
      >
        <div className="absolute -top-2.5 left-1/2 z-[2] h-4.5 w-13.5 -translate-x-1/2 -rotate-3 border border-rust/20 bg-golden/55" />
        <div className="flex flex-col gap-1.5 rounded-[3px] border border-rust/28 bg-[#FBF0DC] p-2.5 pb-3 shadow-[-4px_10px_22px_var(--paper-shadow)]">
          <svg viewBox="0 0 180 125" className="block h-auto w-full border border-rust/25">
            <rect width="180" height="125" fill="#F4C49B" />
            <circle cx="132" cy="36" r="18" fill="#E6B45D" opacity="0.9" />
            <circle cx="132" cy="36" r="25" fill="#E99A37" opacity="0.25" />
            <path
              d="M0 90 L38 56 L72 78 L114 44 L154 74 L180 60 L180 125 L0 125 Z"
              fill="#B95B35"
              opacity="0.72"
            />
            <path
              d="M0 102 L48 80 L94 98 L138 82 L180 96 L180 125 L0 125 Z"
              fill="#71351F"
              opacity="0.85"
            />
            <path
              d="M24 102 L30 82 L36 102 Z M42 104 L47 88 L52 104 Z M148 103 L154 83 L160 103 Z"
              fill="#3A1D13"
              opacity="0.8"
            />
            <rect width="180" height="125" fill="#F8E4C5" opacity="0.14" />
          </svg>
          <span className="text-center font-hand text-[0.98rem] text-rust">
            field notes · 2026
          </span>
        </div>
      </motion.div>

      {/* RIGHT: Handwritten Annotation */}
      <motion.div
        initial={{ opacity: 0, x: 14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-[clamp(355px,46.5vh,500px)] right-[clamp(24px,5.4vw,108px)] flex -rotate-2.5 flex-col items-end"
      >
        <span className="font-hand text-[clamp(1.35rem,1.55vw,1.8rem)] font-bold tracking-[0.01em] text-burnt-orange">
          Ideas → Code → Impact
        </span>
        <svg className="-mt-0.5 w-[clamp(120px,9.5vw,165px)]" viewBox="0 0 180 42" fill="none">
          <path
            d="M12 10 C48 26, 98 28, 152 14"
            stroke="#C94D20"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M144 9 L155 13 L147 22"
            stroke="#C94D20"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M168 6 L170 12 L176 14 L170 16 L168 22 L166 16 L160 14 L166 12 Z"
            fill="#E99A37"
          />
        </svg>
      </motion.div>
    </div>
  );
};
