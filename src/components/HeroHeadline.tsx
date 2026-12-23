import React from "react";
import { motion } from "motion/react";

const headlineLines = [
  { text: "I tend to turn", accent: false },
  { text: "rabbit holes into", accent: false },
  { text: "repositories.", accent: true },
];

export const HeroHeadline: React.FC = () => {
  return (
    <div className="flex flex-col items-center text-center">
      <p className="mb-3 text-xs font-semibold tracking-wide text-rust sm:text-sm">
        <span className="whitespace-nowrap">Vedraj Singh · Jaipur, India</span>
        <span className="hidden sm:inline"> · </span>
        <span className="block whitespace-nowrap sm:inline">Aspiring Applied AI Engineer</span>
      </p>
      <div className="relative inline-block">
        {/* Tiny hand-drawn accent strokes around the typography */}
        <motion.svg
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.45 }}
          className="pointer-events-none absolute -top-3 -left-14 hidden h-14 w-14 sm:block"
          viewBox="0 0 70 70"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M48 16 C30 18, 18 32, 16 50"
            stroke="#C94D20"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="3 5"
          />
          <path
            d="M12 24 L20 20 M10 34 L19 32"
            stroke="#71351F"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </motion.svg>

        <motion.svg
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.55 }}
          className="pointer-events-none absolute bottom-1 -right-15 hidden h-14 w-14 sm:block"
          viewBox="0 0 70 70"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M18 14 L22 25 M30 18 L25 27 M34 30 L24 31"
            stroke="#E99A37"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M44 46 C48 34, 54 28, 60 26"
            stroke="#B95B35"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* Small sticky note near the word "rabbit" with a Hello World program */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -4, 0],
            rotate: [-5, -3.8, -5],
          }}
          transition={{
            opacity: { duration: 0.4, delay: 0.5 },
            scale: { duration: 0.4, delay: 0.5 },
            y: { duration: 5.4, repeat: 0, ease: "easeInOut" },
            rotate: { duration: 5.4, repeat: 0, ease: "easeInOut" },
          }}
          aria-hidden="true"
          className="pointer-events-none absolute top-[26%] -left-46 hidden rounded-[3px] border border-rust/25 px-3 pt-3.5 pb-2.5 text-left shadow-[4px_8px_16px_var(--paper-shadow)] lg:block lg:-left-52"
          style={{
            background: "linear-gradient(155deg, #FBF0DC 0%, #E6B45D 165%)",
          }}
        >
          <div className="absolute -top-2 left-1/2 h-3 w-9 -translate-x-1/2 rotate-2 border border-rust/20 bg-peach/75" />
          <pre className="font-mono text-[10.5px] leading-snug font-semibold text-chocolate">
            <span className="text-burnt-orange">def</span> main():{"\n"}
            {"  "}
            <span className="text-burnt-orange">print</span>(
            <span className="text-rust">&quot;Hello, World!&quot;</span>)
          </pre>
        </motion.div>

        {/* Small quirky sticky note on the right side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 9 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -5, 0],
            rotate: [5, 6.2, 5],
          }}
          transition={{
            opacity: { duration: 0.4, delay: 0.56 },
            scale: { duration: 0.4, delay: 0.56 },
            y: { duration: 6.1, delay: 0.4, repeat: 0, ease: "easeInOut" },
            rotate: { duration: 6.1, delay: 0.4, repeat: 0, ease: "easeInOut" },
          }}
          aria-hidden="true"
          className="pointer-events-none absolute top-[18%] -right-44 hidden w-38 rounded-[3px] border border-rust/25 px-3 pt-3.5 pb-2.5 text-left shadow-[4px_8px_16px_var(--paper-shadow)] lg:block lg:-right-50"
          style={{
            background: "linear-gradient(160deg, #FBF0DC 0%, #F4C49B 150%)",
          }}
        >
          <div
            className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border border-chocolate shadow-xs"
            style={{
              background: "radial-gradient(circle at 35% 35%, #E99A37, #C94D20)",
            }}
          />
          <p className="font-hand text-[14.5px] leading-[1.15] font-bold text-chocolate">
            47 tabs open.
            <br />
            1 is playing music.
            <br />
            <span className="text-burnt-orange">Still shipping.</span>
          </p>
        </motion.div>

        <h1
          className="font-serif text-[clamp(2.35rem,4.55vw,4.8rem)] leading-[1.03] font-extrabold tracking-[-0.028em] text-chocolate"
          style={{ fontVariationSettings: '"opsz" 96' }}
        >
          {headlineLines.map((line, index) => (
            <span key={line.text} className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: "35%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.42,
                  delay: 0.04 + index * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={[
                  "relative inline-block",
                  line.accent ? "px-1.5 font-bold italic text-burnt-orange" : "",
                ].join(" ")}
              >
                {line.accent && (
                  <>
                    {/* Animated warm golden highlighter sweep behind "repositories." */}
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: 0.38,
                        delay: 0.3,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="pointer-events-none absolute inset-x-0 bottom-1 -z-10 h-[42%] origin-left -rotate-[0.8deg] rounded-sm bg-golden/55"
                    />
                    {/* Animated hand-drawn underline stroke */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 320 18"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full"
                      fill="none"
                    >
                      <motion.path
                        d="M4 11 C86 15, 210 5, 316 10"
                        stroke="#C94D20"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.8 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.44,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </svg>
                  </>
                )}
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 max-w-[650px] text-[clamp(0.92rem,1.04vw,1.08rem)] leading-[1.62] font-normal text-[#5E2D1B] lg:mt-5"
      >
        I’m a BCA student exploring software, data and applied AI. I turn
        curiosity into practical projects by experimenting, building and learning
        how things work.
      </motion.p>
    </div>
  );
};
