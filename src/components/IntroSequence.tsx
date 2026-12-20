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
  const keyVRef = useRef<HTMLButtonElement>(null);
  const keyERef = useRef<HTMLButtonElement>(null);
  const keyDRef = useRef<HTMLButtonElement>(null);

  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [typedScreenText, setTypedScreenText] = useState<string>("VED");
  const [showSubtitle, setShowSubtitle] = useState<boolean>(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      // Start camera focused tightly on the keyboard (bottom half of the rig)
      tl.set(cameraRigRef.current, {
        y: "-36vh",
        scale: 1.28,
        transformOrigin: "50% 78%",
      });

      // Step 1: Type "V", "E", "D" on the keyboard
      tl.call(() => setActiveKey("V"), [], "+=0.35")
        .to(keyVRef.current, { y: 4, duration: 0.11, ease: "power2.out" })
        .to(keyVRef.current, { y: 0, duration: 0.14, ease: "power2.in" })
        .call(() => setActiveKey(null))

        .call(() => setActiveKey("E"), [], "+=0.14")
        .to(keyERef.current, { y: 4, duration: 0.11, ease: "power2.out" })
        .to(keyERef.current, { y: 0, duration: 0.14, ease: "power2.in" })
        .call(() => setActiveKey(null))

        .call(() => setActiveKey("D"), [], "+=0.14")
        .to(keyDRef.current, { y: 4, duration: 0.11, ease: "power2.out" })
        .to(keyDRef.current, { y: 0, duration: 0.14, ease: "power2.in" })
        .call(() => setActiveKey(null))

        // Step 2: Camera pans up & tilts onto the laptop screen where "VED" is already written
        .to(
          cameraRigRef.current,
          {
            y: "14vh",
            scale: 1.02,
            duration: 1.15,
            ease: "power3.inOut",
          },
          "+=0.22"
        )

        // Step 3: Type "R", "A", "J" on the screen
        .call(() => setTypedScreenText("VEDR"), [], "+=0.15")
        .call(() => setTypedScreenText("VEDRA"), [], "+=0.22")
        .call(() => setTypedScreenText("VEDRAJ"), [], "+=0.22")
        .call(() => setShowSubtitle(true), [], "+=0.22")

        // Step 4: Smoothly enter the website
        .to(
          overlayRef.current,
          {
            opacity: 0,
            scale: 1.03,
            duration: 0.75,
            ease: "power2.inOut",
          },
          "+=0.65"
        );
    }, overlayRef);

    return () => ctx.revert();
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
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#2D150D] text-cream"
    >
      {/* Warm ambient studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(233,154,55,0.22) 0%, rgba(58,29,19,0.92) 72%)",
        }}
      />

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute top-6 right-6 z-20 cursor-pointer rounded-full border border-peach/35 bg-chocolate/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-cream/90 transition-colors hover:border-amber hover:bg-burnt-orange hover:text-cream"
      >
        Skip Intro →
      </button>

      {/* Camera Rig containing both Screen (top) and Keyboard (bottom) */}
      <div
        ref={cameraRigRef}
        className="relative z-10 flex w-full max-w-3xl flex-col items-center gap-12 px-6 will-change-transform"
      >
        {/* TOP: Laptop Screen */}
        <div className="w-full max-w-2xl rounded-2xl border-[3px] border-rust bg-[#1F0E09] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-peach/20 bg-gradient-to-br from-[#3A1D13] via-[#2B140C] to-[#1E0D07] p-6 sm:p-10">
            {/* Warm editor top bar */}
            <div className="flex items-center justify-between border-b border-peach/15 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-burnt-orange" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber" />
                <span className="h-2.5 w-2.5 rounded-full bg-golden/75" />
              </div>
              <span className="font-mono text-xs text-peach/65">
                vedraj-studio.tsx
              </span>
            </div>

            {/* Center Typed Name: VED -> VEDRAJ */}
            <div className="my-auto flex flex-col items-center text-center">
              <div className="font-serif text-5xl font-black tracking-[0.06em] text-cream sm:text-7xl">
                <span>{typedScreenText.slice(0, 3)}</span>
                <span className="text-amber">{typedScreenText.slice(3)}</span>
                <span className="ml-1 inline-block h-[0.85em] w-[4px] translate-y-1 animate-pulse bg-burnt-orange align-baseline" />
              </div>

              <p
                className={[
                  "mt-4 font-sans text-sm tracking-wide text-peach/85 transition-opacity duration-500 sm:text-base",
                  showSubtitle ? "opacity-100" : "opacity-0",
                ].join(" ")}
              >
                Aspiring Software &amp; Applied AI Developer
              </p>
            </div>

            <div className="flex items-center justify-between text-[11px] font-medium text-peach/50">
              <span>LN 1, COL {typedScreenText.length + 1}</span>
              <span>UTF-8 · TypeScript</span>
            </div>
          </div>
        </div>

        {/* BOTTOM: Mechanical Keyboard Close-up */}
        <div className="relative w-full max-w-2xl rounded-2xl border-[3px] border-chocolate bg-[#71351F] p-4 shadow-[0_22px_50px_rgba(0,0,0,0.45)] sm:p-5">
          <div className="flex flex-col items-center gap-2">
            {[ROW_1, ROW_2, ROW_3].map((row, rowIdx) => (
              <div key={rowIdx} className="flex justify-center gap-1.5 sm:gap-2">
                {row.map((letter) => {
                  const isActive = activeKey === letter;
                  return (
                    <button
                      key={letter}
                      ref={getKeyRef(letter)}
                      type="button"
                      tabIndex={-1}
                      aria-hidden="true"
                      className={[
                        "flex h-10 w-8 items-center justify-center rounded-lg border-b-4 text-xs font-bold transition-colors sm:h-12 sm:w-12 sm:text-sm",
                        isActive
                          ? "border-rust bg-burnt-orange text-cream shadow-[0_0_20px_rgba(233,154,55,0.65)]"
                          : "border-[#B95B35] bg-cream text-chocolate shadow-sm",
                      ].join(" ")}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            ))}

            {/* Spacebar */}
            <div className="mt-1 h-9 w-56 rounded-lg border-b-4 border-[#B95B35] bg-peach/90 sm:w-72" />
          </div>
        </div>
      </div>
    </div>
  );
};
