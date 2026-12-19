import React from "react";
import { motion } from "motion/react";

export const WorkspaceElements: React.FC = () => {
  return (
    <g id="layer-6-workspace">
      {/* Warm Desk Lamp Light Cone */}
      <polygon
        id="lamp-beam"
        className="lamp-beam-ambient"
        points="358,158 418,142 605,368 295,368"
        fill="url(#lampLightGrad)"
      />

      {/* Desk Shadow / Floor Anchor */}
      <ellipse cx="640" cy="488" rx="495" ry="16" fill="#3A1D13" opacity="0.14" />

      {/* Wooden Desk Legs */}
      <rect
        x="200"
        y="405"
        width="24"
        height="82"
        rx="4"
        fill="#5A2817"
        stroke="#3A1D13"
        strokeWidth="2.8"
      />
      <rect
        x="1056"
        y="405"
        width="24"
        height="82"
        rx="4"
        fill="#5A2817"
        stroke="#3A1D13"
        strokeWidth="2.8"
      />
      <rect x="224" y="410" width="832" height="10" fill="#461E10" opacity="0.6" />

      {/* Wooden Desk Top Surface & Front Edge */}
      <path
        d="M152 368 L1128 368 C1136 368 1142 374 1142 382 L1142 388 L138 388 L138 382 C138 374 144 368 152 368 Z"
        fill="url(#woodTop)"
        stroke="#3A1D13"
        strokeWidth="3"
      />
      <rect
        x="138"
        y="386"
        width="1004"
        height="24"
        rx="5"
        fill="url(#woodFront)"
        stroke="#3A1D13"
        strokeWidth="3"
      />
      <path
        d="M210 396 Q310 393 410 397 M690 398 Q810 394 920 399"
        stroke="#3A1D13"
        strokeWidth="1.6"
        opacity="0.35"
        strokeLinecap="round"
      />

      {/* LEFT: Messy Stack of Books (slightly askew + sticky tabs) */}
      <g id="books-stack" transform="translate(172, 294)">
        <rect
          x="0"
          y="50"
          width="142"
          height="24"
          rx="4"
          fill="#71351F"
          stroke="#3A1D13"
          strokeWidth="2.6"
        />
        <rect x="10" y="54" width="122" height="16" rx="2" fill="#8B4328" opacity="0.45" />
        {/* Bookmark tab sticking out */}
        <polygon points="128,46 138,46 136,56 126,56" fill="#E6B45D" stroke="#3A1D13" strokeWidth="1.5" />
        <text
          x="71"
          y="66"
          textAnchor="middle"
          fill="#F8E4C5"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="0.4"
        >
          Computer Science
        </text>

        <rect
          x="5"
          y="26"
          width="128"
          height="24"
          rx="4"
          transform="rotate(-1.5 69 38)"
          fill="#C94D20"
          stroke="#3A1D13"
          strokeWidth="2.6"
        />
        <text
          x="69"
          y="42"
          textAnchor="middle"
          transform="rotate(-1.5 69 38)"
          fill="#F8E4C5"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="0.4"
        >
          System Design
        </text>

        <rect
          x="16"
          y="2"
          width="118"
          height="24"
          rx="4"
          transform="rotate(2.2 75 14)"
          fill="#E6B45D"
          stroke="#3A1D13"
          strokeWidth="2.6"
        />
        <text
          x="73"
          y="18"
          textAnchor="middle"
          transform="rotate(2.2 75 14)"
          fill="#3A1D13"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="9.5"
          fontWeight="700"
          letterSpacing="0.3"
        >
          Machine Learning
        </text>
      </g>

      {/* LEFT: Potted Green Plant (warm olive/sage) */}
      <g id="potted-plant" transform="translate(210, 212)">
        <path
          d="M36 52 C18 32, 6 22, 14 8 C26 12, 34 28, 38 48 Z"
          fill="#6E7541"
          stroke="#3A1D13"
          strokeWidth="2.4"
        />
        <path
          d="M40 48 C34 24, 38 4, 52 2 C58 18, 52 36, 44 50 Z"
          fill="#828A4E"
          stroke="#3A1D13"
          strokeWidth="2.4"
        />
        <path
          d="M44 52 C58 34, 74 26, 80 34 C72 48, 58 54, 46 54 Z"
          fill="#6E7541"
          stroke="#3A1D13"
          strokeWidth="2.4"
        />
        <path
          d="M34 52 C16 46, 4 46, 2 56 C14 62, 26 58, 36 54 Z"
          fill="#596033"
          stroke="#3A1D13"
          strokeWidth="2.4"
        />
        <path
          d="M18 52 L64 52 L57 84 L25 84 Z"
          fill="#B95B35"
          stroke="#3A1D13"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <rect
          x="14"
          y="46"
          width="54"
          height="10"
          rx="3"
          fill="#C96A42"
          stroke="#3A1D13"
          strokeWidth="2.6"
        />
      </g>

      {/* LEFT-CENTER: Adjustable Desk Lamp */}
      <g id="desk-lamp" transform="translate(290, 92)">
        <ellipse cx="48" cy="274" rx="34" ry="8" fill="#71351F" stroke="#3A1D13" strokeWidth="2.6" />
        <path
          d="M24 272 C26 260, 70 260, 72 272 Z"
          fill="#B95B35"
          stroke="#3A1D13"
          strokeWidth="2.4"
        />
        <line x1="48" y1="262" x2="22" y2="150" stroke="#3A1D13" strokeWidth="7" strokeLinecap="round" />
        <line x1="48" y1="262" x2="22" y2="150" stroke="#B95B35" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="22" cy="150" r="7" fill="#E99A37" stroke="#3A1D13" strokeWidth="2.6" />
        <line x1="22" y1="150" x2="78" y2="60" stroke="#3A1D13" strokeWidth="6.5" strokeLinecap="round" />
        <line x1="22" y1="150" x2="78" y2="60" stroke="#C94D20" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="78" cy="60" r="6" fill="#E99A37" stroke="#3A1D13" strokeWidth="2.4" />
        <path
          d="M66 56 C78 38, 108 38, 122 60 L132 76 L62 96 Z"
          fill="#C94D20"
          stroke="#3A1D13"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <ellipse
          cx="97"
          cy="86"
          rx="22"
          ry="9"
          transform="rotate(-16 97 86)"
          fill="#E6B45D"
          stroke="#3A1D13"
          strokeWidth="2"
        />
        <circle cx="96" cy="88" r="8" fill="#F8E4C5" />
      </g>

      {/* MESSY DETAIL 1: Loose scribbled notes & coaster under mug */}
      <g id="messy-left-papers" transform="translate(362, 354)">
        <polygon points="0,12 58,7 66,18 8,20" fill="#FBF0DC" stroke="#3A1D13" strokeWidth="1.8" />
        <line x1="10" y1="13" x2="48" y2="11" stroke="#C94D20" strokeWidth="1.4" opacity="0.7" />
        <polygon points="16,15 74,10 80,18 22,21" fill="#F4C49B" stroke="#3A1D13" strokeWidth="1.8" />
      </g>

      {/* CENTER-LEFT: Coffee Mug with Steam on a cork coaster */}
      <g id="coffee-mug" transform="translate(432, 314)">
        <ellipse cx="23" cy="54" rx="22" ry="4" fill="#B95B35" stroke="#3A1D13" strokeWidth="1.8" />
        <path
          className="steam-line"
          d="M16 -6 Q10 -16 18 -24 Q24 -32 18 -40"
          stroke="#71351F"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          className="steam-line"
          d="M29 -4 Q24 -14 31 -22 Q36 -29 30 -36"
          stroke="#C94D20"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.4"
        />
        <path d="M40 16 C52 16, 52 38, 40 38" stroke="#3A1D13" strokeWidth="3.2" fill="none" />
        <rect x="4" y="8" width="38" height="46" rx="6" fill="#F8E4C5" stroke="#3A1D13" strokeWidth="2.8" />
        <rect x="4" y="24" width="38" height="14" fill="#E99A37" opacity="0.35" />
        <ellipse cx="23" cy="10" rx="16" ry="4" fill="#71351F" stroke="#3A1D13" strokeWidth="2" />
      </g>

      {/* MESSY DETAIL 2: Coiled charging cable from laptop */}
      <path
        d="M524 364 C500 364, 492 374, 476 372 C464 370, 466 360, 478 362 C488 364, 488 378, 468 380"
        stroke="#3A1D13"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />

      {/* CENTER: Open Laptop with V Lettermark & subtle active screen pulse */}
      <g id="laptop" transform="translate(524, 240)">
        <motion.ellipse
          cx="116"
          cy="126"
          rx="108"
          ry="12"
          fill="url(#screenGlow)"
          animate={{ opacity: [0.65, 1, 0.72, 0.95, 0.65] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <path
          d="M22 10 C22 4, 27 0, 34 0 L198 0 C205 0, 210 4, 210 10 L218 118 L14 118 Z"
          fill="#F4C49B"
          stroke="#3A1D13"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path d="M30 8 L199 8 L206 112 L24 112 Z" fill="#F8E4C5" opacity="0.55" />
        {/* Sticky note stuck to top-right corner of laptop lid */}
        <polygon
          points="196,-6 220,-2 216,18 192,14"
          fill="#E6B45D"
          stroke="#3A1D13"
          strokeWidth="1.8"
        />
        <line x1="198" y1="3" x2="213" y2="5" stroke="#3A1D13" strokeWidth="1.3" opacity="0.65" />

        <g transform="translate(101, 44)">
          <circle cx="15" cy="15" r="15" fill="#F8E4C5" stroke="#3A1D13" strokeWidth="2" />
          <path
            d="M9 10 L14.7 21.5 H15.3 L21 10"
            stroke="#C94D20"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <path
          d="M4 118 L228 118 L236 128 L-4 128 Z"
          fill="#71351F"
          stroke="#3A1D13"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </g>

      {/* RIGHT-CENTER: Pencil Holder with Stationery + scattered pens */}
      <g id="pencil-holder" transform="translate(808, 286)">
        <rect
          x="10"
          y="0"
          width="8"
          height="44"
          rx="1"
          transform="rotate(-10 14 22)"
          fill="#E6B45D"
          stroke="#3A1D13"
          strokeWidth="2"
        />
        <polygon
          points="10,0 18,0 14,-8"
          transform="rotate(-10 14 22)"
          fill="#F4C49B"
          stroke="#3A1D13"
          strokeWidth="1.6"
        />
        <rect
          x="26"
          y="-8"
          width="9"
          height="52"
          rx="1.5"
          transform="rotate(6 30 18)"
          fill="#C94D20"
          stroke="#3A1D13"
          strokeWidth="2"
        />
        <rect
          x="38"
          y="4"
          width="6"
          height="40"
          rx="1"
          transform="rotate(14 41 24)"
          fill="#71351F"
          stroke="#3A1D13"
          strokeWidth="2"
        />
        <path
          d="M6 34 L48 34 L44 82 L10 82 Z"
          fill="#E99A37"
          stroke="#3A1D13"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <line x1="8" y1="48" x2="46" y2="48" stroke="#3A1D13" strokeWidth="2" opacity="0.4" />
      </g>

      {/* MESSY DETAIL 3: Scattered pen & highlighter on desk */}
      <g transform="translate(768, 358)">
        <rect
          x="0"
          y="2"
          width="38"
          height="5.5"
          rx="2"
          transform="rotate(-8 19 5)"
          fill="#C94D20"
          stroke="#3A1D13"
          strokeWidth="1.7"
        />
        <rect
          x="44"
          y="4"
          width="32"
          height="6.5"
          rx="1.5"
          transform="rotate(12 60 7)"
          fill="#E6B45D"
          stroke="#3A1D13"
          strokeWidth="1.7"
        />
      </g>

      {/* RIGHT: Open Messy Sketchbook + Loose Papers + Crumpled Paper Ball */}
      <g id="messy-right-desk" transform="translate(874, 326)">
        {/* Open notebook slightly angled */}
        <polygon
          points="0,30 68,20 96,34 28,44"
          fill="#F8E4C5"
          stroke="#3A1D13"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon
          points="68,20 134,26 158,38 96,34"
          fill="#FBF0DC"
          stroke="#3A1D13"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Notebook spine & scribbles */}
        <line x1="68" y1="20" x2="96" y2="34" stroke="#71351F" strokeWidth="2.2" />
        <path
          d="M24 31 L56 26 M32 36 L62 31 M86 27 L122 30 M96 32 L130 35"
          stroke="#C94D20"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Stack of messy loose papers on far right */}
        <polygon
          points="148,26 218,18 232,34 162,42"
          fill="#F4C49B"
          stroke="#3A1D13"
          strokeWidth="2"
        />
        <polygon
          points="154,20 222,24 214,38 146,34"
          fill="#FBF0DC"
          stroke="#3A1D13"
          strokeWidth="2"
        />
        <line x1="164" y1="26" x2="206" y2="29" stroke="#71351F" strokeWidth="1.5" opacity="0.6" />

        {/* Crumpled paper ball */}
        <path
          d="M206 18 C202 10, 210 2, 218 4 C226 0, 234 8, 232 16 C236 22, 226 28, 218 25 C210 28, 202 22, 206 18 Z"
          fill="#F8E4C5"
          stroke="#3A1D13"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M212 10 L220 15 L226 9 M215 20 L222 16"
          stroke="#71351F"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.65"
        />
      </g>

      {/* Sticky note hanging off front edge of desk */}
      <polygon
        points="886,386 916,386 919,412 889,411"
        fill="#E6B45D"
        stroke="#3A1D13"
        strokeWidth="1.8"
      />
      <line x1="892" y1="395" x2="912" y2="395" stroke="#3A1D13" strokeWidth="1.4" opacity="0.6" />
      <line x1="892" y1="402" x2="908" y2="402" stroke="#C94D20" strokeWidth="1.4" opacity="0.7" />
    </g>
  );
};
