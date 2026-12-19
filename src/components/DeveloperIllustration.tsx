import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export const DeveloperIllustration: React.FC = () => {
  const rootRef = useRef<SVGGElement>(null);
  const bodyGroupRef = useRef<SVGGElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const leftArmRef = useRef<SVGGElement>(null);
  const rightArmRef = useRef<SVGGElement>(null);
  const legsRef = useRef<SVGGElement>(null);
  const leftLegRef = useRef<SVGPathElement>(null);
  const rightLegRef = useRef<SVGPathElement>(null);
  const notebookPropRef = useRef<SVGGElement>(null);
  const penPropRef = useRef<SVGGElement>(null);
  const chinHandRef = useRef<SVGGElement>(null);
  const thoughtBubbleRef = useRef<SVGGElement>(null);
  const questionMarkRef = useRef<SVGTextElement>(null);
  const lightbulbRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Initial resting states
      gsap.set([notebookPropRef.current, penPropRef.current], {
        opacity: 0,
        scale: 0.85,
        transformOrigin: "center center",
      });
      gsap.set(chinHandRef.current, { opacity: 0 });
      gsap.set(legsRef.current, { opacity: 0 });
      gsap.set(thoughtBubbleRef.current, { opacity: 0, scale: 0.7, y: 10 });
      gsap.set(lightbulbRef.current, { opacity: 0, scale: 0.6 });

      const master = gsap.timeline({ repeat: -1 });

      // =========================================================
      // ACT 1 (0s - 3.6s): Actively Working / Typing on Laptop
      // =========================================================
      master
        .addLabel("work")
        .to(bodyGroupRef.current, {
          x: 0,
          y: 0,
          duration: 0.45,
          ease: "power2.out",
        })
        .to(
          headRef.current,
          { rotate: 2, y: 2, duration: 0.35, ease: "power2.out" },
          "<"
        )
        // Rapid alternating typing on left & right arms
        .to(
          leftArmRef.current,
          {
            y: -5,
            rotate: 3,
            duration: 0.14,
            repeat: 19,
            yoyo: true,
            ease: "sine.inOut",
          },
          "work+=0.2"
        )
        .to(
          rightArmRef.current,
          {
            y: -5,
            rotate: -3,
            duration: 0.15,
            repeat: 18,
            yoyo: true,
            ease: "sine.inOut",
          },
          "work+=0.28"
        );

      // =========================================================
      // ACT 2 (3.6s - 7.4s): Picks Up Notebook & Takes Notes
      // =========================================================
      master
        .addLabel("notes", "+=0.15")
        .to(headRef.current, {
          rotate: -4,
          y: 4,
          duration: 0.4,
          ease: "power2.inOut",
        })
        .to(
          [notebookPropRef.current, penPropRef.current],
          {
            opacity: 1,
            scale: 1,
            duration: 0.35,
            ease: "back.out(1.6)",
          },
          "notes+=0.1"
        )
        // Left arm holds notebook steady, right arm scribbles notes
        .to(
          leftArmRef.current,
          { y: -10, rotate: -6, duration: 0.35, ease: "power2.out" },
          "notes+=0.1"
        )
        .to(
          rightArmRef.current,
          { y: -14, x: -12, rotate: -10, duration: 0.35, ease: "power2.out" },
          "notes+=0.1"
        )
        // Scribbling motion on pen & right arm
        .to(
          [rightArmRef.current, penPropRef.current],
          {
            x: "+=10",
            y: "+=4",
            rotate: "+=6",
            duration: 0.18,
            repeat: 11,
            yoyo: true,
            ease: "sine.inOut",
          },
          "notes+=0.45"
        )
        // Put notebook & pen away
        .to(
          [notebookPropRef.current, penPropRef.current],
          {
            opacity: 0,
            scale: 0.85,
            duration: 0.3,
            ease: "power2.in",
          },
          "+=0.1"
        );

      // =========================================================
      // ACT 3 (7.4s - 12.6s): Stands Up, Walks & Thinks
      // =========================================================
      master
        .addLabel("walk")
        // Stand up from chair
        .to(legsRef.current, { opacity: 1, duration: 0.25 }, "walk")
        .to(
          bodyGroupRef.current,
          { y: -62, duration: 0.55, ease: "power2.out" },
          "walk"
        )
        .to(
          leftArmRef.current,
          { y: -4, x: 0, rotate: 0, opacity: 0.15, duration: 0.3 },
          "walk"
        )
        .to(
          rightArmRef.current,
          { y: 12, x: 0, rotate: -8, duration: 0.35 },
          "walk"
        )
        // Hand to chin in thinking pose
        .to(chinHandRef.current, { opacity: 1, duration: 0.3 }, "walk+=0.25")
        .to(
          headRef.current,
          { rotate: -6, y: 0, duration: 0.4, ease: "power2.inOut" },
          "walk+=0.25"
        )
        // Thought bubble with "?" appears
        .to(
          thoughtBubbleRef.current,
          { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "back.out(1.6)" },
          "walk+=0.35"
        )
        .set(questionMarkRef.current, { opacity: 1 }, "walk+=0.35")
        .set(lightbulbRef.current, { opacity: 0, scale: 0.6 }, "walk+=0.35")

        // Walk left while thinking
        .to(
          bodyGroupRef.current,
          { x: -135, duration: 1.45, ease: "sine.inOut" },
          "walk+=0.55"
        )
        // Walking step bounce & leg swing
        .to(
          bodyGroupRef.current,
          { y: -68, duration: 0.24, repeat: 13, yoyo: true, ease: "sine.inOut" },
          "walk+=0.55"
        )
        .to(
          leftLegRef.current,
          {
            rotate: 12,
            duration: 0.24,
            repeat: 13,
            yoyo: true,
            ease: "sine.inOut",
            transformOrigin: "622px 350px",
          },
          "walk+=0.55"
        )
        .to(
          rightLegRef.current,
          {
            rotate: -12,
            duration: 0.24,
            repeat: 13,
            yoyo: true,
            ease: "sine.inOut",
            transformOrigin: "658px 350px",
          },
          "walk+=0.55"
        )
        // Walk right across behind desk
        .to(
          bodyGroupRef.current,
          { x: 115, duration: 1.6, ease: "sine.inOut" },
          "walk+=2.05"
        )
        // Eureka moment! "?" turns into glowing golden lightbulb
        .to(
          questionMarkRef.current,
          { opacity: 0, duration: 0.18 },
          "walk+=3.15"
        )
        .to(
          lightbulbRef.current,
          { opacity: 1, scale: 1.08, duration: 0.3, ease: "back.out(2)" },
          "walk+=3.25"
        )
        .to(
          headRef.current,
          { rotate: 3, duration: 0.25, ease: "power2.out" },
          "walk+=3.25"
        )

        // Walk back to chair & sit down
        .to(
          bodyGroupRef.current,
          { x: 0, duration: 1.15, ease: "power2.inOut" },
          "walk+=3.7"
        )
        .to(
          thoughtBubbleRef.current,
          { opacity: 0, scale: 0.75, duration: 0.3 },
          "walk+=4.3"
        )
        .to(chinHandRef.current, { opacity: 0, duration: 0.25 }, "walk+=4.5")
        .to(
          leftArmRef.current,
          { opacity: 1, y: 0, duration: 0.3 },
          "walk+=4.6"
        )
        .to(
          rightArmRef.current,
          { x: 0, y: 0, rotate: 0, duration: 0.3 },
          "walk+=4.6"
        )
        .to(
          bodyGroupRef.current,
          { y: 0, duration: 0.5, ease: "power2.inOut" },
          "walk+=4.75"
        )
        .to(legsRef.current, { opacity: 0, duration: 0.2 }, "walk+=4.85");
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <g ref={rootRef} id="layer-5-character">
      {/* Desk chair remains anchored behind character */}
      <path
        d="M525 225 C525 182, 558 158, 640 158 C722 158, 755 182, 755 225 L762 356 L518 356 Z"
        fill="#71351F"
        stroke="#3A1D13"
        strokeWidth="3.2"
      />
      <path
        d="M542 228 C542 194, 570 174, 640 174 C710 174, 738 194, 738 228 L742 346 L538 346 Z"
        fill="#8D4529"
        opacity="0.7"
      />

      {/* Animated Character Body Group */}
      <g ref={bodyGroupRef}>
        {/* Standing / Walking Legs (visible when he stands up to pace) */}
        <g ref={legsRef}>
          <path
            ref={leftLegRef}
            d="M608 350 L602 440 L628 440 L632 350 Z"
            fill="#582817"
            stroke="#241009"
            strokeWidth="2.8"
          />
          <path
            ref={rightLegRef}
            d="M648 350 L652 440 L678 440 L672 350 Z"
            fill="#472012"
            stroke="#241009"
            strokeWidth="2.8"
          />
        </g>

        {/* Character Shoulders & Dark Chocolate Hoodie */}
        <path
          d="M506 372 C510 296, 548 258, 640 258 C732 258, 770 296, 774 372 Z"
          fill="#3A1D13"
          stroke="#241009"
          strokeWidth="3.2"
        />
        <path
          d="M578 265 C592 246, 616 244, 640 256 C664 244, 688 246, 702 265 C685 282, 662 288, 640 288 C618 288, 595 282, 578 265 Z"
          fill="#4B271B"
          stroke="#241009"
          strokeWidth="2.6"
        />
        <path
          d="M618 285 C615 308, 613 328, 615 344"
          stroke="#F4C49B"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.82"
        />
        <path
          d="M662 285 C665 308, 667 328, 665 344"
          stroke="#F4C49B"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.82"
        />

        {/* Left Arm & Hand (typing / holding notebook) */}
        <g ref={leftArmRef} style={{ transformOrigin: "524px 324px" }}>
          <path
            d="M524 318 C500 338, 506 364, 538 368 L584 366"
            fill="#3A1D13"
            stroke="#241009"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M580 356 C592 352, 602 358, 604 366 L574 368 Z"
            fill="#E8B48A"
            stroke="#3A1D13"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>

        {/* Right Arm & Hand (typing / scribbling notes) */}
        <g ref={rightArmRef} style={{ transformOrigin: "756px 324px" }}>
          <path
            d="M756 318 C780 338, 774 364, 742 368 L696 366"
            fill="#3A1D13"
            stroke="#241009"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M700 356 C688 352, 678 358, 676 366 L706 368 Z"
            fill="#E8B48A"
            stroke="#3A1D13"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>

        {/* Act 2 Props: Handheld Notebook & Pen */}
        <g ref={notebookPropRef} transform="translate(556, 306)">
          <rect
            x="0"
            y="0"
            width="68"
            height="48"
            rx="4"
            transform="rotate(-8 34 24)"
            fill="#F8E4C5"
            stroke="#3A1D13"
            strokeWidth="2.4"
          />
          <line
            x1="10"
            y1="14"
            x2="54"
            y2="8"
            stroke="#C94D20"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="12"
            y1="24"
            x2="56"
            y2="18"
            stroke="#71351F"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <line
            x1="14"
            y1="34"
            x2="46"
            y2="30"
            stroke="#71351F"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>

        <g ref={penPropRef} transform="translate(612, 294)">
          <rect
            x="0"
            y="0"
            width="7"
            height="36"
            rx="2"
            transform="rotate(28 3 18)"
            fill="#C94D20"
            stroke="#3A1D13"
            strokeWidth="1.8"
          />
          <polygon
            points="0,34 7,34 3.5,42"
            transform="rotate(28 3 18)"
            fill="#E6B45D"
            stroke="#3A1D13"
            strokeWidth="1.4"
          />
        </g>

        {/* Neck */}
        <path
          d="M620 226 L620 260 C630 268, 650 268, 660 260 L660 226 Z"
          fill="#DDA074"
          stroke="#3A1D13"
          strokeWidth="2.6"
        />
        <path
          d="M622 232 C632 244, 648 244, 658 232 L658 242 C648 250, 632 250, 622 242 Z"
          fill="#B9764E"
          opacity="0.6"
        />

        {/* Head Group */}
        <g ref={headRef} style={{ transformOrigin: "640px 236px" }}>
          <ellipse
            cx="584"
            cy="186"
            rx="10"
            ry="13"
            fill="#DDA074"
            stroke="#3A1D13"
            strokeWidth="2.6"
          />
          <ellipse
            cx="696"
            cy="186"
            rx="10"
            ry="13"
            fill="#DDA074"
            stroke="#3A1D13"
            strokeWidth="2.6"
          />

          <path
            d="M585 170 C585 124, 608 108, 640 108 C672 108, 695 124, 695 170 C695 212, 670 238, 640 238 C610 238, 585 212, 585 170 Z"
            fill="#E8B48A"
            stroke="#3A1D13"
            strokeWidth="3"
          />

          <ellipse cx="606" cy="198" rx="9" ry="5" fill="#C94D20" opacity="0.22" />
          <ellipse cx="674" cy="198" rx="9" ry="5" fill="#C94D20" opacity="0.22" />

          <path
            d="M604 162 Q616 157 626 161"
            stroke="#3A1D13"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M654 161 Q664 157 676 162"
            stroke="#3A1D13"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Eyes */}
          <circle cx="617" cy="179" r="4.2" fill="#3A1D13" />
          <circle cx="663" cy="179" r="4.2" fill="#3A1D13" />
          <circle cx="618.5" cy="177.5" r="1.4" fill="#F8E4C5" />
          <circle cx="664.5" cy="177.5" r="1.4" fill="#F8E4C5" />

          {/* Round Glasses */}
          <circle
            cx="617"
            cy="178"
            r="16.5"
            fill="#F8E4C5"
            fillOpacity="0.16"
            stroke="#3A1D13"
            strokeWidth="2.8"
          />
          <circle
            cx="663"
            cy="178"
            r="16.5"
            fill="#F8E4C5"
            fillOpacity="0.16"
            stroke="#3A1D13"
            strokeWidth="2.8"
          />
          <path
            d="M633.5 178 Q640 174 646.5 178"
            stroke="#3A1D13"
            strokeWidth="2.6"
            fill="none"
          />
          <path d="M585 175 L600.5 177" stroke="#3A1D13" strokeWidth="2.4" />
          <path d="M679.5 177 L695 175" stroke="#3A1D13" strokeWidth="2.4" />
          <path
            d="M607 170 L613 166"
            stroke="#F8E4C5"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M653 170 L659 166"
            stroke="#F8E4C5"
            strokeWidth="1.9"
            strokeLinecap="round"
          />

          <path
            d="M639 182 Q635 193 642 195"
            stroke="#71351F"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M631 209 Q641 214 652 208"
            stroke="#3A1D13"
            strokeWidth="2.3"
            strokeLinecap="round"
            fill="none"
          />

          {/* Thinking Hand on Chin (Act 3) */}
          <g ref={chinHandRef}>
            <path
              d="M558 292 C558 258, 566 232, 582 214 L596 220 C585 244, 580 268, 578 296 Z"
              fill="#4B271B"
              stroke="#241009"
              strokeWidth="2.6"
            />
            <path
              d="M578 228 C578 214, 590 206, 602 210 C608 214, 606 226, 596 232 Z"
              fill="#E8B48A"
              stroke="#3A1D13"
              strokeWidth="2.2"
            />
          </g>

          {/* Dark, messy, fluffy hair */}
          <path
            d="M578 168
               C568 142, 576 112, 596 98
               C598 82, 616 74, 632 82
               C644 68, 668 72, 676 88
               C696 86, 712 106, 706 130
               C714 144, 708 164, 696 172
               C692 152, 682 140, 668 134
               C656 144, 638 148, 622 138
               C606 146, 594 152, 586 168 Z"
            fill="#2E160E"
            stroke="#1F0E08"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M605 104 C616 94, 632 95, 642 106"
            stroke="#5A3021"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M652 94 C668 92, 682 102, 688 118"
            stroke="#5A3021"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M585 130 C588 116, 596 110, 608 112"
            stroke="#5A3021"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>

        {/* Act 3 Thought Bubble ("?" -> Golden Lightbulb!) */}
        <g ref={thoughtBubbleRef} transform="translate(706, 44)">
          <circle cx="-12" cy="54" r="4" fill="#F8E4C5" stroke="#3A1D13" strokeWidth="2" />
          <circle cx="0" cy="40" r="6" fill="#F8E4C5" stroke="#3A1D13" strokeWidth="2" />
          <path
            d="M12 18 C12 4, 28 -4, 44 2 C58 -6, 78 2, 78 18 C86 28, 76 44, 60 42 C46 50, 24 46, 18 36 C6 36, 4 22, 12 18 Z"
            fill="#F8E4C5"
            stroke="#3A1D13"
            strokeWidth="2.4"
          />
          <text
            ref={questionMarkRef}
            x="45"
            y="30"
            textAnchor="middle"
            fill="#C94D20"
            fontFamily="Fraunces, serif"
            fontSize="24"
            fontWeight="800"
          >
            ?
          </text>
          <g ref={lightbulbRef} transform="translate(45, 22)">
            <circle cx="0" cy="-2" r="9" fill="#E6B45D" stroke="#3A1D13" strokeWidth="2" />
            <rect x="-4" y="6" width="8" height="4" rx="1" fill="#71351F" />
            <path
              d="M0 -16 L0 -13 M-13 -4 L-10 -3 M13 -4 L10 -3 M-10 -13 L-7 -10 M10 -13 L7 -10"
              stroke="#C94D20"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </g>
      </g>
    </g>
  );
};
