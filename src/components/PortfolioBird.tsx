import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type BirdMode = "flying" | "perched";

interface BirdPose {
  x: number;
  y: number;
  facing: 1 | -1; // 1 = facing right, -1 = facing left
  mode: BirdMode;
  tilt: number;
}

const BIRD_W = 72;
const BIRD_H = 56;

export const PortfolioBird: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [pose, setPose] = useState<BirdPose>({
    x: 960,
    y: 96,
    facing: -1,
    mode: "flying",
    tilt: -4,
  });

  const lastScrollY = useRef(0);
  const lastX = useRef(960);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || prefersReducedMotion) return;

    const computePose = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - vh
      );
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      // 1. Prioritize perching on the 1970s Bakelite vintage radio
      const radioEl = document.querySelector<HTMLElement>(
        '[data-bird-perch="radio"]'
      );
      if (radioEl) {
        const r = radioEl.getBoundingClientRect();
        if (r.width > 0 && r.top >= 72 && r.top <= vh * 0.58) {
          const targetX = r.left + r.width * 0.48 - BIRD_W * 0.5;
          const targetY = r.top + r.height * 0.14 - BIRD_H + 7;
          lastX.current = targetX;
          lastScrollY.current = scrollY;
          setPose({
            x: targetX,
            y: targetY,
            facing: -1,
            mode: "perched",
            tilt: 0,
          });
          return;
        }
      }

      // 2. Secondary perches on About polaroid, Toolkit inspector, Contact CTA
      if (scrollY > vh * 0.55) {
        const perches = Array.from(
          document.querySelectorAll<HTMLElement>(
            '[data-bird-perch="about"], [data-bird-perch="toolkit"], [data-bird-perch="contact"]'
          )
        );
        for (const el of perches) {
          const r = el.getBoundingClientRect();
          if (r.width > 0 && r.top >= 96 && r.top <= vh * 0.48) {
            const kind = el.getAttribute("data-bird-perch");
            const offsetX =
              kind === "about"
                ? r.width * 0.78
                : kind === "toolkit"
                  ? r.width * 0.82
                  : r.width * 0.86;
            const targetX = Math.min(
              vw - BIRD_W - 16,
              r.left + offsetX - BIRD_W * 0.5
            );
            const targetY = r.top - BIRD_H + 8;
            lastX.current = targetX;
            lastScrollY.current = scrollY;
            setPose({
              x: targetX,
              y: targetY,
              facing: targetX >= vw * 0.5 ? -1 : 1,
              mode: "perched",
              tilt: 0,
            });
            return;
          }
        }
      }

      // 3. Flying smoothly across the portfolio
      const wave = Math.sin(progress * Math.PI * 5.5);
      const margin = vw < 640 ? 20 : 64;
      const flyX =
        scrollY < 120
          ? vw - margin - BIRD_W + 12
          : margin +
            ((wave + 1) * 0.5) * Math.max(120, vw - margin * 2 - BIRD_W);
      const flyY =
        scrollY < 120
          ? Math.max(82, vh * 0.115)
          : Math.max(
              92,
              Math.min(
                vh - 140,
                vh * 0.22 + Math.cos(progress * Math.PI * 4) * (vh * 0.14)
              )
            );

      const dx = flyX - lastX.current;
      const facing: 1 | -1 = Math.abs(dx) > 2 ? (dx > 0 ? 1 : -1) : -1;
      const scrollDelta = scrollY - lastScrollY.current;
      const tilt = Math.max(-14, Math.min(14, scrollDelta * 0.15));

      lastX.current = flyX;
      lastScrollY.current = scrollY;

      setPose({
        x: flyX,
        y: flyY,
        facing,
        mode: "flying",
        tilt,
      });
    };

    const onScrollOrResize = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        computePose();
      });
    };

    computePose();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    // Gentle ambient flight drift in the upper-right sky on Home
    const idleInterval = window.setInterval(() => {
      if (window.scrollY < 120) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const t = Date.now() / 1600;
        const baseRight = vw - (vw < 640 ? 78 : 114);
        const driftX = baseRight + Math.sin(t) * (vw < 640 ? 16 : 32);
        const driftY = Math.max(82, vh * 0.115) + Math.cos(t * 1.3) * 10;
        setPose((prev) =>
          prev.mode === "flying"
            ? {
                ...prev,
                x: driftX,
                y: driftY,
                facing: Math.cos(t) >= 0 ? 1 : -1,
                tilt: Math.sin(t * 1.3) * 6,
              }
            : prev
        );
      }
    }, 900);

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.clearInterval(idleInterval);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [mounted, prefersReducedMotion]);

  if (!mounted || prefersReducedMotion) return null;

  const isFlying = pose.mode === "flying";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <motion.div
        animate={{
          x: pose.x,
          y: pose.y,
          rotate: pose.tilt,
        }}
        transition={{
          type: "spring",
          stiffness: isFlying ? 75 : 130,
          damping: isFlying ? 18 : 20,
          mass: 0.9,
        }}
        className="absolute top-0 left-0 h-[56px] w-[72px] will-change-transform"
      >
        <div
          className="h-full w-full transition-transform duration-300"
          style={{ transform: `scaleX(${pose.facing})` }}
        >
          {/* 2.5D Volumetric Studio Songbird */}
          <motion.svg
            viewBox="0 0 84 64"
            fill="none"
            className="h-full w-full overflow-visible"
            animate={
              isFlying ? { y: [0, -3.5, 0] } : { y: [0, 0.8, 0] }
            }
            transition={{
              duration: isFlying ? 0.52 : 2.9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <defs>
              {/* Perch Contact Shadow */}
              <radialGradient id="birdPerchShadow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#1D0B05" stopOpacity="0.48" />
                <stop offset="65%" stopColor="#2B1209" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#2B1209" stopOpacity="0" />
              </radialGradient>

              {/* Volumetric Sand-Cream Belly & Undertail */}
              <radialGradient id="birdBelly3D" cx="58%" cy="38%" r="65%">
                <stop offset="0%" stopColor="#FFF5E6" />
                <stop offset="45%" stopColor="#F5CFA9" />
                <stop offset="82%" stopColor="#D69566" />
                <stop offset="100%" stopColor="#8F4C2B" />
              </radialGradient>

              {/* Warm Amber Breast Blush */}
              <radialGradient id="birdBreast3D" cx="55%" cy="45%" r="52%">
                <stop offset="0%" stopColor="#E99A37" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#F4C49B" stopOpacity="0" />
              </radialGradient>

              {/* Volumetric Russet-Terracotta Crown & Mantle */}
              <radialGradient id="birdCrown3D" cx="46%" cy="22%" r="68%">
                <stop offset="0%" stopColor="#EB7D49" />
                <stop offset="35%" stopColor="#C94D20" />
                <stop offset="78%" stopColor="#8F3415" />
                <stop offset="100%" stopColor="#4F1B0A" />
              </radialGradient>

              {/* 2.5D Layered Wing Coverts */}
              <linearGradient id="birdWing3D" x1="26" y1="16" x2="42" y2="40" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#DF6C3B" />
                <stop offset="42%" stopColor="#A8431D" />
                <stop offset="85%" stopColor="#692610" />
                <stop offset="100%" stopColor="#3B1408" />
              </linearGradient>

              {/* Wing Primary Feathers */}
              <linearGradient id="birdPrimary3D" x1="16" y1="14" x2="34" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7C2E14" />
                <stop offset="65%" stopColor="#4B1B0C" />
                <stop offset="100%" stopColor="#2B0E05" />
              </linearGradient>

              {/* Far Wing Depth Shadow */}
              <linearGradient id="birdFarWing3D" x1="36" y1="10" x2="48" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8C3819" />
                <stop offset="100%" stopColor="#381408" />
              </linearGradient>

              {/* Conical Beak 3D Shading */}
              <linearGradient id="birdBeakTop" x1="63" y1="19" x2="73" y2="22" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FCE0A6" />
                <stop offset="45%" stopColor="#E99A37" />
                <stop offset="100%" stopColor="#9E5614" />
              </linearGradient>

              {/* Glossy Eye Sphere */}
              <radialGradient id="birdEye3D" cx="38%" cy="32%" r="65%">
                <stop offset="0%" stopColor="#5C3220" />
                <stop offset="45%" stopColor="#240E07" />
                <stop offset="100%" stopColor="#0D0402" />
              </radialGradient>

              {/* Subtle Plumage Micro-Grain */}
              <filter id="featherGrain" x="-10%" y="-10%" width="120%" height="120%">
                <feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves="3" seed="9" result="n" />
                <feColorMatrix
                  type="matrix"
                  values="0.2 0 0 0 0.12
                          0 0.12 0 0 0.05
                          0 0 0.08 0 0.02
                          0 0 0 0.08 0"
                />
              </filter>

              <filter id="birdSoftBlur" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.2" />
              </filter>

              <clipPath id="birdBodyClip">
                <path d="M22 36 C25 27, 34 21, 43 19 C47 13, 55 12, 60 16 C64 19, 64 25, 60 29 C57 36, 48 44, 37 45 C29 45, 24 41, 22 36 Z" />
              </clipPath>
            </defs>

            {/* Ground Contact Shadow when Perched */}
            {!isFlying && (
              <ellipse
                cx="37"
                cy="53.5"
                rx="13"
                ry="3.2"
                fill="url(#birdPerchShadow)"
              />
            )}

            {/* Flight Drop Shadow */}
            {isFlying && (
              <ellipse
                cx="39"
                cy="49"
                rx="16"
                ry="4"
                fill="#240E07"
                fillOpacity="0.18"
                filter="url(#birdSoftBlur)"
              />
            )}

            {/* Far Wing (behind body in flight) */}
            {isFlying && (
              <motion.path
                d="M37 26 C40 12, 49 7, 56 13 C52 19, 45 25, 39 28 Z"
                fill="url(#birdFarWing3D)"
                animate={{
                  rotate: [18, -24, 18],
                  scaleY: [0.85, 1, 0.85],
                }}
                transition={{
                  duration: 0.34,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ transformOrigin: "40px 26px" }}
              />
            )}

            {/* Layered 2.5D Tail Feathers (Rectrices) */}
            <motion.g
              animate={
                isFlying
                  ? { rotate: [-4, 5, -4] }
                  : { rotate: [0, 2.5, 0, -1.5, 0] }
              }
              transition={{
                duration: isFlying ? 0.45 : 3.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "24px 36px" }}
            >
              <path d="M25 34 L5 36.5 L4.5 40 L24 38.5 Z" fill="#6E2D16" />
              <path d="M25 36 L6.5 41.2 L7.5 44.5 L26 39.8 Z" fill="#461A0C" />
              <line x1="23" y1="36" x2="6" y2="38.5" stroke="#DDA379" strokeOpacity="0.38" strokeWidth="0.7" />
              <line x1="24" y1="38" x2="8" y2="42.5" stroke="#DDA379" strokeOpacity="0.22" strokeWidth="0.6" />
            </motion.g>

            {/* 2.5D Articulated Legs & Gripping Claws */}
            <g opacity={isFlying ? 0.16 : 1}>
              {/* Far leg */}
              <path
                d="M41 44 L39 51.5 M36 51.5 L42 51.5 M39 51.5 L37 53.2"
                stroke="#4D2112"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Near feathered thigh + tarsus + 3 toes */}
              <path d="M31.5 41.5 C32.8 45.5, 36.2 45.5, 37.5 41.5 Z" fill="#D49569" />
              <path
                d="M34.8 44.5 L33.2 51.8 M29.5 52 L37 52 M33.2 51.8 L31.2 53.5"
                stroke="#3A1A0E"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <line x1="34.4" y1="45" x2="33.2" y2="51" stroke="#E5B48D" strokeOpacity="0.45" strokeWidth="0.6" />
            </g>

            {/* 2.5D Volumetric Songbird Body + Head */}
            <path
              d="M22 36 C25 27, 34 21, 43 19 C47 13, 55 12, 60 16 C64 19, 64 25, 60 29 C57 36, 48 44, 37 45 C29 45, 24 41, 22 36 Z"
              fill="url(#birdBelly3D)"
            />

            {/* Soft Warm Amber Breast Blush */}
            <ellipse cx="48" cy="32" rx="10" ry="9" fill="url(#birdBreast3D)" />

            {/* Russet-Terracotta Crown, Nape & Mantle */}
            <path
              d="M23 35 C26 26, 35 20, 43 19 C46 13.5, 54 12, 59.5 15.8 C61 17, 62 19, 60 21 C56 21, 51 22, 48 25 C43 27, 33 32, 23 35 Z"
              fill="url(#birdCrown3D)"
            />

            {/* Subtle Sunlit Top-Crown Rim Highlight */}
            <path
              d="M44.5 17.5 C48.5 13.5, 54.5 13, 58.8 15.8"
              stroke="#FCE7CE"
              strokeOpacity="0.45"
              strokeWidth="1.1"
              strokeLinecap="round"
            />

            {/* Soft Cream Cheek / Auricular Patch */}
            <path
              d="M49 22 C53 20.5, 58 21.5, 59.5 24.5 C58.5 27.5, 53.5 28.5, 49.5 26.5 Z"
              fill="#FBEBD6"
              fillOpacity="0.86"
            />
            <path
              d="M50 24.5 C53 24, 55.5 25, 56 26.8"
              stroke="#A34824"
              strokeOpacity="0.4"
              strokeWidth="0.95"
              strokeLinecap="round"
            />

            {/* Fine Plumage Micro-Grain Overlay */}
            <rect
              x="20"
              y="10"
              width="46"
              height="38"
              filter="url(#featherGrain)"
              clipPath="url(#birdBodyClip)"
            />

            {/* 2.5D Conical Songbird Beak with Culmen Highlight & Nare */}
            <path d="M62 19.2 L72 21.6 L62 22.8 Z" fill="url(#birdBeakTop)" />
            <path d="M62 22.8 L69.5 22.4 L62 24.4 Z" fill="#8C4A12" />
            <line x1="62" y1="22.8" x2="70.5" y2="22.1" stroke="#3B1907" strokeWidth="0.65" />
            <circle cx="64.2" cy="20.6" r="0.55" fill="#5E2D0A" />

            {/* Glossy 2.5D Eye Sphere + Pale Eye-Ring + Studio Catchlight */}
            <circle cx="57.2" cy="19.6" r="2.8" fill="#F4C49B" fillOpacity="0.42" />
            <circle cx="57.2" cy="19.6" r="2.1" fill="url(#birdEye3D)" />
            <circle cx="57.8" cy="18.9" r="0.7" fill="#FFF8EE" />
            <circle cx="56.5" cy="20.2" r="0.35" fill="#E99A37" fillOpacity="0.55" />

            {/* Cast Shadow Under Wing onto Flank */}
            {!isFlying && (
              <path
                d="M22 38.5 C27 39.5, 36 39.5, 45 33.5"
                stroke="#4F1E0E"
                strokeOpacity="0.35"
                strokeWidth="2.2"
                strokeLinecap="round"
                filter="url(#birdSoftBlur)"
              />
            )}

            {/* Near Wing: 2.5D Overlapping Flight Feathers vs. Folded Coverts */}
            {isFlying ? (
              <motion.g
                animate={{
                  rotate: [-26, 20, -26],
                  scaleY: [1, 0.72, 1],
                }}
                transition={{
                  duration: 0.34,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ transformOrigin: "40px 28px" }}
              >
                {/* Overlapping Primary Feathers */}
                <path d="M26 24 L15 15 L21 26 Z" fill="url(#birdPrimary3D)" />
                <path d="M29 21 L19 11 L25 23 Z" fill="url(#birdPrimary3D)" />
                <path d="M33 19 L25 9 L30 21 Z" fill="url(#birdPrimary3D)" />
                {/* Sculpted Wing Coverts */}
                <path
                  d="M24 32 C21 21, 31 11, 46 20 C42 26, 35 31, 24 32 Z"
                  fill="url(#birdWing3D)"
                />
                {/* Wing-Bow Sunlit Highlight & Wing Bar */}
                <path
                  d="M29 25.5 C33 22, 38 21, 43 22.5"
                  stroke="#F7D2AE"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </motion.g>
            ) : (
              <g>
                {/* Folded Greater & Median Coverts */}
                <path
                  d="M19 38.5 C24 28.5, 38 23.5, 47 29 C44 35.5, 34 39.5, 19 38.5 Z"
                  fill="url(#birdWing3D)"
                />
                {/* Sunlit Wing-Bar */}
                <path
                  d="M31 29.5 C35.5 27.8, 41 27.8, 44.5 29.5"
                  stroke="#F7D2AE"
                  strokeOpacity="0.62"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
                {/* Layered Primary Tips */}
                <path d="M22 36.2 L35 33.2 M25 37.4 L38 34.8" stroke="#3A1509" strokeOpacity="0.52" strokeWidth="0.9" strokeLinecap="round" />
              </g>
            )}
          </motion.svg>
        </div>
      </motion.div>
    </div>
  );
};
