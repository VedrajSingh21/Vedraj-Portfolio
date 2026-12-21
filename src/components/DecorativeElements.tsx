import React from "react";
import { motion } from "motion/react";

export const DecorativeElements: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[4] hidden xl:block"
    >
      {/* LEFT: Pinned Handwritten Paper Note (gentle looped float) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{
          opacity: 1,
          y: [0, -5, 0],
          rotate: [-4.5, -3.4, -4.5],
        }}
        transition={{
          opacity: { duration: 0.7, delay: 0.5 },
          y: { duration: 5.8, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 5.8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute top-[clamp(235px,31vh,350px)] left-[clamp(28px,6vw,120px)] w-[clamp(136px,10.5vw,178px)] rounded-[3px] border border-rust/25 px-4.5 pt-5.5 pb-4.5 shadow-[4px_8px_18px_var(--paper-shadow)]"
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
        <motion.path
          d="M24 44 C78 24, 118 68, 108 118 C100 156, 148 176, 196 154"
          stroke="#71351F"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="5 6"
          opacity="0.65"
          animate={{ strokeDashoffset: [0, -22] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }}
        />
        <path
          d="M188 147 L199 153 L191 164"
          stroke="#71351F"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.65"
        />
        <motion.path
          d="M168 38 L171 48 L181 51 L171 54 L168 64 L165 54 L155 51 L165 48 Z"
          fill="#E99A37"
          animate={{ scale: [1, 1.24, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "168px 51px" }}
        />
        <motion.path
          d="M48 158 L50 164 L56 166 L50 168 L48 174 L46 168 L40 166 L46 164 Z"
          fill="#C94D20"
          animate={{ scale: [1, 1.22, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 2.8, delay: 0.9, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "48px 166px" }}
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

      {/* RIGHT: Pinned Vintage Landscape Photograph (gentle looped sway) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{
          opacity: 1,
          y: [0, -6, 0],
          rotate: [5, 3.8, 5],
        }}
        transition={{
          opacity: { duration: 0.75, delay: 0.55 },
          y: { duration: 6.4, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 6.4, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute top-[clamp(175px,23.5vh,270px)] right-[clamp(28px,6.2vw,125px)] w-[clamp(148px,11.5vw,198px)]"
      >
        <div className="absolute -top-2.5 left-1/2 z-[2] h-4.5 w-13.5 -translate-x-1/2 -rotate-3 border border-rust/20 bg-golden/55" />
        <div className="flex flex-col gap-1.5 rounded-[3px] border border-rust/28 bg-[#FBF0DC] p-2.5 pb-3 shadow-[-4px_10px_22px_var(--paper-shadow)]">
          <svg viewBox="0 0 180 125" className="block h-auto w-full border border-rust/25">
            {/* Warm chocolate-brown code editor canvas inside polaroid */}
            <rect width="180" height="125" fill="#3A1D13" />
            {/* Top window dots */}
            <circle cx="14" cy="14" r="3" fill="#C94D20" />
            <circle cx="24" cy="14" r="3" fill="#E99A37" />
            <circle cx="34" cy="14" r="3" fill="#E6B45D" />
            <line x1="10" y1="24" x2="170" y2="24" stroke="#71351F" strokeWidth="1" />

            {/* Code printing "Hello world! - Vedraj" */}
            <text x="14" y="46" fill="#E99A37" fontFamily="monospace" fontSize="9.5" fontWeight="600">
              def hello():
            </text>
            <text x="22" y="64" fill="#F4C49B" fontFamily="monospace" fontSize="9" fontWeight="600">
              <tspan fill="#C94D20">print</tspan>
              <tspan fill="#F8E4C5">(</tspan>
            </text>
            <text x="26" y="80" fill="#E6B45D" fontFamily="monospace" fontSize="8.8" fontWeight="700">
              &quot;Hello world! - Vedraj&quot;
            </text>
            <text x="22" y="95" fill="#F8E4C5" fontFamily="monospace" fontSize="9" fontWeight="600">
              )
            </text>
            <text x="14" y="112" fill="#B95B35" fontFamily="monospace" fontSize="8.5">
              &gt;&gt;&gt; hello()
            </text>
          </svg>
          <span className="text-center font-hand text-[0.98rem] text-rust">
            field notes · 2026
          </span>
        </div>
      </motion.div>
    </div>
  );
};
