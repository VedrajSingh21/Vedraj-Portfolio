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
          <stop offset="0" stopColor="#E1A979" />
          <stop offset=".5" stopColor="#C58B60" />
          <stop offset="1" stopColor="#A76A45" />
        </linearGradient>
        <linearGradient id="dev-jacket" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#45413D" />
          <stop offset=".52" stopColor="#33302F" />
          <stop offset="1" stopColor="#211F20" />
        </linearGradient>
        <linearGradient id="dev-sleeve" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#423E3D" />
          <stop offset="1" stopColor="#292627" />
        </linearGradient>
        <linearGradient id="dev-trousers" x1="0" y1="0" x2="1" y2=".8" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#4C4037" />
          <stop offset="1" stopColor="#302720" />
        </linearGradient>
        <linearGradient id="dev-hair" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#39312D" />
          <stop offset=".55" stopColor="#25211F" />
          <stop offset="1" stopColor="#171515" />
        </linearGradient>
      </defs>

      <g ref={characterRigRef}>
        {/* Slim straight-leg trousers and low-profile lace-up sneakers.
            The hip pivots remain at the original animation coordinates. */}
        <g id="character-legs" stroke="#322820" strokeWidth="2.1" strokeLinejoin="round">
          <g ref={leftLegRef}>
            <path d="M603 351 Q616 347 634 353 L630 404 Q628 429 626 454 L610 456 Q606 429 604 408 Z" fill="url(#dev-trousers)" />
            <path d="M617 361 Q612 397 616 430 L617 450" stroke="#776252" strokeWidth="1.5" fill="none" opacity=".65" />
            <path d="M608 452 L626 452 L630 458 Q636 463 632 468 L604 468 Q598 467 602 461 Z" fill="#544339" />
            <path d="M602 466 L633 466 L632 471 L603 471 Q599 470 602 466 Z" fill="#E5C6A4" />
            <path d="M616 456 L625 458 M614 459 L623 461" stroke="#D4A97E" strokeWidth="1.2" strokeLinecap="round" />
          </g>
          <g ref={rightLegRef}>
            <path d="M646 353 Q664 347 677 351 L675 409 Q671 431 670 455 L654 456 Q651 428 651 405 Z" fill="url(#dev-trousers)" />
            <path d="M663 361 Q665 399 661 430 L660 450" stroke="#776252" strokeWidth="1.5" fill="none" opacity=".55" />
            <path d="M654 452 L671 452 L678 459 Q684 463 680 468 L650 468 Q646 467 650 461 Z" fill="#544339" />
            <path d="M649 466 L681 466 L680 471 L650 471 Q645 470 649 466 Z" fill="#E5C6A4" />
            <path d="M663 456 L671 458 M661 459 L670 461" stroke="#D4A97E" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        </g>

        {/* Slim charcoal blazer over a plain ivory crew-neck tee.
            Sculpted shoulders and a narrower waist keep the adult silhouette. */}
        <g ref={torsoRef}>
          <path d="M568 277 Q579 261 604 254 L623 247 L657 247 L676 254 Q701 261 712 277
                   L701 319 Q688 345 678 366 Q640 372 602 366 Q592 345 579 319 Z"
            fill="url(#dev-jacket)" stroke="#252122" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M616 251 Q640 260 664 251 L658 302 L650 368 L630 368 L621 301 Z"
            fill="#F8E7CD" stroke="#CDB89B" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M618 252 Q640 269 662 252 L662 258 Q640 274 618 258 Z"
            fill="#D9C8AA" opacity=".7" />
          <path d="M605 253 L619 247 L632 278 L625 294 L636 368 L618 346 L607 301 L613 286 L600 278 Z"
            fill="#494242" stroke="#221F20" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M661 247 L675 253 L680 278 L667 286 L673 301 L662 346 L644 368 L655 294 L648 278 Z"
            fill="#3E383A" stroke="#221F20" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M578 275 Q595 264 606 261 M703 277 Q689 265 675 261 M600 331 Q610 346 618 350"
            stroke="#77716D" strokeWidth="1.35" opacity=".62" fill="none" strokeLinecap="round"/>
          <path d="M669 300 L687 298 M663 338 L685 336 M595 336 L615 338"
            stroke="#171718" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M670 302 L687 300 M663 340 L685 338 M595 338 L615 340"
            stroke="#6D6662" strokeWidth=".9" strokeLinecap="round" fill="none" opacity=".62" />
          <circle cx="657" cy="345" r="2" fill="#1B191A" stroke="#625B59" strokeWidth=".75" />
          <path d="M604 364 Q640 369 678 364" stroke="#211F20" strokeWidth="1.5" fill="none" />
        </g>

        {/* Articulated sleeves with overlap at elbow joints, cuffs and individual finger marks.
            Keep the original shoulder/elbow pivots so typing and writing stay connected. */}
        <g ref={leftUpperArmRef}>
          <path d="M567 270 Q554 270 547 283 Q534 303 533 326 L548 331 Q551 308 575 285 Q578 275 567 270Z"
            fill="url(#dev-sleeve)" stroke="#302A23" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M560 282 Q547 300 542 317" stroke="#77716C" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".68" />
          <g ref={leftForearmRef}>
            <circle cx="540" cy="326" r="10" fill="#363233" />
            <path d="M533 323 Q534 342 548 351 Q559 359 576 359 L594 357 L594 345 L570 345 Q557 344 548 324 Z"
              fill="url(#dev-sleeve)" stroke="#302A23" strokeWidth="2.1" strokeLinejoin="round" />
            <path d="M537 330 Q546 349 566 351" stroke="#6E6764" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".6" />
            <path d="M582 345 L595 345 L596 357 L582 358 Z" fill="#3C3838" stroke="#211F21" strokeWidth="1.4" />
            <path d="M594 344 Q601 342 606 346 L616 352 Q620 355 616 359 L600 360 Q595 360 592 356 Z" fill="url(#dev-skin)" stroke="#5C3928" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M603 349 L611 353 M602 353 L610 356" stroke="#8B573D" strokeWidth="1" strokeLinecap="round" />
          </g>
        </g>
        <g ref={rightUpperArmRef}>
          <path d="M713 270 Q726 270 733 283 Q746 303 747 326 L732 331 Q729 308 705 285 Q702 275 713 270Z"
            fill="url(#dev-sleeve)" stroke="#302A23" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M720 282 Q733 300 738 317" stroke="#706865" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity=".65" />
          <g ref={rightForearmRef}>
            <circle cx="740" cy="326" r="10" fill="#302D2F" />
            <path d="M747 323 Q746 342 732 351 Q721 359 704 359 L686 357 L686 345 L710 345 Q723 344 732 324 Z"
              fill="url(#dev-sleeve)" stroke="#302A23" strokeWidth="2.1" strokeLinejoin="round" />
            <path d="M743 330 Q734 349 714 351" stroke="#706865" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".55" />
            <path d="M698 345 L685 345 L684 357 L698 358 Z" fill="#363233" stroke="#211F21" strokeWidth="1.4" />
            <path d="M686 344 Q679 342 674 346 L664 352 Q660 355 664 359 L680 360 Q685 360 688 356 Z" fill="url(#dev-skin)" stroke="#5C3928" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M677 349 L669 353 M678 353 L670 356" stroke="#8B573D" strokeWidth="1" strokeLinecap="round" />
          </g>
        </g>

        {/* Sculpted neck, jaw and side-swept hair.
            Smaller head, quieter expression, fine outlines and warmer natural skin tones. */}
        <path d="M623 217 L623 250 Q640 262 657 250 L657 217 Z" fill="url(#dev-skin)" stroke="#5C3928" strokeWidth="1.9" />
        <path d="M624 222 Q640 240 656 222 L656 234 Q640 244 624 235 Z" fill="#986043" opacity=".62" />
        <path d="M613 254 L623 246 Q640 262 657 246 L668 254" stroke="#2A2526" strokeWidth="1.7" fill="none" />
        <g ref={headRef}>
          <path d="M602 173 Q589 168 589 183 Q590 195 602 195" fill="#C48A63" stroke="#62412E" strokeWidth="1.8" />
          <path d="M678 173 Q691 168 691 182 Q690 195 678 195" fill="#AE704C" stroke="#62412E" strokeWidth="1.8" />
          <path d="M597 176 Q593 181 599 187 M683 176 Q687 181 681 187" stroke="#925B3E" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <path d="M599 160 Q599 135 613 126 Q640 110 667 126 Q681 138 681 161
                   L677 187 Q674 205 659 217 L648 225 Q640 229 632 225 L621 217 Q606 205 603 187 Z"
            fill="url(#dev-skin)" stroke="#543629" strokeWidth="2.1" strokeLinejoin="round" />
          {/* Angular but natural cheekbone and jaw planes, not an oversized circular face. */}
          <path d="M667 133 Q683 146 679 176 L676 193 Q671 211 650 225 L641 228 Q649 214 656 206 Q666 193 667 175 Z"
            fill="#A96C4C" opacity=".23" />
          <path d="M606 161 Q603 181 610 194 Q615 205 625 211" stroke="#F0C69D" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity=".58"/>
          <path d="M611 192 Q619 196 626 193 M654 193 Q662 196 670 191" stroke="#A46549" strokeWidth="1.2" fill="none" opacity=".55" strokeLinecap="round" />
          <path d="M610 161 Q619 156 629 160 M651 160 Q661 156 670 161"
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
          <path d="M639 174 Q637 183 634 189 Q638 192 644 190 M644 190 Q646 188 648 189"
            stroke="#936046" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M628 197 Q634 194 639 196 Q644 194 652 197" stroke="#61412F" strokeWidth="1.5" strokeLinecap="round" opacity=".78" fill="none" />
          <path d="M624 212 Q632 220 640 221 Q648 220 656 212" stroke="#674631" strokeWidth="1.55" strokeLinecap="round" opacity=".53" fill="none" />
          <path d="M635 213 Q640 215 645 213" stroke="#674631" strokeWidth="1.35" strokeLinecap="round" opacity=".58" fill="none" />
          {isSmiling ? (
            <g>
              <path d="M628 200 Q640 205 652 199 Q647 211 639 210 Q632 209 628 200Z" fill="#70432E" stroke="#65412E" strokeWidth=".8" />
              <path d="M631 201 Q640 204 649 201 L647 205 Q640 207 633 204 Z" fill="#F4DDBD" />
            </g>
          ) : (
            <path d="M630 202 Q640 206 650 202 M636 207 Q641 209 645 207" stroke="#75482F" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          )}
          <path d="M628 218 Q640 222 651 217" stroke="#B17A54" strokeWidth="1.1" opacity=".55" fill="none" strokeLinecap="round" />

          {/* Reference-inspired black quiff: lifted front, swept top and tapered sides. */}
          <path d="M598 170 Q591 159 593 143 Q587 130 596 117 Q604 103 621 98
                   Q636 88 654 91 Q670 89 681 104 Q694 114 689 137 L683 167 L677 158
                   L675 140 Q666 128 651 126 Q635 126 622 139 Q611 146 607 156 L605 167 Z"
            fill="url(#dev-hair)" stroke="#211C1B" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M598 133 Q607 110 631 105 Q652 99 672 109 M602 140 Q615 119 638 115 Q655 109 676 120
                   M612 132 Q632 119 650 120 M680 129 Q683 142 680 153"
            stroke="#51443C" strokeWidth="1.65" fill="none" strokeLinecap="round" opacity=".75" />
          <path d="M614 109 Q633 98 651 101 M623 114 Q640 104 661 109"
            stroke="#756052" strokeWidth="1.05" fill="none" strokeLinecap="round" opacity=".48" />
          <path d="M602 153 L601 163 M678 150 L681 163" stroke="#211B19" strokeWidth="2.8" strokeLinecap="round" />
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
