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
        x: 756,
        y: 352,
        rotate: 0,
        opacity: 1,
        transformOrigin: "0px 0px",
      });
      gsap.set(notebookOpenRef.current, {
        x: 756,
        y: 342,
        opacity: 0,
        scaleX: .7,
        scaleY: .52,
        transformOrigin: "0px 0px",
      });
      // Pen rests flat horizontally on the desk right beside the notebook (y=361..367)
      gsap.set(penRef.current, {
        x: 766,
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
        // Bend the elbow outward toward the notebook, beside (not behind) the laptop.
        .to(
          rightUpperArmRef.current,
          { rotate: 26, duration: 0.5, ease: "power2.out", svgOrigin: "720 278" },
          5.05
        )
        .to(
          rightForearmRef.current,
          { rotate: -169, duration: 0.5, ease: "power2.out", svgOrigin: "740 326" },
          5.05
        )
        // Slide the closed notebook forward on the desk and open it.
        .to(
          notebookClosedRef.current,
          { x: 757, y: 348, rotate: -2, duration: 0.45, ease: "power2.inOut" },
          5.6
        )
        .to(
          rightUpperArmRef.current,
          { rotate: 26, duration: 0.35, ease: "power2.inOut", svgOrigin: "720 278" },
          5.7
        )
        // Open the notebook on the tabletop, then raise the pen into the right hand.
        .to(notebookClosedRef.current, { opacity: 0, duration: 0.18 }, 6.3)
        .set(pageTurnRef.current, { scaleX: 1 }, 6.3)
        .to(
          notebookOpenRef.current,
          { x: 756, y: 342, opacity: 1, scaleX: .7, scaleY: .52, duration: 0.3, ease: "power2.out" },
          6.35
        )
        .to(
          leftUpperArmRef.current,
          { rotate: 0, duration: 0.4, ease: "power2.out", svgOrigin: "560 278" },
          6.3
        )
        .to(
          leftForearmRef.current,
          { rotate: 0, duration: 0.4, ease: "power2.out", svgOrigin: "540 326" },
          6.3
        )
        .to(
          penRef.current,
          { x: 775, y: 327, rotate: 63, duration: 0.45, ease: "power2.out" },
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
          { rotate: -169, duration: 0.35, ease: "power2.out", svgOrigin: "740 326" },
          7.0
        )
        .to(
          rightForearmRef.current,
          {
            rotate: -166,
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
            x: "+=2",
            rotate: 65,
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
            scaleX: .18,
            duration: 0.45,
            ease: "power2.inOut",
            transformOrigin: "left center",
          },
          9.2
        )
        .to(
          rightForearmRef.current,
          {
            rotate: -168,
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
            x: "+=2",
            rotate: 64,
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
          { rotate: 30, duration: 0.45, ease: "power2.out", svgOrigin: "720 278" },
          11.1
        )
        .to(
          rightForearmRef.current,
          { rotate: -183, duration: 0.45, ease: "power2.out", svgOrigin: "740 326" },
          11.1
        )
        .to(
          penRef.current,
          { x: 775, y: 316, rotate: 50, duration: 0.45, ease: "power2.out" },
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
          { rotate: 26, duration: 0.4, svgOrigin: "720 278" },
          12.1
        )
        .to(
          rightForearmRef.current,
          { rotate: -169, duration: 0.4, svgOrigin: "740 326" },
          12.1
        )
        .to(
          penRef.current,
          { x: 775, y: 327, rotate: 63, duration: 0.4 },
          12.1
        );

      // =========================================================
      // STATE 5: PUT PEN DOWN, CLOSE NOTEBOOK & STAND UP (13.0s -> 15.0s)
      // =========================================================
      tl.call(() => setStoryState("standing"), [], 13.0)
        // Put pen back flat on desk beside laptop before standing
        .to(
          penRef.current,
          { x: 766, y: 361, rotate: -4, duration: 0.35, ease: "power2.inOut" },
          13.0
        )
        .to(notebookOpenRef.current, { opacity: 0, duration: 0.2 }, 13.05)
        .to(
          notebookClosedRef.current,
          { x: 756, y: 352, rotate: 0, opacity: 1, duration: 0.3 },
          13.15
        )
        // Push chair back slightly
        .to(
          chairRef.current,
          { x: -16, y: 4, duration: 0.65, ease: "power2.out" },
          13.2
        )
        // Stand and lengthen the leg silhouette; compensate whole-rig position so shoes keep contact with the floor.
        .to(
          characterRigRef.current,
          { y: -38, duration: 0.65, ease: "power2.out" },
          13.3
        )
        .call(() => onForegroundChange?.(true), [], 13.95)
        .to(
          characterRigRef.current,
          { x: 165, y: -12, duration: 0.85, ease: "power2.inOut" },
          14.0
        )
        .to(leftLegRef.current, { scaleY: 1.31, svgOrigin: "618 358", duration: 0.75, ease: "power2.inOut" }, 14.0)
        .to(rightLegRef.current, { scaleY: 1.31, svgOrigin: "662 358", duration: 0.75, ease: "power2.inOut" }, 14.0)
        // Left arm rests at waist; right arm makes a thoughtful gesture.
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
          { rotate: 101, duration: 0.55, svgOrigin: "720 278" },
          13.55
        )
        .to(
          rightForearmRef.current,
          { rotate: -3, duration: 0.55, svgOrigin: "740 326" },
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
          { y: -18, duration: 0.25, repeat: 13, yoyo: true, ease: "sine.inOut" },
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
          { x: 756, y: 342, opacity: 1, scaleX: .7, scaleY: .52, duration: 0.3 },
          19.45
        )
        // Return smoothly behind desk, close notebook, place notebook & pen back on desk
        .to(lightbulbRef.current, { opacity: 0, duration: 0.25 }, 20.15)
        .to(notebookOpenRef.current, { opacity: 0, duration: 0.2 }, 20.2)
        .to(
          notebookClosedRef.current,
          { x: 756, y: 352, rotate: 0, opacity: 1, duration: 0.45 },
          20.25
        )
        .to(
          characterRigRef.current,
          { x: 0, y: -38, duration: 0.45, ease: "power2.inOut" },
          20.25
        )
        .to(leftLegRef.current, { scaleY: 1, svgOrigin: "618 358", duration: 0.45, ease: "power2.inOut" }, 20.25)
        .to(rightLegRef.current, { scaleY: 1, svgOrigin: "662 358", duration: 0.45, ease: "power2.inOut" }, 20.25)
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
    <g ref={rootRef} id="layer-5-character" data-story-state={storyState}>
      <defs>
        {/* Hand-inked editorial palette: left-hand desk light and restrained tonal shading. */}
        <linearGradient id="dev-skin" x1="0" y1="0" x2="1" y2=".9" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#E3B28A" />
          <stop offset=".5" stopColor="#CA9068" />
          <stop offset="1" stopColor="#B77451" />
        </linearGradient>
        <linearGradient id="dev-jacket" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#73806A" />
          <stop offset=".52" stopColor="#53604B" />
          <stop offset="1" stopColor="#394536" />
        </linearGradient>
        <linearGradient id="dev-sleeve" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#697660" />
          <stop offset="1" stopColor="#404B3B" />
        </linearGradient>
        <linearGradient id="dev-trousers" x1="0" y1="0" x2="1" y2=".8" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#4C4037" />
          <stop offset="1" stopColor="#302720" />
        </linearGradient>
        <linearGradient id="dev-hair" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#493024" />
          <stop offset=".55" stopColor="#30221B" />
          <stop offset="1" stopColor="#211712" />
        </linearGradient>
      </defs>

      <g ref={characterRigRef}>
        {/* Slim straight-leg trousers and low-profile lace-up sneakers.
            The hip pivots remain at the original animation coordinates. */}
        <g id="character-legs" stroke="#322820" strokeWidth="2.1" strokeLinejoin="round">
          <g ref={leftLegRef}>
            <path d="M596 351 Q613 345 634 353 L631 404 Q629 427 628 454 L606 456 Q602 426 600 408 Z" fill="url(#dev-trousers)" />
            <path d="M612 361 Q608 397 613 430 L615 450" stroke="#776252" strokeWidth="1.5" fill="none" opacity=".65" />
            <path d="M605 451 L628 451 L632 458 Q640 463 636 468 L598 468 Q593 467 597 461 Z" fill="#544339" />
            <path d="M597 466 L637 466 L636 471 L598 471 Q593 470 597 466 Z" fill="#E5C6A4" />
            <path d="M615 456 L626 458 M612 459 L624 461" stroke="#D4A97E" strokeWidth="1.2" strokeLinecap="round" />
          </g>
          <g ref={rightLegRef}>
            <path d="M646 353 Q664 345 683 351 L679 409 Q674 431 674 455 L652 456 Q649 428 649 405 Z" fill="url(#dev-trousers)" />
            <path d="M661 361 Q665 399 659 430 L658 450" stroke="#776252" strokeWidth="1.5" fill="none" opacity=".55" />
            <path d="M652 451 L675 451 L683 459 Q691 463 686 468 L648 468 Q643 467 646 461 Z" fill="#544339" />
            <path d="M646 466 L687 466 L686 471 L647 471 Q642 470 646 466 Z" fill="#E5C6A4" />
            <path d="M663 456 L674 458 M660 459 L672 461" stroke="#D4A97E" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        </g>

        {/* Tailored olive overshirt: a quiet complementary color against the terracotta desk.
            Broad but relaxed shoulders, tapering into a natural waist. */}
        <g ref={torsoRef}>
          <path d="M557 277 Q570 258 605 252 L622 247 L658 247 L675 252 Q710 257 723 277
                   L711 318 Q696 347 691 367 Q640 375 589 367 Q584 347 569 318 Z"
            fill="url(#dev-jacket)" stroke="#302A23" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M622 250 L640 274 L658 250 Q647 246 640 245 Q632 246 622 250 Z" fill="#D8BE9D" stroke="#3D382E" strokeWidth="1.7" />
          <path d="M605 254 L622 246 L642 274 L626 281 L609 270 Z" fill="#879078" stroke="#3D483A" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M658 246 L675 254 L671 270 L654 281 L638 274 Z" fill="#69745F" stroke="#3D483A" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M640 276 L641 368 M644 280 L645 365" stroke="#313A2E" strokeWidth="1.4" fill="none" opacity=".75" />
          <path d="M579 290 Q591 306 591 329 M701 290 Q689 309 690 330 M601 350 Q617 355 630 353 M650 353 Q666 355 680 350" stroke="#364333" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".68" />
          <path d="M582 267 Q607 255 616 253 M590 310 Q604 313 617 310" stroke="#A2AB8B" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity=".6" />
          <path d="M665 291 L690 289 L689 311 Q677 319 665 311 Z" fill="#59684F" stroke="#3B4836" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M665 292 L690 290 M676 295 L676 302" stroke="#9DA887" strokeWidth="1" fill="none" opacity=".7" />
          {[291,313,335,357].map(y => <circle key={y} cx="642" cy={y} r="1.6" fill="#D1B38E" stroke="#3C4434" strokeWidth=".5" />)}
          <path d="M589 363 Q641 370 691 363" stroke="#333B2F" strokeWidth="1.7" fill="none" />
        </g>

        {/* Articulated sleeves with overlap at elbow joints, cuffs and individual finger marks.
            Keep the original shoulder/elbow pivots so typing and writing stay connected. */}
        <g ref={leftUpperArmRef}>
          <path d="M560 266 Q549 269 542 281 Q528 302 530 326 L550 332 Q552 306 570 284 Q574 273 560 266Z"
            fill="url(#dev-sleeve)" stroke="#302A23" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M552 279 Q541 297 539 315" stroke="#96A184" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".68" />
          <g ref={leftForearmRef}>
            <circle cx="540" cy="326" r="10" fill="#56624F" />
            <path d="M530 322 Q530 343 546 352 Q559 361 576 361 L594 359 L594 343 L569 343 Q555 343 551 324 Z"
              fill="url(#dev-sleeve)" stroke="#302A23" strokeWidth="2.1" strokeLinejoin="round" />
            <path d="M537 330 Q546 349 566 351" stroke="#98A184" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".6" />
            <path d="M580 343 L595 343 L596 359 L580 360 Z" fill="#77856B" stroke="#364033" strokeWidth="1.4" />
            <path d="M594 344 Q601 342 606 346 L616 352 Q620 355 616 359 L600 360 Q595 360 592 356 Z" fill="url(#dev-skin)" stroke="#5C3928" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M603 349 L611 353 M602 353 L610 356" stroke="#8B573D" strokeWidth="1" strokeLinecap="round" />
          </g>
        </g>
        <g ref={rightUpperArmRef}>
          <path d="M720 266 Q731 269 738 281 Q752 302 750 326 L730 332 Q728 306 710 284 Q706 273 720 266Z"
            fill="url(#dev-sleeve)" stroke="#302A23" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M728 279 Q739 297 741 315" stroke="#89977C" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity=".65" />
          <g ref={rightForearmRef}>
            <circle cx="740" cy="326" r="10" fill="#4B5746" />
            <path d="M750 322 Q750 343 734 352 Q721 361 704 361 L686 359 L686 343 L711 343 Q725 343 729 324 Z"
              fill="url(#dev-sleeve)" stroke="#302A23" strokeWidth="2.1" strokeLinejoin="round" />
            <path d="M743 330 Q734 349 714 351" stroke="#89977C" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".55" />
            <path d="M700 343 L685 343 L684 359 L700 360 Z" fill="#67755E" stroke="#364033" strokeWidth="1.4" />
            <path d="M686 344 Q679 342 674 346 L664 352 Q660 355 664 359 L680 360 Q685 360 688 356 Z" fill="url(#dev-skin)" stroke="#5C3928" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M677 349 L669 353 M678 353 L670 356" stroke="#8B573D" strokeWidth="1" strokeLinecap="round" />
          </g>
        </g>

        {/* Sculpted neck, jaw and side-swept hair.
            Smaller head, quieter expression, fine outlines and warmer natural skin tones. */}
        <path d="M623 217 L623 250 Q640 262 657 250 L657 217 Z" fill="url(#dev-skin)" stroke="#5C3928" strokeWidth="1.9" />
        <path d="M624 222 Q640 240 656 222 L656 234 Q640 244 624 235 Z" fill="#986043" opacity=".62" />
        <path d="M613 254 L623 246 Q640 262 657 246 L668 254" stroke="#3D483A" strokeWidth="1.7" fill="none" />
        <g ref={headRef}>
          <path d="M602 173 Q589 168 589 183 Q590 195 602 195" fill="#C48A63" stroke="#62412E" strokeWidth="1.8" />
          <path d="M678 173 Q691 168 691 182 Q690 195 678 195" fill="#AE704C" stroke="#62412E" strokeWidth="1.8" />
          <path d="M597 176 Q593 181 599 187 M683 176 Q687 181 681 187" stroke="#925B3E" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <path d="M598 160 Q598 135 612 126 Q640 109 668 126 Q682 137 682 160
                   L679 185 Q676 205 661 218 L650 226 Q640 231 630 226 L619 219 Q604 209 601 187 Z"
            fill="url(#dev-skin)" stroke="#543629" strokeWidth="2.1" strokeLinejoin="round" />
          {/* Angular but natural cheekbone and jaw planes, not an oversized circular face. */}
          <path d="M667 133 Q683 146 679 176 L676 193 Q671 211 650 225 L641 228 Q649 214 656 206 Q666 193 667 175 Z"
            fill="#A96C4C" opacity=".23" />
          <path d="M606 161 Q603 181 610 194 Q615 205 625 211" stroke="#F0C69D" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity=".58"/>
          <path d="M611 192 Q619 196 626 193 M654 193 Q662 196 670 191" stroke="#A46549" strokeWidth="1.2" fill="none" opacity=".55" strokeLinecap="round" />
          <path d="M610 161 Q619 157 629 161 M651 161 Q661 157 670 161"
            stroke="#3C2A22" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* Focused almond-shaped eyes; preserve the blink animation's original pivot. */}
          <g ref={eyesRef}>
            <motion.g
              animate={motionEnabled ? { scaleY: [1, 1, .1, 1, 1] } : { scaleY: 1 }}
              transition={{ duration: 4.6, times: [0, .91, .94, .97, 1], repeat: motionEnabled ? Infinity : 0, ease: "easeInOut" }}
              style={{ transformOrigin: "640px 174px" }}
            >
              <path d="M610 174 Q620 168 630 174 Q620 179 610 174 M650 174 Q660 168 670 174 Q660 179 650 174"
                fill="#F2D2AE" stroke="#6C4937" strokeWidth="1.05" strokeLinejoin="round" />
              <circle cx="620" cy="173.5" r="3.3" fill="#392A22" />
              <circle cx="660" cy="173.5" r="3.3" fill="#392A22" />
              <circle cx="621" cy="172.3" r=".95" fill="#FFF1DC" />
              <circle cx="661" cy="172.3" r=".95" fill="#FFF1DC" />
            </motion.g>
          </g>
          {/* Fine rounded rectangular acetate frames, no oversized circles. */}
          <path d="M606 165 Q620 162 634 166 L633 178 Q632 184 625 185 L614 185 Q608 184 607 178 Z
                   M646 166 Q660 162 674 165 L673 178 Q672 184 666 185 L655 185 Q648 184 647 178 Z"
            fill="#F5DEBD" fillOpacity=".09" stroke="#352720" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M634 169 Q640 166 646 169 M606 168 L599 166 M674 168 L681 166"
            stroke="#352720" strokeWidth="1.9" strokeLinecap="round" fill="none" />
          <path d="M611 167 L618 166 M651 167 L658 166" stroke="#FBE8CA" strokeWidth="1.2" strokeLinecap="round" opacity=".78" />
          <path d="M639 174 Q637 183 634 189 Q638 192 644 190 M644 190 Q646 188 648 189"
            stroke="#936046" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {isSmiling ? (
            <g>
              <path d="M628 200 Q640 205 652 199 Q647 211 639 210 Q632 209 628 200Z" fill="#70432E" stroke="#65412E" strokeWidth=".8" />
              <path d="M631 201 Q640 204 649 201 L647 205 Q640 207 633 204 Z" fill="#F4DDBD" />
            </g>
          ) : (
            <path d="M630 202 Q639 204 650 201 M636 207 Q641 209 645 207" stroke="#75482F" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          )}
          <path d="M628 218 Q640 222 651 217" stroke="#B17A54" strokeWidth="1.1" opacity=".55" fill="none" strokeLinecap="round" />

          {/* Adult swept hairstyle with understated brush strokes and a tapered sides. */}
          <path d="M597 170 Q590 158 592 144 Q590 128 602 117 Q609 104 624 104
                   Q639 98 653 104 Q669 103 678 114 Q691 123 688 143 L683 168 L676 158
                   L675 143 Q668 136 660 130 Q650 143 633 146 Q616 145 607 154 L604 168 Z"
            fill="url(#dev-hair)" stroke="#261B15" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M601 139 Q610 115 634 113 Q648 109 663 119 M607 143 Q622 132 643 131 Q655 129 663 121
                   M672 129 Q681 138 679 152" stroke="#79523B" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".65" />
          <path d="M617 112 Q633 104 648 109 M610 122 Q621 115 633 116"
            stroke="#A37450" strokeWidth="1.1" fill="none" strokeLinecap="round" opacity=".48" />
          <path d="M602 154 L600 163 M678 150 L681 163" stroke="#2A1D17" strokeWidth="2.8" strokeLinecap="round" />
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

      {/* Desk props remain anchored to the tabletop independent of the walking rig. */}
        <g ref={notebookClosedRef} data-character-prop="notebook-closed">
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

        <g ref={notebookOpenRef} data-character-prop="notebook-open">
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

      {/* Pen lives outside characterRigRef (drawn horizontally at 0,0) so it rests flat on desk */}
      <g ref={penRef} data-character-prop="pen">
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
