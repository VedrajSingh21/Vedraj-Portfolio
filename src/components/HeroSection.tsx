import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "./Navbar";
import { HeroHeadline } from "./HeroHeadline";
import { HeroActions } from "./HeroActions";
import { BackgroundTypography } from "./BackgroundTypography";
import { DecorativeElements } from "./DecorativeElements";
import {
  ChairBackrest,
  DeveloperIllustration,
} from "./DeveloperIllustration";
import { WorkspaceElements } from "./WorkspaceElements";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  activeSection: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ activeSection }) => {
  const [characterInForeground, setCharacterInForeground] =
    useState<boolean>(false);

  const heroRef = useRef<HTMLElement>(null);
  const bgShapesRef = useRef<HTMLDivElement>(null);
  const resourcefulRef = useRef<HTMLDivElement>(null);
  const workspaceRef = useRef<HTMLDivElement>(null);
  const chairRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (bgShapesRef.current) {
        gsap.to(bgShapesRef.current, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (resourcefulRef.current) {
        gsap.to(resourcefulRef.current, {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (workspaceRef.current) {
        gsap.to(workspaceRef.current, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      aria-label="Vedraj Singh Portfolio Hero"
      className="hero-backdrop relative flex h-screen max-h-[1120px] min-h-[680px] w-full flex-col items-center overflow-x-clip"
    >
      {/* LAYER 1: Warm Textured Parchment Background & Sunlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        <div className="sunlight-beam absolute -top-[18%] -left-[12%] h-[120%] w-[68%]" />
        <div className="ambient-glow absolute bottom-[8%] left-1/2 h-[45%] w-[60%] -translate-x-1/2" />
        <svg
          className="absolute inset-0 h-full w-full opacity-78 mix-blend-multiply"
          width="100%"
          height="100%"
        >
          <filter id="parchment-noise">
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
                      0 0 0 0.065 0"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#parchment-noise)" />
        </svg>
      </div>

      {/* LAYER 2: Organic Corner Shapes & Torn Paper Cutouts */}
      <div
        ref={bgShapesRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden will-change-transform"
      >
        <svg
          className="absolute top-0 left-0 w-[clamp(240px,24vw,460px)] drop-shadow-[0_8px_18px_rgba(113,53,31,0.08)]"
          viewBox="0 0 520 420"
          fill="none"
        >
          <path
            d="M-30,-20 L370,-20 C340,48 395,95 315,152 C245,202 275,265 182,292 C102,315 55,375 -30,360 Z"
            fill="#F4C49B"
            opacity="0.62"
          />
          <path
            d="M-20,-20 L235,-20 C215,38 240,84 176,125 C115,165 130,210 64,238 C16,258 -10,275 -20,270 Z"
            fill="#B95B35"
            opacity="0.22"
          />
        </svg>

        <svg
          className="absolute top-0 right-0 w-[clamp(220px,22vw,430px)] drop-shadow-[0_8px_18px_rgba(113,53,31,0.08)]"
          viewBox="0 0 480 420"
          fill="none"
        >
          <path
            d="M510,-20 L130,-20 C165,45 110,115 190,170 C268,224 252,295 340,322 C412,344 468,382 510,365 Z"
            fill="#F4C49B"
            opacity="0.54"
          />
          <path
            d="M500,-20 L285,-20 C310,42 290,92 355,134 C412,170 432,225 500,248 Z"
            fill="#C94D20"
            opacity="0.18"
          />
        </svg>

        <svg
          className="absolute bottom-0 left-0 w-[clamp(260px,27vw,520px)] drop-shadow-[0_8px_18px_rgba(113,53,31,0.08)]"
          viewBox="0 0 560 360"
          fill="none"
        >
          <path
            d="M-30,380 L-30,65 C35,88 78,52 132,96 C188,142 212,124 268,175 C325,228 385,205 445,270 C482,310 510,348 530,380 Z"
            fill="#B95B35"
            opacity="0.24"
          />
          <path
            d="M-20,380 L-20,170 C42,195 95,168 148,214 C205,264 255,252 325,310 C355,335 375,360 392,380 Z"
            fill="#E6B45D"
            opacity="0.28"
          />
        </svg>

        <svg
          className="absolute right-0 bottom-0 w-[clamp(260px,28vw,540px)] drop-shadow-[0_8px_18px_rgba(113,53,31,0.08)]"
          viewBox="0 0 580 360"
          fill="none"
        >
          <path
            d="M600,380 L600,55 C520,76 475,130 408,148 C340,166 298,218 225,244 C158,268 110,320 68,380 Z"
            fill="#C94D20"
            opacity="0.2"
          />
          <path
            d="M600,380 L600,155 C532,175 492,222 422,240 C358,256 305,305 245,380 Z"
            fill="#F4C49B"
            opacity="0.58"
          />
        </svg>

        <svg
          className="absolute bottom-0 left-0 h-[clamp(140px,21vh,230px)] w-full drop-shadow-[0_-4px_12px_rgba(113,53,31,0.07)]"
          viewBox="0 0 1920 260"
          preserveAspectRatio="none"
        >
          <path
            d="M0,78 L75,66 L142,81 L225,62 L310,75 L402,58 L496,72 L592,55 L688,69 L790,54 L895,70 L995,56 L1098,72 L1200,57 L1305,74 L1412,59 L1518,76 L1625,61 L1735,77 L1838,63 L1920,74 L1920,260 L0,260 Z"
            fill="#F4C49B"
            opacity="0.34"
          />
        </svg>
      </div>

      {/* NAVIGATION BAR */}
      <Navbar activeSection={activeSection} />

      {/* UPPER-MIDDLE EDITORIAL COPY */}
      <div className="relative z-[15] mt-[clamp(8px,1.6vh,24px)] flex max-w-[820px] flex-col items-center px-6">
        <HeroHeadline />
        <HeroActions />
      </div>

      {/* LAYER 3: OVERSIZED "Resourceful" TYPOGRAPHY */}
      <BackgroundTypography innerRef={resourcefulRef} />

      {/* LAYER 4: HANDWRITTEN NOTES, PHOTO & DOODLES */}
      <DecorativeElements />

      {/* DEDICATED LAYERED CHARACTER & WORKSPACE STAGE (No clipping, dynamic stacking) */}
      <div
        ref={workspaceRef}
        aria-label="Illustrated developer workspace"
        className="pointer-events-none absolute bottom-0 left-1/2 z-[5] h-[clamp(240px,41vh,475px)] w-[min(98vw,1280px)] -translate-x-1/2 overflow-visible will-change-transform md:w-[min(94vw,1280px)]"
      >
        {/* LAYER A (z-5): Chair Backrest (always behind character and desk) */}
        <svg
          className="absolute inset-0 z-[5] h-full w-full overflow-visible"
          viewBox="0 -40 1280 560"
          preserveAspectRatio="xMidYMax meet"
          fill="none"
          aria-hidden="true"
        >
          <ChairBackrest chairRef={chairRef} />
        </svg>

        {/* LAYER B (z-6 when seated behind desk, z-8 when standing/walking in foreground) */}
        <svg
          className={[
            "absolute inset-0 h-full w-full overflow-visible",
            characterInForeground ? "z-[8]" : "z-[6]",
          ].join(" ")}
          viewBox="0 -40 1280 560"
          preserveAspectRatio="xMidYMax meet"
          fill="none"
          role="img"
          aria-label="Animated developer character working at the laptop, taking notes, standing up, walking, and discovering a solution"
        >
          <DeveloperIllustration
            chairRef={chairRef}
            onForegroundChange={setCharacterInForeground}
          />
        </svg>

        {/* LAYER C (z-7): Wooden Desk, Laptop & Workspace Objects */}
        <svg
          className="absolute inset-0 z-[7] h-full w-full overflow-visible"
          viewBox="0 -40 1280 560"
          preserveAspectRatio="xMidYMax meet"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="lampLightGrad"
              x1="365"
              y1="125"
              x2="555"
              y2="380"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#E6B45D" stopOpacity="0.52" />
              <stop offset="65%" stopColor="#E99A37" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#F8E4C5" stopOpacity="0" />
            </linearGradient>

            <linearGradient
              id="screenGlow"
              x1="640"
              y1="220"
              x2="640"
              y2="355"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#F8E4C5" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#E99A37" stopOpacity="0" />
            </linearGradient>

            <linearGradient
              id="woodTop"
              x1="150"
              y1="368"
              x2="1130"
              y2="368"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#B95B35" />
              <stop offset="50%" stopColor="#9B4A27" />
              <stop offset="100%" stopColor="#873F21" />
            </linearGradient>

            <linearGradient
              id="woodFront"
              x1="150"
              y1="386"
              x2="1130"
              y2="416"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#71351F" />
              <stop offset="100%" stopColor="#582817" />
            </linearGradient>
          </defs>

          <WorkspaceElements />
        </svg>
      </div>
    </section>
  );
};
