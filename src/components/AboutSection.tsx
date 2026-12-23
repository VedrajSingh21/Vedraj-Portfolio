import React, { useState } from "react";
import { motion } from "motion/react";

export const AboutSection: React.FC = () => {
  const [photoMissing, setPhotoMissing] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-cream"
    >
      {/* =========================================================
          SEAMLESS DIVIDED ORGANIC BACKGROUND
          Blends smoothly from Hero parchment (#F8E4C5) at the top
          into Left Soft Peach + Wavy Burnt-Orange Divider + Right Cream
         ========================================================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
      >
        {/* Desktop Seamless Divided Wavy Background (lg+) */}
        <svg
          className="hidden h-full w-full lg:block"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient id="topBlendGrad" x1="0" y1="0" x2="0" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F8E4C5" stopOpacity="1" />
              <stop offset="100%" stopColor="#F8E4C5" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Right base: Warm parchment cream */}
          <rect width="1920" height="1080" fill="#F8E4C5" />

          {/* Left side: Soft peach curving in seamlessly from top-left */}
          <path
            d="M0,45 C310,60 660,72 792,198 C862,268 765,415 720,535 C674,668 836,812 738,1080 L0,1080 Z"
            fill="#F4C49B"
            opacity="0.72"
          />

          {/* Bottom-left organic darker peach corner */}
          <path
            d="M0,840 C135,845 270,925 395,1080 L0,1080 Z"
            fill="#E9AA7B"
            opacity="0.42"
          />

          {/* Bottom-right soft peach corner */}
          <path
            d="M1565,1080 C1665,975 1795,915 1920,860 L1920,1080 Z"
            fill="#F4C49B"
            opacity="0.58"
          />

          {/* Flowing Wavy Burnt-Orange Divider Line (draws in smoothly on scroll) */}
          <motion.path
            d="M0,45 C310,60 660,72 792,198 C862,268 765,415 720,535 C674,668 836,812 738,1080"
            stroke="#C94D20"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0.25 }}
            whileInView={{ pathLength: 1, opacity: 0.88 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Soft top parchment blend so Hero flows into About without a seam */}
          <rect x="0" y="0" width="1920" height="75" fill="url(#topBlendGrad)" />
        </svg>

        {/* Mobile/Tablet Stacked Wavy Background (< lg) */}
        <svg
          className="block h-full w-full lg:hidden"
          viewBox="0 0 800 1200"
          preserveAspectRatio="none"
          fill="none"
        >
          <rect width="800" height="1200" fill="#F8E4C5" />
          <path
            d="M0,36 C260,55 540,28 800,48 L800,470 C620,505 420,440 220,485 C100,510 40,490 0,475 Z"
            fill="#F4C49B"
            opacity="0.72"
          />
          <path
            d="M0,475 C40,490 100,510 220,485 C420,440 620,505 800,470"
            stroke="#C94D20"
            strokeWidth="8"
            fill="none"
          />
        </svg>

        {/* Subtle Parchment Paper Grain */}
        <svg
          className="absolute inset-0 h-full w-full opacity-65 mix-blend-multiply"
          width="100%"
          height="100%"
        >
          <filter id="about-paper-noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.78"
              numOctaves="4"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0.14
                      0 1 0 0 0.08
                      0 0 1 0 0.03
                      0 0 0 0.055 0"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#about-paper-noise)" />
        </svg>
      </div>

      {/* =========================================================
          CONTENT GRID: Left Animated Sticky-Note Photo | Right Bio
         ========================================================= */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-14 px-6 py-24 md:px-12 lg:grid-cols-12 lg:gap-12 lg:px-16 lg:py-28">
        {/* LEFT: Infinite Non-Stop Animated Sticky-Note Photo */}
        <div className="flex flex-col items-center justify-center lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: -4 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            animate={{
              y: [0, -8, 0],
              rotate: [-3, -1.2, -3],
            }}
            transition={{
              opacity: { duration: 0.7 },
              y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="relative w-full max-w-[330px] sm:max-w-[360px]"
          >
            {/* Washi Tape & Burnt-Orange Pushpin */}
            <div className="absolute -top-3.5 left-1/2 z-20 h-7 w-24 -translate-x-1/2 -rotate-2 border border-rust/25 bg-golden/65 shadow-xs" />
            <div
              className="absolute -top-2.5 left-1/2 z-30 h-4 w-4 -translate-x-1/2 rounded-full border-[1.5px] border-chocolate shadow-[0_2px_6px_rgba(58,29,19,0.35)]"
              style={{
                background: "radial-gradient(circle at 35% 35%, #E99A37, #C94D20)",
              }}
            />

            {/* Sticky-Note / Polaroid Paper Card */}
            <div
              data-bird-perch="about"
              className="rounded-[4px] border border-rust/25 p-4 pb-6 shadow-[-6px_16px_32px_rgba(58,29,19,0.16)]"
              style={{
                background: "linear-gradient(165deg, #FBF0DC 0%, #F7DFBC 100%)",
              }}
            >
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[2px] border border-rust/25 bg-peach/40">
                {!photoMissing ? (
                  <img
                    src="/vedraj-photo.jpg"
                    alt="Vedraj Singh"
                    decoding="async"
                    loading="lazy"
                    onError={() => setPhotoMissing(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <svg
                    viewBox="0 0 320 368"
                    className="h-full w-full"
                    fill="none"
                    role="img"
                    aria-label="Illustrated portrait of Vedraj Singh"
                  >
                    <rect width="320" height="368" fill="#F4C49B" />
                    <circle cx="160" cy="145" r="110" fill="#E6B45D" opacity="0.35" />
                    <path
                      d="M52 368 C58 292, 95 256, 160 256 C225 256, 262 292, 268 368 Z"
                      fill="#3A1D13"
                      stroke="#241009"
                      strokeWidth="3.2"
                    />
                  </svg>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between px-1">
                <span className="font-hand text-2xl font-bold text-chocolate">
                  Vedraj Singh
                </span>
                <span className="font-hand text-lg text-terracotta">
                  Jaipur, India
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT: Headline "So, who am I?" & Bio with Highlighted Name */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:col-span-7 lg:pl-12"
        >
          <span className="mb-2 font-hand text-2xl font-bold text-burnt-orange">
            BCA Student · Jaipur, India
          </span>
          <div className="relative inline-block self-start">
            <h2
              id="about-heading"
              className="font-serif text-[clamp(2.4rem,4vw,3.9rem)] leading-[1.08] font-extrabold tracking-[-0.025em] text-chocolate"
              style={{ fontVariationSettings: '"opsz" 96' }}
            >
              So,{" "}
              <span className="relative inline-block font-bold italic text-burnt-orange">
                who am I?
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 16"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-full"
                  fill="none"
                >
                  <motion.path
                    d="M4 10 C68 14, 168 4, 236 9"
                    stroke="#C94D20"
                    strokeWidth="3"
                    strokeLinecap="round"
                    animate={{ opacity: [0.55, 0.95, 0.55] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                  />
                </svg>
              </span>
            </h2>
          </div>

          <div className="mt-7 max-w-[650px] space-y-5 text-[clamp(1rem,1.08vw,1.12rem)] leading-[1.72] text-[#4B2416]">
            <motion.p
              initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              I&apos;m{" "}
              <span className="relative inline-block px-1 font-bold text-chocolate">
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [0.45, 0.85, 0.45] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-x-0 bottom-0.5 -z-10 h-[44%] -rotate-[0.6deg] rounded-sm bg-golden/60"
                />
                Vedraj Singh
              </span>
              , a BCA student from Jaipur, India, who enjoys exploring
              technology, experimenting with ideas, and building things to
              understand how they work.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            >
              Through personal projects and hackathons, I&apos;ve built
              software applications using React, TypeScript, Firebase, and
              Supabase, worked with relational datasets, and integrated hosted
              AI APIs like Google Gemini into practical user flows.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              I&apos;m still actively developing my core programming and
              engineering foundations, and I&apos;ve recently started following
              a structured learning roadmap to explore Applied AI Engineering
              more systematically.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              Right now, I&apos;m looking for internships and collaborative
              builds where I can contribute with what I already know, learn from
              experienced engineers, and keep growing.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
