import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "motion/react";
import { useMotionEnabled } from "../motionPolicy";

export type CharacterStoryState =
  | "working"
  | "reachingNotebook"
  | "writing"
  | "thinking"
  | "standing"
  | "walking"
  | "breakthrough";

interface DeveloperIllustrationProps {
  chairRef: React.RefObject<SVGGElement | null>;
  onForegroundChange?: (inForeground: boolean) => void;
}

export const ChairBackrest: React.FC<{
  chairRef: React.RefObject<SVGGElement | null>;
}> = ({ chairRef }) => (
  <g ref={chairRef} id="chair-backrest">
    <path
      d="M542 228 C542 186, 572 164, 640 164 C708 164, 738 186, 738 228 L744 368 L536 368 Z"
      fill="#71351F"
      stroke="#3A1D13"
      strokeWidth="3"
    />
    <path
      d="M558 232 C558 198, 582 178, 640 178 C698 178, 722 198, 722 232 L726 356 L554 356 Z"
      fill="#8D4529"
      opacity="0.7"
    />
  </g>
);

export const DeveloperIllustration: React.FC<DeveloperIllustrationProps> = ({
  chairRef,
  onForegroundChange,
}) => {
  const motionEnabled = useMotionEnabled();
  const [storyState, setStoryState] = useState<CharacterStoryState>("working");

  const rootRef = useRef<SVGGElement>(null);
  const characterRigRef = useRef<SVGGElement>(null);
  const torsoRef = useRef<SVGGElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const eyesRef = useRef<SVGGElement>(null);

  // Hierarchical Left Arm: Upper -> Forearm -> Hand
  const leftUpperArmRef = useRef<SVGGElement>(null);
  const leftForearmRef = useRef<SVGGElement>(null);

  // Hierarchical Right Arm: Upper -> Forearm -> Hand
  const rightUpperArmRef = useRef<SVGGElement>(null);
  const rightForearmRef = useRef<SVGGElement>(null);

  // Articulated Athletic Legs
  const leftLegRef = useRef<SVGGElement>(null);
  const rightLegRef = useRef<SVGGElement>(null);

  // Separate Animated Desk Props (always physically grounded, never teleporting)
  const notebookClosedRef = useRef<SVGGElement>(null);
  const notebookOpenRef = useRef<SVGGElement>(null);
  const pageTurnRef = useRef<SVGPathElement>(null);
  const penRef = useRef<SVGGElement>(null);
  const lightbulbRef = useRef<SVGGElement>(null);

  useEffect(() => {
    let observer: IntersectionObserver | undefined;
    let visibilityListener: (() => void) | undefined;
    const ctx = gsap.context(() => {
      // Resting desk positions beside the laptop, bottom edge flush with desk top (y=368)
      gsap.set(notebookClosedRef.current, {
        x: 752,
        y: 352,
        rotate: 0,
        opacity: 1,
        svgOrigin: "778 360",
      });
      gsap.set(notebookOpenRef.current, {
        x: 568,
        y: 300,
        opacity: 0,
        scale: 0.92,
        svgOrigin: "604 324",
      });
      // Pen rests flat horizontally on the desk right beside the notebook (y=361..367)
      gsap.set(penRef.current, {
        x: 762,
        y: 361,
        rotate: -4,
        opacity: 1,
        transformOrigin: "center center",
      });
      gsap.set(lightbulbRef.current, {
        opacity: 0,
        scale: 0.65,
        y: 8,
        svgOrigin: "640 32",
      });

      if (!motionEnabled) {
        setStoryState("working");
        onForegroundChange?.(false);
        return;
      }
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.15 });
      // The complete character story remains intact, but pauses when it is not visible.
      let inView = true;
      const syncPlayback = () => tl.paused(!inView || document.hidden);
      observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        syncPlayback();
      }, { threshold: 0.05 });
      if (rootRef.current) observer.observe(rootRef.current);
      visibilityListener = syncPlayback;
      document.addEventListener("visibilitychange", syncPlayback);

      // =========================================================
      // STATE 1: WORKING AT THE DESK (0s -> 5.0s)
      // =========================================================
      tl.call(() => {
        setStoryState("working");
        onForegroundChange?.(false);
      })
        .to(characterRigRef.current, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
        })
        .to(
          chairRef.current,
          { x: 0, y: 0, duration: 0.5, ease: "power2.out" },
          "<"
        )
        .to(
          headRef.current,
          {
            rotate: 1.5,
            y: 1.5,
            duration: 0.45,
            ease: "power2.out",
            svgOrigin: "640 228",
          },
          "<"
        )
        .to(
          leftUpperArmRef.current,
          { rotate: 0, duration: 0.4, svgOrigin: "560 278" },
          "<"
        )
        .to(
          rightUpperArmRef.current,
          { rotate: 0, duration: 0.4, svgOrigin: "720 278" },
          "<"
        )
        .to(
          leftForearmRef.current,
          { rotate: 0, duration: 0.4, svgOrigin: "540 326" },
          "<"
        )
        .to(
          rightForearmRef.current,
          { rotate: 0, duration: 0.4, svgOrigin: "740 326" },
          "<"
        )
        // Convincing alternating typing + mouse nudge + brief pause
        .to(
          leftForearmRef.current,
          {
            rotate: -4.5,
            duration: 0.14,
            repeat: 13,
            yoyo: true,
            ease: "sine.inOut",
            svgOrigin: "540 326",
          },
          0.5
        )
        .to(
          rightForearmRef.current,
          {
            rotate: 4.5,
            duration: 0.15,
            repeat: 12,
            yoyo: true,
            ease: "sine.inOut",
            svgOrigin: "740 326",
          },
          0.58
        )
        .to(
          rightUpperArmRef.current,
          { rotate: -6, duration: 0.35, ease: "sine.inOut", svgOrigin: "720 278" },
          2.6
        )
        .to(
          rightUpperArmRef.current,
          { rotate: 0, duration: 0.35, ease: "sine.inOut", svgOrigin: "720 278" },
          3.2
        )
        .to(eyesRef.current, { x: 1.5, duration: 0.4 }, 3.8)
        .to(eyesRef.current, { x: 0, duration: 0.4 }, 4.5);

      // =========================================================
      // STATE 2: REACHING & TAKING NOTEBOOK + PEN FROM DESK (5.0s -> 7.0s)
      // =========================================================
      tl.call(() => setStoryState("reachingNotebook"), [], 5.0)
        .to(
          headRef.current,
          {
            rotate: 5,
            y: 2,
            duration: 0.45,
            ease: "power2.inOut",
            svgOrigin: "640 228",
          },
          5.0
        )
        .to(eyesRef.current, { x: 2.2, y: 1.2, duration: 0.4 }, 5.0)
        // Right arm reaches to notebook on desk (752, 344)
        .to(
          rightUpperArmRef.current,
          { rotate: -24, duration: 0.5, ease: "power2.out", svgOrigin: "720 278" },
          5.05
        )
        .to(
          rightForearmRef.current,
          { rotate: 18, duration: 0.5, ease: "power2.out", svgOrigin: "740 326" },
          5.05
        )
        // Pick up closed notebook & move smoothly to center hands
        .to(
          notebookClosedRef.current,
          { x: 604, y: 312, rotate: -6, duration: 0.65, ease: "power2.inOut" },
          5.6
        )
        .to(
          rightUpperArmRef.current,
          { rotate: -8, duration: 0.55, ease: "power2.inOut", svgOrigin: "720 278" },
          5.7
        )
        // Open notebook in left hand, then pick up pen from desk into right hand
        .to(notebookClosedRef.current, { opacity: 0, duration: 0.18 }, 6.3)
        .to(
          notebookOpenRef.current,
          { opacity: 1, scale: 1, duration: 0.32, ease: "back.out(1.4)" },
          6.35
        )
        .to(
          leftUpperArmRef.current,
          { rotate: 12, duration: 0.4, ease: "power2.out", svgOrigin: "560 278" },
          6.3
        )
        .to(
          leftForearmRef.current,
          { rotate: -10, duration: 0.4, ease: "power2.out", svgOrigin: "540 326" },
          6.3
        )
        .to(
          penRef.current,
          { x: 616, y: 314, rotate: -58, duration: 0.45, ease: "power2.out" },
          6.45
        );

      // =========================================================
      // STATE 3: WRITING NOTES (7.0s -> 11.0s)
      // =========================================================
      tl.call(() => setStoryState("writing"), [], 7.0)
        .to(
          headRef.current,
          {
            rotate: -3,
            y: 4,
            duration: 0.4,
            ease: "power2.inOut",
            svgOrigin: "640 228",
          },
          7.0
        )
        .to(eyesRef.current, { x: -1, y: 2, duration: 0.35 }, 7.0)
        .to(
          rightForearmRef.current,
          { rotate: 26, duration: 0.35, ease: "power2.out", svgOrigin: "740 326" },
          7.0
        )
        .to(
          rightForearmRef.current,
          {
            rotate: 32,
            duration: 0.2,
            repeat: 9,
            yoyo: true,
            ease: "sine.inOut",
            svgOrigin: "740 326",
          },
          7.35
        )
        .to(
          penRef.current,
          {
            x: "+=7",
            rotate: -52,
            duration: 0.2,
            repeat: 9,
            yoyo: true,
            ease: "sine.inOut",
          },
          7.35
        )
        .to(
          pageTurnRef.current,
          {
            scaleX: -1,
            duration: 0.45,
            ease: "power2.inOut",
            svgOrigin: "606 324",
          },
          9.2
        )
        .to(
          rightForearmRef.current,
          {
            rotate: 31,
            duration: 0.2,
            repeat: 5,
            yoyo: true,
            ease: "sine.inOut",
            svgOrigin: "740 326",
          },
          9.75
        )
        .to(
          penRef.current,
          {
            x: "+=6",
            rotate: -54,
            duration: 0.2,
            repeat: 5,
            yoyo: true,
            ease: "sine.inOut",
          },
          9.75
        );

      // =========================================================
      // STATE 4: THINKING & RESEARCHING (11.0s -> 13.0s)
      // =========================================================
      tl.call(() => setStoryState("thinking"), [], 11.0)
        .to(
          headRef.current,
          {
            rotate: -5,
            y: -1,
            duration: 0.45,
            ease: "power2.inOut",
            svgOrigin: "640 228",
          },
          11.0
        )
        .to(eyesRef.current, { x: -1.5, y: -2.2, duration: 0.4 }, 11.0)
        .to(
          rightUpperArmRef.current,
          { rotate: -28, duration: 0.45, ease: "power2.out", svgOrigin: "720 278" },
          11.1
        )
        .to(
          rightForearmRef.current,
          { rotate: 46, duration: 0.45, ease: "power2.out", svgOrigin: "740 326" },
          11.1
        )
        .to(
          penRef.current,
          { x: 632, y: 312, rotate: -42, duration: 0.45, ease: "power2.out" },
          11.1
        )
        .to(
          headRef.current,
          { rotate: -2, y: 3, duration: 0.35, svgOrigin: "640 228" },
          12.1
        )
        .to(eyesRef.current, { x: -0.5, y: 1.8, duration: 0.35 }, 12.1)
        .to(
          rightUpperArmRef.current,
          { rotate: -8, duration: 0.4, svgOrigin: "720 278" },
          12.1
        )
        .to(
          rightForearmRef.current,
          { rotate: 26, duration: 0.4, svgOrigin: "740 326" },
          12.1
        )
        .to(
          penRef.current,
          { x: 616, y: 314, rotate: -58, duration: 0.4 },
          12.1
        );

      // =========================================================
      // STATE 5: PUT PEN DOWN, CLOSE NOTEBOOK & STAND UP (13.0s -> 15.0s)
      // =========================================================
      tl.call(() => setStoryState("standing"), [], 13.0)
        // Put pen back flat on desk beside laptop before standing
        .to(
          penRef.current,
          { x: 762, y: 361, rotate: -4, duration: 0.35, ease: "power2.inOut" },
          13.0
        )
        .to(notebookOpenRef.current, { opacity: 0, duration: 0.2 }, 13.05)
        .to(
          notebookClosedRef.current,
          { x: 558, y: 326, rotate: -12, opacity: 1, duration: 0.3 },
          13.15
        )
        // Push chair back slightly
        .to(
          chairRef.current,
          { x: -16, y: 4, duration: 0.65, ease: "power2.out" },
          13.2
        )
        // Stand up & step into foreground floor (y: +28 -> feet at y: 488)
        .to(
          characterRigRef.current,
          { y: -38, duration: 0.65, ease: "power2.out" },
          13.3
        )
        .call(() => onForegroundChange?.(true), [], 13.95)
        .to(
          characterRigRef.current,
          { x: 165, y: 28, duration: 0.85, ease: "power2.inOut" },
          14.0
        )
        // Left arm holds closed notebook securely; right arm touches chin
        .to(
          leftUpperArmRef.current,
          { rotate: 16, duration: 0.5, svgOrigin: "560 278" },
          13.5
        )
        .to(
          leftForearmRef.current,
          { rotate: -8, duration: 0.5, svgOrigin: "540 326" },
          13.5
        )
        .to(
          rightUpperArmRef.current,
          { rotate: -28, duration: 0.55, svgOrigin: "720 278" },
          13.55
        )
        .to(
          rightForearmRef.current,
          { rotate: 48, duration: 0.55, svgOrigin: "740 326" },
          13.55
        )
        .to(
          headRef.current,
          { rotate: 0, y: 0, duration: 0.45, svgOrigin: "640 228" },
          14.2
        );

      // =========================================================
      // STATE 6: WALKING & THINKING ON STUDIO FLOOR (15.0s -> 19.0s)
      // =========================================================
      tl.call(() => setStoryState("walking"), [], 15.0)
        .to(
          characterRigRef.current,
          { x: -165, duration: 2.0, ease: "sine.inOut" },
          15.0
        )
        .to(
          characterRigRef.current,
          { y: 22, duration: 0.25, repeat: 13, yoyo: true, ease: "sine.inOut" },
          15.0
        )
        .to(
          leftLegRef.current,
          {
            rotate: 12,
            duration: 0.25,
            repeat: 13,
            yoyo: true,
            ease: "sine.inOut",
            svgOrigin: "618 358",
          },
          15.0
        )
        .to(
          rightLegRef.current,
          {
            rotate: -12,
            duration: 0.25,
            repeat: 13,
            yoyo: true,
            ease: "sine.inOut",
            svgOrigin: "662 358",
          },
          15.0
        )
        .to(
          headRef.current,
          { rotate: -5, duration: 0.5, svgOrigin: "640 228" },
          15.3
        )
        .to(eyesRef.current, { y: -2, duration: 0.5 }, 15.3)
        .to(
          characterRigRef.current,
          { x: 110, duration: 1.7, ease: "sine.inOut" },
          17.1
        )
        .to(
          headRef.current,
          { rotate: 4, duration: 0.5, svgOrigin: "640 228" },
          17.4
        )
        .to(eyesRef.current, { x: -1.5, y: 1.8, duration: 0.5 }, 17.4);

      // =========================================================
      // STATE 7: THE BREAKTHROUGH & RETURN OBJECTS TO DESK (19.0s -> 21.0s)
      // =========================================================
      tl.call(() => setStoryState("breakthrough"), [], 19.0)
        .to(
          headRef.current,
          { rotate: 2, y: -2, duration: 0.3, svgOrigin: "640 228" },
          19.0
        )
        .to(eyesRef.current, { x: 0, y: -1, duration: 0.3 }, 19.0)
        .to(
          lightbulbRef.current,
          { opacity: 1, scale: 1, y: 0, duration: 0.38, ease: "back.out(2)" },
          19.05
        )
        .to(notebookClosedRef.current, { opacity: 0, duration: 0.2 }, 19.4)
        .to(
          notebookOpenRef.current,
          { x: 568, y: 300, opacity: 1, scale: 1, duration: 0.3 },
          19.45
        )
        // Return smoothly behind desk, close notebook, place notebook & pen back on desk
        .to(lightbulbRef.current, { opacity: 0, duration: 0.25 }, 20.15)
        .to(notebookOpenRef.current, { opacity: 0, duration: 0.2 }, 20.2)
        .to(
          notebookClosedRef.current,
          { x: 752, y: 352, rotate: 0, opacity: 1, duration: 0.45 },
          20.25
        )
        .to(
          characterRigRef.current,
          { x: 0, y: -38, duration: 0.45, ease: "power2.inOut" },
          20.25
        )
        .call(() => onForegroundChange?.(false), [], 20.75);
    }, rootRef);

    return () => {
      observer?.disconnect();
      if (visibilityListener) document.removeEventListener("visibilitychange", visibilityListener);
      ctx.revert();
    };
  }, [chairRef, onForegroundChange, motionEnabled]);

  const isSmiling = storyState === "breakthrough";

  return (
    <g ref={rootRef} id="layer-5-character">
      <g ref={characterRigRef}>
        {/* Lean, Proportionate Athletic Legs */}
        <g id="character-legs">
          <g ref={leftLegRef}>
            <circle cx="616" cy="358" r="12" fill="#3A1D13" />
            <path
              d="M600 358 L605 450 L629 450 L634 358 Z"
              fill="#3A1D13"
              stroke="#241009"
              strokeWidth="2.6"
            />
            <ellipse
              cx="615"
              cy="454"
              rx="16"
              ry="7"
              fill="#241009"
              stroke="#1A0B06"
              strokeWidth="2"
            />
          </g>
          <g ref={rightLegRef}>
            <circle cx="664" cy="358" r="12" fill="#2F170F" />
            <path
              d="M646 358 L651 450 L675 450 L680 358 Z"
              fill="#2F170F"
              stroke="#241009"
              strokeWidth="2.6"
            />
            <ellipse
              cx="665"
              cy="454"
              rx="16"
              ry="7"
              fill="#241009"
              stroke="#1A0B06"
              strokeWidth="2"
            />
          </g>
        </g>

        {/* Fit, Athletic V-Taper Torso (Broad Shoulders 556..724 -> Slim Waist 592..688) */}
        <g ref={torsoRef}>
          <path
            d="M556 276
               C558 258, 592 252, 640 252
               C688 252, 722 258, 724 276
               L712 318
               C704 344, 694 360, 688 366
               C672 370, 608 370, 592 366
               C586 360, 576 344, 568 318 Z"
            fill="#3A1D13"
            stroke="#241009"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Subtle athletic chest contour */}
          <path
            d="M592 292 Q616 300 636 292 M644 292 Q664 300 688 292"
            stroke="#5A3021"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
            opacity="0.6"
          />
          {/* Fitted hood collar */}
          <path
            d="M592 260 C606 244, 622 242, 640 254 C658 242, 674 244, 688 260 C674 274, 658 278, 640 278 C622 278, 606 274, 592 260 Z"
            fill="#4B271B"
            stroke="#241009"
            strokeWidth="2.4"
          />
          {/* Drawstrings */}
          <path
            d="M624 276 C622 298, 621 316, 622 330"
            stroke="#F4C49B"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.82"
          />
          <path
            d="M656 276 C658 298, 659 316, 658 330"
            stroke="#F4C49B"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.82"
          />
          {/* Small </> code symbol */}
          <text
            x="640"
            y="320"
            textAnchor="middle"
            fill="#E99A37"
            fontFamily="monospace"
            fontSize="12"
            fontWeight="700"
            opacity="0.85"
          >
            &lt;/&gt;
          </text>
        </g>

        {/* Defined Athletic Left Arm (Shoulder 560,278 -> Elbow 540,326 -> Forearm -> Hand) */}
        <g ref={leftUpperArmRef}>
          <circle cx="560" cy="278" r="12" fill="#3A1D13" />
          <path
            d="M558 272 C540 286, 532 308, 534 328 L552 328 C552 312, 558 298, 568 286 Z"
            fill="#3A1D13"
            stroke="#241009"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <g ref={leftForearmRef}>
            <circle cx="542" cy="326" r="9" fill="#4B271B" stroke="#241009" strokeWidth="2" />
            <path
              d="M534 324 C534 344, 548 358, 570 358 L596 358 L596 344 L568 344 C554 344, 548 336, 548 324 Z"
              fill="#4B271B"
              stroke="#241009"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M592 344 C604 342, 613 347, 615 356 L590 358 Z"
              fill="#E8B48A"
              stroke="#3A1D13"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* Defined Athletic Right Arm (Shoulder 720,278 -> Elbow 740,326 -> Forearm -> Hand) */}
        <g ref={rightUpperArmRef}>
          <circle cx="720" cy="278" r="12" fill="#3A1D13" />
          <path
            d="M722 272 C740 286, 748 308, 746 328 L728 328 C728 312, 722 298, 712 286 Z"
            fill="#3A1D13"
            stroke="#241009"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <g ref={rightForearmRef}>
            <circle cx="738" cy="326" r="9" fill="#4B271B" stroke="#241009" strokeWidth="2" />
            <path
              d="M746 324 C746 344, 732 358, 710 358 L684 358 L684 344 L712 344 C726 344, 732 336, 732 324 Z"
              fill="#4B271B"
              stroke="#241009"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M688 344 C676 342, 667 347, 665 356 L690 358 Z"
              fill="#E8B48A"
              stroke="#3A1D13"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* Physical Desk Props: Flat Perspective Closed Notebook & Open Notebook */}
        <g ref={notebookClosedRef}>
          <polygon
            points="6,0 52,2 46,16 0,14"
            fill="#F4C49B"
            stroke="#3A1D13"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <line x1="6" y1="0" x2="0" y2="14" stroke="#C94D20" strokeWidth="2.2" />
          <line x1="14" y1="5" x2="40" y2="6" stroke="#71351F" strokeWidth="1.2" opacity="0.55" />
        </g>

        <g ref={notebookOpenRef}>
          <rect
            x="0"
            y="0"
            width="72"
            height="46"
            rx="4"
            fill="#F8E4C5"
            stroke="#3A1D13"
            strokeWidth="2.2"
          />
          <line x1="36" y1="0" x2="36" y2="46" stroke="#71351F" strokeWidth="2" />
          <path
            ref={pageTurnRef}
            d="M36 4 L66 4 L66 42 L36 42 Z"
            fill="#FBF0DC"
            stroke="#3A1D13"
            strokeWidth="1.4"
            opacity="0.7"
          />
          <line x1="9" y1="14" x2="29" y2="14" stroke="#C94D20" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="9" y1="24" x2="28" y2="24" stroke="#71351F" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="43" y1="16" x2="62" y2="16" stroke="#71351F" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="43" y1="26" x2="58" y2="26" stroke="#C94D20" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        {/* Strong Athletic Neck */}
        <path
          d="M622 220 L622 256 C632 264, 648 264, 658 256 L658 220 Z"
          fill="#DDA074"
          stroke="#3A1D13"
          strokeWidth="2.5"
        />
        <path
          d="M624 226 C632 238, 648 238, 656 226 L656 236 C648 244, 632 244, 624 236 Z"
          fill="#B9764E"
          opacity="0.6"
        />

        {/* Proportionate Head (92px wide) with Round Glasses & Dark Messy Hair */}
        <g ref={headRef}>
          <ellipse
            cx="592"
            cy="180"
            rx="8.5"
            ry="11.5"
            fill="#DDA074"
            stroke="#3A1D13"
            strokeWidth="2.4"
          />
          <ellipse
            cx="688"
            cy="180"
            rx="8.5"
            ry="11.5"
            fill="#DDA074"
            stroke="#3A1D13"
            strokeWidth="2.4"
          />

          <path
            d="M594 166 C594 126, 614 110, 640 110 C666 110, 686 126, 686 166 C686 204, 665 228, 640 228 C615 228, 594 204, 594 166 Z"
            fill="#E8B48A"
            stroke="#3A1D13"
            strokeWidth="2.8"
          />

          <ellipse cx="611" cy="192" rx="7.5" ry="4" fill="#C94D20" opacity="0.22" />
          <ellipse cx="669" cy="192" rx="7.5" ry="4" fill="#C94D20" opacity="0.22" />

          <path
            d="M609 158 Q619 154 628 158"
            stroke="#3A1D13"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M652 158 Q661 154 671 158"
            stroke="#3A1D13"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Eyes + Motion Eyelids Blink */}
          <g ref={eyesRef}>
            <motion.g
              animate={motionEnabled ? { scaleY: [1, 1, 0.1, 1, 1] } : { scaleY: 1 }}
              transition={{
                duration: 4.6,
                times: [0, 0.91, 0.94, 0.97, 1],
                repeat: motionEnabled ? Infinity : 0,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "640px 174px" }}
            >
              <circle cx="620" cy="174" r="3.8" fill="#3A1D13" />
              <circle cx="660" cy="174" r="3.8" fill="#3A1D13" />
              <circle cx="621.3" cy="172.7" r="1.3" fill="#F8E4C5" />
              <circle cx="661.3" cy="172.7" r="1.3" fill="#F8E4C5" />
            </motion.g>
          </g>

          {/* Round Glasses */}
          <circle
            cx="620"
            cy="173"
            r="14.5"
            fill="#F8E4C5"
            fillOpacity="0.16"
            stroke="#3A1D13"
            strokeWidth="2.6"
          />
          <circle
            cx="660"
            cy="173"
            r="14.5"
            fill="#F8E4C5"
            fillOpacity="0.16"
            stroke="#3A1D13"
            strokeWidth="2.6"
          />
          <path
            d="M634.5 173 Q640 169 645.5 173"
            stroke="#3A1D13"
            strokeWidth="2.4"
            fill="none"
          />
          <path d="M594 170 L605.5 172" stroke="#3A1D13" strokeWidth="2.2" />
          <path d="M674.5 172 L686 170" stroke="#3A1D13" strokeWidth="2.2" />
          <path
            d="M611 166 L616 162"
            stroke="#F8E4C5"
            strokeWidth="1.7"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M651 166 L656 162"
            stroke="#F8E4C5"
            strokeWidth="1.7"
            strokeLinecap="round"
            opacity="0.7"
          />

          <path
            d="M639 176 Q636 186 642 188"
            stroke="#71351F"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          {isSmiling ? (
            <path
              d="M629 200 Q640 210 651 200"
              stroke="#C94D20"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
          ) : (
            <path
              d="M632 202 Q640 206 649 201"
              stroke="#3A1D13"
              strokeWidth="2.1"
              strokeLinecap="round"
              fill="none"
            />
          )}

          {/* Dark, messy, fluffy hair */}
          <path
            d="M588 164
               C580 140, 586 114, 603 102
               C606 88, 620 80, 634 88
               C644 76, 664 80, 671 94
               C688 92, 700 110, 696 130
               C702 142, 698 160, 686 166
               C682 148, 674 138, 662 132
               C652 142, 638 144, 624 136
               C610 142, 600 148, 594 164 Z"
            fill="#2E160E"
            stroke="#1F0E08"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M610 108 C620 100, 634 100, 642 110"
            stroke="#5A3021"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M650 98 C664 96, 676 106, 680 120"
            stroke="#5A3021"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>

        {/* Small Artistic Warm Amber Lightbulb Accent (State 6: Breakthrough) */}
        <g ref={lightbulbRef} transform="translate(640, 32)">
          <circle cx="0" cy="0" r="18" fill="#E99A37" opacity="0.24" />
          <path
            d="M-9 -2 C-9 -12, 9 -12, 9 -2 C9 4, 5 6, 4 11 L-4 11 C-5 6, -9 4, -9 -2 Z"
            fill="#E6B45D"
            stroke="#3A1D13"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect
            x="-4"
            y="11"
            width="8"
            height="4"
            rx="1"
            fill="#71351F"
            stroke="#3A1D13"
            strokeWidth="1.5"
          />
          <path
            d="M0 -18 L0 -14 M-15 -6 L-11 -4 M15 -6 L11 -4 M-11 -15 L-8 -12 M11 -15 L8 -12"
            stroke="#C94D20"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Pen lives outside characterRigRef (drawn horizontally at 0,0) so it rests flat on desk */}
      <g ref={penRef}>
        <rect
          x="0"
          y="0"
          width="32"
          height="5.5"
          rx="2"
          fill="#C94D20"
          stroke="#3A1D13"
          strokeWidth="1.6"
        />
        <polygon
          points="31,0 31,5.5 38,2.75"
          fill="#E6B45D"
          stroke="#3A1D13"
          strokeWidth="1.3"
        />
      </g>
    </g>
  );
};
