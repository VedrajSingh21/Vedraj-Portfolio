import React from "react";

interface BackgroundTypographyProps {
  innerRef: React.RefObject<HTMLDivElement | null>;
}

const LETTERS = [
  { char: "R", colorClass: "text-[#C94D20]/34" },
  { char: "e", colorClass: "text-[#B95B35]/39" },
  { char: "s", colorClass: "text-[#71351F]/31" },
  { char: "o", colorClass: "text-[#C94D20]/34" },
  { char: "u", colorClass: "text-[#9A4824]/36" },
  { char: "r", colorClass: "text-[#B95B35]/39" },
  { char: "c", colorClass: "text-[#71351F]/31" },
  { char: "e", colorClass: "text-[#C94D20]/34" },
  { char: "f", colorClass: "text-[#B95B35]/39" },
  { char: "u", colorClass: "text-[#71351F]/31" },
  { char: "l", colorClass: "text-[#C94D20]/34" },
];

export const BackgroundTypography: React.FC<BackgroundTypographyProps> = ({
  innerRef,
}) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[3] flex items-end justify-center pb-[clamp(135px,19.5vh,215px)]"
    >
      <div
        ref={innerRef}
        className="relative flex w-full flex-col items-center will-change-transform"
      >
        <div
          data-background-word="resourceful"
          className="font-serif text-[14.4vw] md:text-[clamp(6.8rem,16.8vw,19.5rem)] leading-[0.85] font-black tracking-[-0.042em] whitespace-nowrap select-none"
          style={{
            fontVariationSettings: '"opsz" 144',
            textShadow: "0 6px 24px rgba(113, 53, 31, 0.08)",
          }}
        >
          {LETTERS.map((item, idx) => (
            <span key={idx} className={`inline-block ${item.colorClass}`}>
              {item.char}
            </span>
          ))}
        </div>

        {/* Subtle hand-drawn underline strokes */}
        <svg
          className="mt-1 h-[clamp(24px,3.2vh,42px)] w-[min(92vw,1640px)]"
          viewBox="0 0 1600 60"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M40,26 C340,42 620,14 960,28 C1240,39 1440,22 1560,30"
            stroke="#C94D20"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M190,42 C520,28 890,48 1390,34"
            stroke="#71351F"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="10 8"
            opacity="0.35"
          />
        </svg>
      </div>
    </div>
  );
};
