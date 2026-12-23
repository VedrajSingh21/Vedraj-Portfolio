import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface IntroSequenceProps {
  onComplete: () => void;
}

const ROW_1 = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
const ROW_2 = ["A", "S", "D", "F", "G", "H", "J", "K", "L"];
const ROW_3 = ["Z", "X", "C", "V", "B", "N", "M"];

export const IntroSequence: React.FC<IntroSequenceProps> = ({ onComplete }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const cameraRigRef = useRef<HTMLDivElement>(null);
  const screenBezelRef = useRef<HTMLDivElement>(null);
  const crtGlassRef = useRef<HTMLDivElement>(null);
  const lampBeamRef = useRef<HTMLDivElement>(null);
  const keyVRef = useRef<HTMLButtonElement>(null);
  const keyERef = useRef<HTMLButtonElement>(null);
  const keyDRef = useRef<HTMLButtonElement>(null);

  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [typedScreenText, setTypedScreenText] = useState<string>("VED");
  const [showSubtitle, setShowSubtitle] = useState<boolean>(false);
  const [bootReady, setBootReady] = useState<boolean>(false);

  // Allow Escape key to skip intro immediately
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onComplete();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onComplete]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    // Safety net: the decorative intro must never block the site if a frame stalls.
    const deadline = window.setTimeout(onComplete, 4200);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: onComplete,
      }).timeScale(1.55);

      // Start camera tight & low over the angled 3D mechanical keyboard
      tl.set(cameraRigRef.current, {
        y: "-32vh",
        scale: 1.26,
        transformOrigin: "50% 78%",
      });

      tl.set(crtGlassRef.current, {
        scaleY: 0.04,
        scaleX: 0.65,
        opacity: 0.3,
      });

      // Step 1: Tactile keystrokes "V" -> "E" -> "D" with subtle camera micro-recoil
      tl.call(() => setActiveKey("V"), [], "+=0.22")
        .to(keyVRef.current, { y: 4.5, duration: 0.08, ease: "power3.out" })
        .to(
          cameraRigRef.current,
          { y: "-31.5vh", duration: 0.08, ease: "power2.out" },
          "<"
        )
        .to(keyVRef.current, { y: 0, duration: 0.12, ease: "power2.inOut" })
        .to(
          cameraRigRef.current,
          { y: "-32vh", duration: 0.12, ease: "power2.inOut" },
          "<"
        )
        .call(() => setActiveKey(null))

        .call(() => setActiveKey("E"), [], "+=0.09")
        .to(keyERef.current, { y: 4.5, duration: 0.08, ease: "power3.out" })
        .to(
          cameraRigRef.current,
          { y: "-31.5vh", duration: 0.08, ease: "power2.out" },
          "<"
        )
        .to(keyERef.current, { y: 0, duration: 0.12, ease: "power2.inOut" })
        .to(
          cameraRigRef.current,
          { y: "-32vh", duration: 0.12, ease: "power2.inOut" },
          "<"
        )
        .call(() => setActiveKey(null))

        .call(() => setActiveKey("D"), [], "+=0.09")
        .to(keyDRef.current, { y: 4.5, duration: 0.08, ease: "power3.out" })
        .to(
          cameraRigRef.current,
          { y: "-31.5vh", duration: 0.08, ease: "power2.out" },
          "<"
        )
        .to(keyDRef.current, { y: 0, duration: 0.12, ease: "power2.inOut" })
        .call(() => setActiveKey(null))

        // Step 2: Cinematic camera pan up to the desk monitor + CRT power-on expand
        .to(
          cameraRigRef.current,
          {
            y: "11vh",
            scale: 1.03,
            duration: 0.92,
            ease: "power3.inOut",
          },
          "+=0.12"
        )
        .to(
          crtGlassRef.current,
          {
            scaleY: 1,
            scaleX: 1,
            opacity: 1,
            duration: 0.34,
            ease: "expo.out",
          },
          "-=0.45"
        )
        .to(
          lampBeamRef.current,
          {
            opacity: 1,
            duration: 0.65,
            ease: "power2.out",
          },
          "-=0.3"
        )
        .call(() => setBootReady(true))

        // Step 3: Complete "VED" -> "VEDRAJ" on the glowing glass screen
        .call(() => setTypedScreenText("VEDR"), [], "+=0.12")
        .call(() => setTypedScreenText("VEDRA"), [], "+=0.15")
        .call(() => setTypedScreenText("VEDRAJ"), [], "+=0.15")
        .call(() => setShowSubtitle(true), [], "+=0.14")

        // Step 4: Push forward *into* the glowing monitor to enter the portfolio
        .to(
          cameraRigRef.current,
          {
            scale: 1.18,
            y: "16vh",
            duration: 0.68,
            ease: "power3.in",
          },
          "+=0.55"
        )
        .to(
          overlayRef.current,
          {
            opacity: 0,
            duration: 0.55,
            ease: "power2.inOut",
          },
          "-=0.45"
        );
    }, overlayRef);

    return () => {
      window.clearTimeout(deadline);
      ctx.revert();
    };
  }, [onComplete]);

  const getKeyRef = (letter: string) => {
    if (letter === "V") return keyVRef;
    if (letter === "E") return keyERef;
    if (letter === "D") return keyDRef;
    return undefined;
  };

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-label="Portfolio intro animation"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#1D0C06] text-cream"
    >
      {/* Warm Desk Studio Backdrop + Desk Lamp Key Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 38% 28%, rgba(233,154,55,0.22) 0%, rgba(113,53,31,0.3) 38%, rgba(24,10,5,0.98) 78%)",
        }}
      />

      {/* Sweeping Warm Desk Lamp Light Cone */}
      <div
        ref={lampBeamRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[120%] w-[75%] opacity-0"
        style={{
          background:
            "linear-gradient(125deg, rgba(248,228,197,0.12) 0%, rgba(233,154,55,0.06) 35%, transparent 70%)",
          transform: "rotate(-10deg)",
        }}
      />

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute top-5 right-5 z-20 cursor-pointer rounded-full border border-peach/30 bg-chocolate/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-cream/90 backdrop-blur-xs transition-all hover:border-amber hover:bg-burnt-orange hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber sm:top-6 sm:right-6"
      >
        Skip Intro →
      </button>

      {/* Camera Rig with 3D Perspective */}
      <div
        ref={cameraRigRef}
        style={{ perspective: "1200px" }}
        className="relative z-10 flex w-full max-w-3xl flex-col items-center gap-6 px-4 will-change-transform sm:gap-9 sm:px-6"
      >
        {/* TOP: 2.5D Studio Monitor with CRT Power-On Glass */}
        <div
          ref={screenBezelRef}
          style={{ transform: "rotateX(-4deg)" }}
          className="w-full max-w-2xl rounded-[24px] border border-peach/20 bg-gradient-to-b from-[#552919] via-[#2C140C] to-[#160804] p-2.5 shadow-[0_32px_80px_rgba(0,0,0,0.68),inset_0_1px_1px_rgba(248,228,197,0.24)] sm:p-3.5"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[15px] border border-[#0E0502] bg-[#0F0603] shadow-[inset_0_8px_22px_rgba(0,0,0,0.8)]">
            {/* CRT Glass Surface (Expands on Power-On) */}
            <div
              ref={crtGlassRef}
              className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#2B140C] via-[#1C0C07] to-[#110603] p-5 sm:p-8"
            >
              {/* Subtle Scanlines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, transparent 0px, transparent 3px, rgba(0,0,0,0.45) 4px)",
                }}
              />

              {/* Soft Curved Studio Glass Reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(125deg, rgba(255,245,230,0.11) 0%, rgba(248,228,197,0.03) 34%, transparent 56%)",
                }}
              />

              {/* Editor Top Bar */}
              <div className="relative z-10 flex items-center justify-between border-b border-peach/15 pb-2.5 sm:pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-burnt-orange shadow-[0_0_8px_rgba(201,77,32,0.65)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber shadow-[0_0_8px_rgba(233,154,55,0.5)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-golden/80" />
                </div>
                <span className="font-mono text-[10px] text-peach/65 sm:text-xs">
                  vedraj-studio.tsx
                </span>
              </div>

              {/* Center Typed Name: VED -> VEDRAJ + Subtle Photo Hint */}
              <div className="relative z-10 my-auto flex flex-col items-center text-center">
                <div className="relative mb-2.5 sm:mb-3">
                  <img
                    src="/vedraj-photo.jpg"
                    alt="Vedraj Singh"
                    className="h-12 w-12 rounded-full border-2 border-amber/75 object-cover object-top shadow-[0_0_20px_rgba(233,154,55,0.35)] sm:h-15 sm:w-15"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-[#1C0C07] bg-amber shadow-[0_0_8px_rgba(233,154,55,0.85)]"
                  />
                </div>

                <span
                  className={[
                    "mb-1.5 font-mono text-[10px] tracking-[0.2em] text-amber/80 uppercase transition-opacity duration-300 sm:text-[11px]",
                    bootReady ? "opacity-100" : "opacity-0",
                  ].join(" ")}
                >
                  &gt; studio.init(&quot;vedraj&quot;)
                </span>

                <div className="font-serif text-4xl font-black tracking-[0.06em] text-cream drop-shadow-[0_0_22px_rgba(233,154,55,0.28)] sm:text-7xl">
                  <span>{typedScreenText.slice(0, 3)}</span>
                  <span className="text-amber">{typedScreenText.slice(3)}</span>
                  <span className="ml-1 inline-block h-[0.82em] w-[4px] translate-y-1 animate-pulse bg-burnt-orange align-baseline" />
                </div>

                <p
                  className={[
                    "mt-3 font-sans text-xs font-medium tracking-wide text-peach/90 transition-all duration-500 sm:mt-4 sm:text-base",
                    showSubtitle
                      ? "translate-y-0 opacity-100"
                      : "translate-y-2 opacity-0",
                  ].join(" ")}
                >
                  BCA Student | Aspiring Applied AI Engineer
                </p>
              </div>

              {/* Editor Status Footer */}
              <div className="relative z-10 flex items-center justify-between text-[10px] font-medium text-peach/50 sm:text-[11px]">
                <span>LN 1, COL {typedScreenText.length + 1}</span>
                <span>UTF-8 · TypeScript</span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM: 3D-Angled Molded Mechanical Keyboard */}
        <div
          style={{ transform: "rotateX(16deg)" }}
          className="relative w-full max-w-2xl rounded-[22px] border border-peach/20 bg-gradient-to-b from-[#92492B] via-[#6B321C] to-[#3E1A0E] p-3 shadow-[0_32px_65px_rgba(0,0,0,0.65),inset_0_1.5px_1px_rgba(248,228,197,0.3)] sm:p-5"
        >
          {/* Recessed Aluminum/Bakelite Switch Plate */}
          <div className="rounded-xl border border-[#240D06]/80 bg-[#2F1309] p-2.5 shadow-[inset_0_6px_14px_rgba(0,0,0,0.6)] sm:p-3.5">
            <div className="flex flex-col items-center gap-1.5 sm:gap-2">
              {[ROW_1, ROW_2, ROW_3].map((row, rowIdx) => (
                <div
                  key={rowIdx}
                  className="flex justify-center gap-1 sm:gap-2"
                >
                  {row.map((letter) => {
                    const isActive = activeKey === letter;
                    const isTargetKey =
                      letter === "V" || letter === "E" || letter === "D";
                    return (
                      <button
                        key={letter}
                        ref={getKeyRef(letter)}
                        type="button"
                        tabIndex={-1}
                        aria-hidden="true"
                        className={[
                          "relative flex h-9 w-[27px] items-center justify-center rounded-[7px] border-b-[5px] text-[11px] font-bold transition-colors sm:h-12 sm:w-12 sm:rounded-lg sm:border-b-[6px] sm:text-sm",
                          isActive
                            ? "border-[#7A2A10] bg-burnt-orange text-cream shadow-[0_0_26px_rgba(233,154,55,0.85),0_0_8px_rgba(201,77,32,0.9)]"
                            : isTargetKey
                              ? "border-[#C47C4E] bg-gradient-to-b from-[#FFF5E4] to-[#F4D8B3] text-burnt-orange shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]"
                              : "border-[#B96A42] bg-gradient-to-b from-[#FBF0DC] to-[#ECD0AA] text-chocolate shadow-[inset_0_1px_0_rgba(255,255,255,0.55)]",
                        ].join(" ")}
                      >
                        {letter}
                      </button>
                    );
                  })}
                </div>
              ))}

              {/* Sculpted Spacebar */}
              <div className="mt-1 h-8 w-44 rounded-[7px] border-b-[5px] border-[#B96A42] bg-gradient-to-b from-[#F6D5AE] to-[#E2B27D] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] sm:h-9 sm:w-72 sm:rounded-lg sm:border-b-[6px]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
