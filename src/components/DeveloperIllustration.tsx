import React from "react";
import { motion } from "motion/react";

export const DeveloperIllustration: React.FC = () => {
  return (
    <g id="layer-5-character">
      {/* Desk chair backrest behind character */}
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

      {/* Torso & shoulders leaning slightly into work with gentle breathing */}
      <motion.g
        animate={{ y: [0, -1.6, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      >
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

        {/* Left arm & hand actively typing on left side of keyboard */}
        <motion.g
          animate={{
            y: [0, -4, 0.5, -3, 0, -4.2, 0],
            rotate: [0, 1.8, -0.5, 1.4, 0, 1.6, 0],
          }}
          transition={{
            duration: 1.35,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "524px 324px" }}
        >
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
        </motion.g>

        {/* Right arm & hand actively typing on right side of keyboard (offset phase) */}
        <motion.g
          animate={{
            y: [-3, 0.5, -4, 0, -3.2, 0.5, -3],
            rotate: [-1.4, 0.5, -1.8, 0, -1.2, 0.4, -1.4],
          }}
          transition={{
            duration: 1.45,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "756px 324px" }}
        >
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
        </motion.g>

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

        {/* Head group with focused forward lean & micro-nods while coding */}
        <motion.g
          animate={{
            rotate: [0, 1.1, -0.5, 0.8, 0],
            y: [0, 1.5, 0.4, 1.2, 0],
          }}
          transition={{
            duration: 4.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "640px 236px" }}
        >
          {/* Ears */}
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

          {/* Head / Face */}
          <path
            d="M585 170 C585 124, 608 108, 640 108 C672 108, 695 124, 695 170 C695 212, 670 238, 640 238 C610 238, 585 212, 585 170 Z"
            fill="#E8B48A"
            stroke="#3A1D13"
            strokeWidth="3"
          />

          {/* Warm cheek blush */}
          <ellipse cx="606" cy="198" rx="9" ry="5" fill="#C94D20" opacity="0.22" />
          <ellipse cx="674" cy="198" rx="9" ry="5" fill="#C94D20" opacity="0.22" />

          {/* Expressive focused eyebrows */}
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

          {/* Eyes scanning code on laptop screen + natural blink */}
          <motion.g
            animate={{
              x: [-1.5, 1.8, -0.6, 1.4, -1.5],
              scaleY: [1, 1, 1, 0.12, 1],
            }}
            transition={{
              x: { duration: 2.9, repeat: Infinity, ease: "easeInOut" },
              scaleY: {
                duration: 4.5,
                times: [0, 0.9, 0.94, 0.97, 1],
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            style={{ transformOrigin: "640px 177px" }}
          >
            <circle cx="617" cy="179" r="4.2" fill="#3A1D13" />
            <circle cx="663" cy="179" r="4.2" fill="#3A1D13" />
            <circle cx="618.5" cy="177.5" r="1.4" fill="#F8E4C5" />
            <circle cx="664.5" cy="177.5" r="1.4" fill="#F8E4C5" />
          </motion.g>

          {/* Round Glasses + active screen reflection */}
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
          <motion.g
            animate={{ opacity: [0.4, 0.95, 0.5, 0.9, 0.4] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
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
          </motion.g>

          {/* Nose & focused slight smile */}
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
        </motion.g>
      </motion.g>
    </g>
  );
};
