import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface RetroForgeRadioProps {
  projectId: string;
  projectTitle: string;
  activeIndex: number;
  leverPulled: boolean;
}

const KNOB_RIDGES = Array.from({ length: 24 }, (_, i) => i * 15);

export const RetroForgeRadio: React.FC<RetroForgeRadioProps> = ({
  projectId,
  projectTitle,
  activeIndex,
  leverPulled,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const titleFontSize = projectTitle.length > 11 ? "14.5" : "17";
  const tuningRotation = activeIndex * 34 - 45;

  return (
    <motion.div
      data-bird-perch="radio"
      animate={
        prefersReducedMotion
          ? undefined
          : { scale: leverPulled ? 1.016 : 1 }
      }
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="relative mt-4 flex items-center justify-center rounded-2xl border border-rust/20 bg-gradient-to-b from-[#FBF0DE] via-[#F6E4C7] to-[#EDD0A8] p-4 shadow-[inset_0_2px_12px_rgba(92,40,18,0.1)]"
    >
      <svg
        viewBox="0 0 390 232"
        className="h-auto w-full overflow-visible"
        fill="none"
        role="img"
        aria-label="Realistic 1970s vintage Project Forge radio displaying the active project"
      >
        <defs>
          {/* Multi-layered Studio Table Contact Shadow */}
          <radialGradient id="studioShadowBroad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#210E07" stopOpacity="0.36" />
            <stop offset="55%" stopColor="#2E150B" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#2E150B" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="studioShadowTight" x1="120" y1="190" x2="332" y2="190" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1A0A04" stopOpacity="0.1" />
            <stop offset="20%" stopColor="#1A0A04" stopOpacity="0.58" />
            <stop offset="80%" stopColor="#1A0A04" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#1A0A04" stopOpacity="0.12" />
          </linearGradient>

          {/* Warm 1970s Molded Bakelite Base + Directional Studio Key-Light Falloff */}
          <linearGradient
            id="bakeliteBody"
            x1="115"
            y1="32"
            x2="335"
            y2="196"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#CF6234" />
            <stop offset="32%" stopColor="#BC5128" />
            <stop offset="72%" stopColor="#9C3F1E" />
            <stop offset="100%" stopColor="#6E2812" />
          </linearGradient>

          <radialGradient id="bakeliteKeyFalloff" cx="22%" cy="18%" r="78%">
            <stop offset="0%" stopColor="#F5BA8C" stopOpacity="0.24" />
            <stop offset="45%" stopColor="#D66D3D" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#2A0E06" stopOpacity="0.22" />
          </radialGradient>

          {/* Outer Molded Chamfer Bevel */}
          <linearGradient
            id="bakeliteBevel"
            x1="118"
            y1="36"
            x2="330"
            y2="192"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F2C296" stopOpacity="0.72" />
            <stop offset="35%" stopColor="#D1784B" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#2A1008" stopOpacity="0.82" />
          </linearGradient>

          {/* Soft Top Edge Light Catch */}
          <linearGradient id="topEdgeSheen" x1="125" y1="38" x2="318" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBE5CB" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#F4C49B" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F4C49B" stopOpacity="0" />
          </linearGradient>

          {/* Fine Molded Bakelite Surface Grain + Subtle Manufacturing Imperfections */}
          <filter id="bakeliteGrain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.92"
              numOctaves="4"
              seed="27"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="0.25 0 0 0 0.14
                      0 0.15 0 0 0.06
                      0 0 0.1 0 0.03
                      0 0 0 0.095 0"
            />
          </filter>

          {/* Left Acoustic Chute / Nozzle Cylindrical Shading */}
          <linearGradient id="chuteBody" x1="102" y1="92" x2="102" y2="138" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#AD512C" />
            <stop offset="20%" stopColor="#85361B" />
            <stop offset="68%" stopColor="#521F0F" />
            <stop offset="100%" stopColor="#2F1007" />
          </linearGradient>

          {/* Stepped Recessed Bezel & Inner Ambient Occlusion */}
          <linearGradient id="bezelFrame" x1="130" y1="50" x2="318" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#210C06" />
            <stop offset="50%" stopColor="#3B1A0E" />
            <stop offset="100%" stopColor="#6C331D" />
          </linearGradient>

          <linearGradient id="tintedGlass" x1="136" y1="54" x2="312" y2="134" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1C0B05" />
            <stop offset="45%" stopColor="#2C140C" />
            <stop offset="100%" stopColor="#140703" />
          </linearGradient>

          {/* Bezel Overhang Shadow onto Top/Left of Glass */}
          <linearGradient id="glassTopAO" x1="225" y1="55" x2="225" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0D0402" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#0D0402" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="glassLeftAO" x1="136" y1="95" x2="150" y2="95" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0D0402" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0D0402" stopOpacity="0" />
          </linearGradient>

          {/* Warm Amber Phosphor Illumination Pool */}
          <radialGradient id="amberPhosphorGlow" cx="50%" cy="54%" r="50%">
            <stop offset="0%" stopColor="#E99A37" stopOpacity="0.24" />
            <stop offset="55%" stopColor="#C94D20" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#140703" stopOpacity="0" />
          </radialGradient>

          {/* Soft Feathered Studio Softbox Reflection on Curved Glass */}
          <linearGradient id="softboxReflection" x1="142" y1="56" x2="245" y2="118" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF5E6" stopOpacity="0.11" />
            <stop offset="45%" stopColor="#F8E4C5" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#F8E4C5" stopOpacity="0" />
          </linearGradient>

          {/* Brushed Brass Collar Gradient */}
          <linearGradient id="brassRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F1D19C" />
            <stop offset="30%" stopColor="#D39D4A" />
            <stop offset="70%" stopColor="#8F5E21" />
            <stop offset="100%" stopColor="#4F2F0F" />
          </linearGradient>

          {/* Concave Molded Knob Cap */}
          <radialGradient id="knobCap" cx="32%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#562B1B" />
            <stop offset="58%" stopColor="#2E140B" />
            <stop offset="100%" stopColor="#160804" />
          </radialGradient>

          {/* Anisotropic Brushed Chrome Antenna Rod */}
          <linearGradient id="chromeRod" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6D5443" />
            <stop offset="22%" stopColor="#D8C2AC" />
            <stop offset="38%" stopColor="#FFF7EA" />
            <stop offset="56%" stopColor="#B49579" />
            <stop offset="82%" stopColor="#6B503F" />
            <stop offset="100%" stopColor="#3B281D" />
          </linearGradient>

          {/* Glossy Bakelite Ball Tip */}
          <radialGradient id="antennaTip" cx="32%" cy="28%" r="70%">
            <stop offset="0%" stopColor="#EB8B54" />
            <stop offset="48%" stopColor="#BE461D" />
            <stop offset="100%" stopColor="#4F1808" />
          </radialGradient>

          <filter id="softBlur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
          <filter id="tightBlur" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="1.6" />
          </filter>

          <clipPath id="radioBodyClip">
            <rect x="118" y="38" width="214" height="152" rx="20" />
          </clipPath>
          <clipPath id="screenGlassClip">
            <rect x="136" y="55" width="178" height="80" rx="8" />
          </clipPath>
        </defs>

        {/* =========================================================
            STUDIO TABLE CONTACT SHADOWS (Layered AO + Falloff)
           ========================================================= */}
        <ellipse
          cx="228"
          cy="197"
          rx="118"
          ry="13"
          fill="url(#studioShadowBroad)"
        />
        <rect
          x="128"
          y="189"
          width="196"
          height="6"
          rx="3"
          fill="url(#studioShadowTight)"
          filter="url(#tightBlur)"
        />

        {/* Molded Rubber Feet with Ground Contact AO */}
        <ellipse cx="147" cy="193" rx="12" ry="2.2" fill="#170804" fillOpacity="0.65" />
        <rect x="136" y="187" width="22" height="5.5" rx="2.5" fill="#230F08" />
        <ellipse cx="303" cy="193" rx="12" ry="2.2" fill="#170804" fillOpacity="0.65" />
        <rect x="292" y="187" width="22" height="5.5" rx="2.5" fill="#230F08" />

        {/* Left-Shooting Launch Beam (preserved interaction) */}
        <motion.path
          d="M88 114 L8 114"
          stroke="#C94D20"
          strokeWidth="3.2"
          strokeDasharray="8 6"
          strokeLinecap="round"
          animate={
            prefersReducedMotion ? undefined : { strokeDashoffset: [0, -28] }
          }
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <polygon points="14,107 0,114 14,121" fill="#C94D20" />

        {/* Left Protruding Acoustic Nozzle with Mounting Collar & AO */}
        <ellipse cx="116" cy="116" rx="5" ry="22" fill="#240D06" fillOpacity="0.48" filter="url(#tightBlur)" />
        <path
          d="M88 94 L118 98 L118 132 L88 136 Z"
          fill="url(#chuteBody)"
          stroke="#2A1108"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <ellipse cx="88" cy="115" rx="4.5" ry="21" fill="#2D1209" stroke="#7A381F" strokeWidth="1" />
        <ellipse cx="88.6" cy="115" rx="2.5" ry="15" fill="#120603" />
        <rect x="113" y="95" width="7" height="40" rx="2" fill="#461D10" />

        {/* =========================================================
            MAIN 1970s MOLDED BAKELITE RADIO BODY
           ========================================================= */}
        <rect
          x="118"
          y="38"
          width="214"
          height="152"
          rx="20"
          fill="url(#bakeliteBody)"
        />
        {/* Soft Directional Studio Light Falloff Overlay */}
        <rect
          x="118"
          y="38"
          width="214"
          height="152"
          rx="20"
          fill="url(#bakeliteKeyFalloff)"
        />
        {/* Fine Molded Plastic Grain Texture */}
        <rect
          x="118"
          y="38"
          width="214"
          height="152"
          rx="20"
          filter="url(#bakeliteGrain)"
          clipPath="url(#radioBodyClip)"
        />
        {/* Outer Chamfered Bevel Rim */}
        <rect
          x="118"
          y="38"
          width="214"
          height="152"
          rx="20"
          stroke="url(#bakeliteBevel)"
          strokeWidth="2.2"
        />
        {/* Subtle Perimeter Molded Parting Seam */}
        <rect
          x="121.5"
          y="41.5"
          width="207"
          height="145"
          rx="17"
          stroke="#3A170B"
          strokeOpacity="0.22"
          strokeWidth="0.8"
        />

        {/* Upper-Left Key Light Rim Catch */}
        <path
          d="M126 56 C126 45, 134 40, 146 40 L312 40 C321 40, 327 44, 329 52"
          stroke="url(#topEdgeSheen)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Subtle Lower Chassis Seam Line */}
        <line
          x1="126"
          y1="142"
          x2="324"
          y2="142"
          stroke="#3B160B"
          strokeOpacity="0.48"
          strokeWidth="1.1"
        />
        <line
          x1="126"
          y1="143.1"
          x2="324"
          y2="143.1"
          stroke="#F4C49B"
          strokeOpacity="0.18"
          strokeWidth="0.8"
        />

        {/* Recessed Molded Speaker Vent Slots with Subtle Edge Catch */}
        {[0, 1, 2, 3].map((slot) => (
          <g key={slot}>
            <rect
              x={206 + slot * 9.5}
              y="156"
              width="4.4"
              height="17"
              rx="2.2"
              fill="#2B1008"
            />
            <line
              x1={210.6 + slot * 9.5}
              y1="158"
              x2={210.6 + slot * 9.5}
              y2="171"
              stroke="#E69B6A"
              strokeOpacity="0.2"
              strokeWidth="0.7"
            />
          </g>
        ))}

        {/* =========================================================
            RECESSED DARK-TINTED GLASS DISPLAY
           ========================================================= */}
        {/* Outer Bezel AO Shadow on Bakelite Face */}
        <rect
          x="130"
          y="49.5"
          width="190"
          height="92"
          rx="12"
          fill="#240D06"
          fillOpacity="0.32"
          filter="url(#tightBlur)"
        />
        {/* Outer Stepped Bezel */}
        <rect
          x="131"
          y="50"
          width="188"
          height="90"
          rx="11"
          fill="url(#bezelFrame)"
          stroke="#1E0B05"
          strokeWidth="1.3"
        />

        {/* Inner Bezel Shadow Lip (Glass Thickness) */}
        <rect
          x="134"
          y="53"
          width="182"
          height="84"
          rx="9"
          fill="#120603"
        />

        {/* Deep Chocolate-Brown Tinted Glass */}
        <rect
          x="136"
          y="55"
          width="178"
          height="80"
          rx="8"
          fill="url(#tintedGlass)"
        />

        {/* Warm Amber Illumination Pool (Pulses on Project Switch) */}
        <motion.rect
          x="136"
          y="55"
          width="178"
          height="80"
          rx="8"
          fill="url(#amberPhosphorGlow)"
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: leverPulled ? [0.55, 1, 0.85] : [0.76, 0.92, 0.76] }
          }
          transition={{
            duration: leverPulled ? 0.38 : 2.6,
            repeat: leverPulled ? 0 : Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Subtle CRT Scanlines inside Glass */}
        <g clipPath="url(#screenGlassClip)" opacity="0.14">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((line) => (
            <line
              key={line}
              x1="136"
              y1={58 + line * 6.5}
              x2="314"
              y2={58 + line * 6.5}
              stroke="#000000"
              strokeWidth="1"
            />
          ))}
        </g>

        {/* Illuminated Amber Status Text with Brief CRT Flicker */}
        <motion.g
          key={`flicker-${projectId}`}
          initial={prefersReducedMotion ? false : { opacity: 0.45 }}
          animate={{ opacity: [0.45, 0.98, 0.72, 1] }}
          transition={{ duration: 0.28, times: [0, 0.3, 0.55, 1] }}
        >
          <text
            x="225"
            y="81"
            textAnchor="middle"
            fill="#E99A37"
            fontFamily="monospace"
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="1.1"
          >
            NOW FORGING:
          </text>

          <AnimatePresence mode="wait">
            <motion.text
              key={projectId}
              x="225"
              y="109"
              textAnchor="middle"
              fill="#F8E4C5"
              fontFamily="Fraunces, serif"
              fontSize={titleFontSize}
              fontWeight="800"
              style={{
                filter: "drop-shadow(0 0 5px rgba(233,154,55,0.4))",
              }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -5 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {projectTitle}
            </motion.text>
          </AnimatePresence>
        </motion.g>

        {/* Recessed Glass Ambient Occlusion (Bezel Overhang) */}
        <rect
          x="136"
          y="55"
          width="178"
          height="15"
          rx="8"
          fill="url(#glassTopAO)"
          clipPath="url(#screenGlassClip)"
        />
        <rect
          x="136"
          y="55"
          width="14"
          height="80"
          rx="8"
          fill="url(#glassLeftAO)"
          clipPath="url(#screenGlassClip)"
        />

        {/* Feathered Softbox Glass Reflection (Subtle, Non-CGI) */}
        <path
          d="M136 66 C136 59, 141 55, 148 55 L268 55 C242 84, 198 112, 136 124 Z"
          fill="url(#softboxReflection)"
          clipPath="url(#screenGlassClip)"
        />
        {/* Thin Glass Edge Thickness Rim */}
        <rect
          x="136.6"
          y="55.6"
          width="176.8"
          height="78.8"
          rx="7.5"
          stroke="#F8E4C5"
          strokeOpacity="0.11"
          strokeWidth="1"
        />

        {/* =========================================================
            LEFT PHYSICAL ROTARY TUNING KNOB (Knurled + Cast Shadow)
           ========================================================= */}
        <circle
          cx="170.5"
          cy="167.5"
          r="17"
          fill="#1D0B05"
          fillOpacity="0.48"
          filter="url(#softBlur)"
        />
        <circle cx="168" cy="164" r="16.8" fill="#35150B" />
        <circle
          cx="168"
          cy="164"
          r="14.5"
          fill="url(#brassRing)"
          stroke="#230E07"
          strokeWidth="1.1"
        />
        {/* Fine Knurled Grip Ridges */}
        <g opacity="0.32" stroke="#2A1108" strokeWidth="0.8">
          {KNOB_RIDGES.map((deg) => (
            <line
              key={deg}
              x1="168"
              y1="149.8"
              x2="168"
              y2="152"
              transform={`rotate(${deg} 168 164)`}
            />
          ))}
        </g>

        <motion.g
          animate={
            prefersReducedMotion ? undefined : { rotate: tuningRotation }
          }
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
          style={{ transformOrigin: "168px 164px" }}
        >
          <circle
            cx="168"
            cy="164"
            r="10.2"
            fill="url(#knobCap)"
            stroke="#F4C49B"
            strokeOpacity="0.22"
            strokeWidth="0.8"
          />
          <line
            x1="168"
            y1="155.2"
            x2="168"
            y2="160"
            stroke="#F8E4C5"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </motion.g>

        {/* =========================================================
            RIGHT PHYSICAL ROTARY VOLUME / POWER KNOB
           ========================================================= */}
        <circle
          cx="282.5"
          cy="167.5"
          r="17"
          fill="#1D0B05"
          fillOpacity="0.48"
          filter="url(#softBlur)"
        />
        <circle cx="280" cy="164" r="16.8" fill="#35150B" />
        <circle
          cx="280"
          cy="164"
          r="14.5"
          fill="url(#brassRing)"
          stroke="#230E07"
          strokeWidth="1.1"
        />
        <g opacity="0.32" stroke="#2A1108" strokeWidth="0.8">
          {KNOB_RIDGES.map((deg) => (
            <line
              key={deg}
              x1="280"
              y1="149.8"
              x2="280"
              y2="152"
              transform={`rotate(${deg} 280 164)`}
            />
          ))}
        </g>

        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: leverPulled ? 24 : 8 }
          }
          transition={{ type: "spring", stiffness: 240, damping: 18 }}
          style={{ transformOrigin: "280px 164px" }}
        >
          <circle
            cx="280"
            cy="164"
            r="10.2"
            fill="url(#knobCap)"
            stroke="#F4C49B"
            strokeOpacity="0.22"
            strokeWidth="0.8"
          />
          <line
            x1="280"
            y1="155.2"
            x2="280"
            y2="160"
            stroke="#E99A37"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Recessed Amber Power Jewel Indicator */}
        <circle cx="305" cy="164" r="4.2" fill="#210C06" />
        <motion.circle
          cx="305"
          cy="164"
          r="2.5"
          fill={leverPulled ? "#FFBE5C" : "#E99A37"}
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: leverPulled ? [0.6, 1, 0.8] : [0.75, 1, 0.75] }
          }
          transition={{
            duration: leverPulled ? 0.35 : 2.2,
            repeat: leverPulled ? 0 : Infinity,
            ease: "easeInOut",
          }}
        />

        {/* =========================================================
            RIGHT TELESCOPIC METAL ANTENNA & SWIVEL MOUNT
           ========================================================= */}
        {/* Side Mounting Bracket + AO Shadow */}
        <rect
          x="331"
          y="109"
          width="9"
          height="23"
          rx="3"
          fill="#1E0B05"
          fillOpacity="0.38"
          filter="url(#tightBlur)"
        />
        <rect
          x="329"
          y="108"
          width="9"
          height="22"
          rx="3"
          fill="#461E11"
          stroke="#230E07"
          strokeWidth="1.1"
        />
        <circle
          cx="335"
          cy="119"
          r="5.4"
          fill="url(#brassRing)"
          stroke="#230E07"
          strokeWidth="1.1"
        />

        {/* Telescopic Metal Antenna Rod (Subtle Mechanical Motion) */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: leverPulled ? 26 : [0, 0.9, 0, -0.6, 0] }
          }
          transition={
            leverPulled
              ? { type: "spring", stiffness: 280, damping: 16 }
              : { duration: 7, repeat: Infinity, ease: "easeInOut" }
          }
          style={{ transformOrigin: "335px 119px" }}
        >
          {/* Lower thicker telescopic segment */}
          <line
            x1="335"
            y1="119"
            x2="354"
            y2="92"
            stroke="url(#chromeRod)"
            strokeWidth="5.2"
            strokeLinecap="round"
          />
          {/* Mid stepped telescopic collar */}
          <circle cx="354" cy="92" r="3" fill="#5A4032" stroke="#230E07" strokeWidth="0.9" />
          {/* Upper thinner telescopic segment */}
          <line
            x1="354"
            y1="92"
            x2="371"
            y2="68"
            stroke="url(#chromeRod)"
            strokeWidth="3.1"
            strokeLinecap="round"
          />
          {/* Glossy Bakelite Ball Tip with Soft Specular */}
          <circle
            cx="372"
            cy="66"
            r="7.6"
            fill="url(#antennaTip)"
            stroke="#2E1209"
            strokeWidth="1.2"
          />
          <circle cx="369.6" cy="63.6" r="1.9" fill="#FCECD7" fillOpacity="0.55" />
        </motion.g>
      </svg>
    </motion.div>
  );
};
