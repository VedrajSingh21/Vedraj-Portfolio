import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Award, ExternalLink, GraduationCap, Sparkles, Trophy, Users } from "lucide-react";
import {
  CERTIFICATES,
  CERTIFICATES_DRIVE_URL,
  JOURNEY_MILESTONES,
  type CertificateCategory,
  type JourneyMilestone,
} from "../data/portfolioData";
import { TechnicalToolkit } from "./TechnicalToolkit";

const MARQUEE_TEXT =
  "✦ SLEEP IS OPTIONAL, SHIPPING IS MANDATORY ✦ TURNING 47 TABS INTO REPOSITORIES ✦ BCA STUDENT ✦ EXPLORING APPLIED AI ✦ BUILDING PERSONAL PROJECTS ";

const CERT_CATEGORIES: CertificateCategory[] = [
  "All",
  "Hackathons & Wins",
  "AI & Tech Workshops",
  "Academic & Campus",
];

gsap.registerPlugin(ScrollTrigger);

const CERT_THEMES = [
  {
    bg: "linear-gradient(155deg, #C94D20 0%, #9E3814 100%)",
    text: "#F8E4C5",
    seal: "#E6B45D",
    rotate: -12,
    y: 28,
  },
  {
    bg: "linear-gradient(155deg, #71351F 0%, #4E2212 100%)",
    text: "#F8E4C5",
    seal: "#E99A37",
    rotate: -5,
    y: 6,
  },
  {
    bg: "linear-gradient(155deg, #FBF0DC 0%, #F4C49B 100%)",
    text: "#3A1D13",
    seal: "#C94D20",
    rotate: 2,
    y: 0,
  },
  {
    bg: "linear-gradient(155deg, #B95B35 0%, #8E4123 100%)",
    text: "#F8E4C5",
    seal: "#E6B45D",
    rotate: 8,
    y: 14,
  },
  {
    bg: "linear-gradient(155deg, #3A1D13 0%, #241009 100%)",
    text: "#F8E4C5",
    seal: "#E99A37",
    rotate: 14,
    y: 34,
  },
];

const KindIcon: React.FC<{ kind: JourneyMilestone["kind"] }> = ({ kind }) => {
  switch (kind) {
    case "Leadership":
      return <Users className="h-4 w-4 text-cream" />;
    case "Hackathon":
      return <Trophy className="h-4 w-4 text-cream" />;
    case "Education":
      return <GraduationCap className="h-4 w-4 text-cream" />;
    default:
      return <Sparkles className="h-4 w-4 text-cream" />;
  }
};

export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const certTrackRef = useRef<HTMLDivElement>(null);
  const [certCategory, setCertCategory] = useState<CertificateCategory>("All");

  const filteredCertificates =
    certCategory === "All"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === certCategory);

  const scrollCertificates = (direction: "left" | "right") => {
    if (!certTrackRef.current) return;
    const distance = direction === "left" ? -340 : 340;
    certTrackRef.current.scrollBy({ left: distance, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !progressLineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: ".journey-timeline-wrap",
            start: "top 75%",
            end: "bottom 65%",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="journey-heading"
      className="relative overflow-hidden border-t border-rust/15 bg-cream px-6 pt-24 pb-16 md:px-12 lg:px-16 lg:pt-32 lg:pb-20"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-hand text-2xl font-bold text-burnt-orange">
              Education, Leadership &amp; Hackathons
            </span>
            <h2
              id="journey-heading"
              className="mt-1.5 font-serif text-[clamp(2.2rem,3.8vw,3.6rem)] leading-[1.08] font-extrabold tracking-[-0.025em] text-chocolate"
              style={{ fontVariationSettings: '"opsz" 96' }}
            >
              My{" "}
              <span className="font-bold italic text-burnt-orange">
                Journey
              </span>{" "}
              so far.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-rust">
            A BCA student&apos;s journey—from core CS fundamentals in Jaipur to
            hackathon wins, leading an independent AI event, and building
            software while following a structured AI learning roadmap.
          </p>
        </motion.div>

        {/* =========================================================
            ANIMATED JOURNEY TIMELINE
           ========================================================= */}
        <div className="journey-timeline-wrap relative mt-14 pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3.5 w-[2px] border-l-2 border-dashed border-terracotta/30 sm:left-5"
          />
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3.5 w-[3px] rounded-full bg-burnt-orange sm:left-5"
          />

          <div className="space-y-8">
            {JOURNEY_MILESTONES.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 22, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                whileHover={{ y: -3 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative rounded-3xl border border-rust/20 bg-peach/30 p-6 shadow-[0_8px_24px_rgba(58,29,19,0.05)] transition-colors duration-200 hover:border-burnt-orange/40 hover:bg-peach/45 sm:p-8"
              >
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.07, 1] }}
                  transition={{
                    duration: 3.4,
                    delay: idx * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-7 -left-[33px] flex h-8 w-8 items-center justify-center rounded-full border-2 border-cream bg-burnt-orange shadow-sm sm:-left-[45px]"
                >
                  <KindIcon kind={item.kind} />
                </motion.span>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-burnt-orange/12 px-3 py-0.5 text-[11px] font-bold tracking-wider text-burnt-orange uppercase">
                    {item.kind}
                  </span>
                  <span className="rounded-full border border-rust/20 bg-cream px-3 py-1 font-mono text-xs font-semibold text-rust">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-bold text-chocolate">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-terracotta">
                  {item.organization}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#5E2D1B] sm:text-base">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm text-chocolate">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-burnt-orange" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {item.linkUrl && item.linkLabel && (
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-rust">
                    <span>Event Platform:</span>
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-burnt-orange/35 bg-cream px-3 py-1 font-bold text-burnt-orange no-underline transition-colors hover:bg-burnt-orange hover:text-cream"
                    >
                      <span>{item.linkLabel}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>

        {/* =========================================================
            FANNED-OUT CERTIFICATES COLLECTION (Inspired by Reference)
           ========================================================= */}
        <div className="mt-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-hand text-2xl font-bold text-burnt-orange">
              Verified Credentials &amp; Wins
            </span>
            <h3 className="mt-1 font-serif text-3xl font-extrabold tracking-tight text-chocolate sm:text-5xl">
              My Collection of{" "}
              <span className="font-bold italic text-burnt-orange">
                Certificates
              </span>
            </h3>
          </motion.div>

          {/* Horizontal Fanned Certificate Track + Category Grouping & Prev/Next Controls */}
          <div className="relative mt-10">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {CERT_CATEGORIES.map((category) => {
                  const isActive = certCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setCertCategory(category);
                        certTrackRef.current?.scrollTo({ left: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
                      }}
                      className={[
                        "relative isolate cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange",
                        isActive
                          ? "border-burnt-orange text-cream shadow-xs"
                          : "border-rust/25 bg-[#FBF0DC] text-chocolate hover:border-burnt-orange hover:bg-peach/65",
                      ].join(" ")}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="cert-filter-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 -z-10 rounded-full bg-burnt-orange"
                        />
                      )}
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollCertificates("left")}
                  aria-label="Scroll certificates left"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-rust/30 bg-[#FBF0DC] text-chocolate shadow-xs transition-colors hover:border-burnt-orange hover:bg-peach"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCertificates("right")}
                  aria-label="Scroll certificates right"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-rust/30 bg-[#FBF0DC] text-chocolate shadow-xs transition-colors hover:border-burnt-orange hover:bg-peach"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={certTrackRef}
              className="flex items-center gap-6 overflow-x-auto px-6 pt-8 pb-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <AnimatePresence mode="popLayout">
                {filteredCertificates.map((cert, idx) => {
                  const theme = CERT_THEMES[idx % CERT_THEMES.length];
                  return (
                    <motion.a
                      layout
                      key={cert.title}
                      href={cert.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${cert.title} certificate`}
                      initial={{ opacity: 0, scale: 0.92, y: 20, rotate: theme.rotate }}
                      whileInView={{ opacity: 1, scale: 1, y: theme.y, rotate: theme.rotate }}
                      exit={{ opacity: 0, scale: 0.88, y: 12 }}
                      viewport={{ once: true, amount: 0.15 }}
                      whileHover={{
                        y: -18,
                        rotate: 0,
                        scale: 1.06,
                        zIndex: 30,
                      }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className="group relative flex h-[305px] w-[235px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border-2 border-chocolate/20 no-underline shadow-[0_18px_40px_rgba(58,29,19,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange"
                      style={{ background: theme.bg }}
                    >
                    {/* Decorative Swirl */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 220 200"
                      className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
                      fill="none"
                    >
                      <path
                        d="M-20,55 C60,15 115,125 230,75"
                        stroke={theme.seal}
                        strokeWidth="2.4"
                      />
                      <circle
                        cx="185"
                        cy="38"
                        r="28"
                        stroke={theme.seal}
                        strokeWidth="1.6"
                        strokeDasharray="4 4"
                      />
                    </svg>

                    {/* Top Seal & Label */}
                    <div className="relative z-10 flex flex-col items-center px-5 pt-6 text-center">
                      <motion.div
                        animate={{ scale: [1, 1.06, 1] }}
                        transition={{
                          duration: 4.2,
                          delay: (idx % 4) * 0.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-chocolate/30 shadow-sm"
                        style={{ backgroundColor: theme.seal }}
                      >
                        <Award className="h-5 w-5 text-chocolate" />
                      </motion.div>
                      <p
                        className="mt-3 font-serif text-lg leading-tight font-extrabold"
                        style={{ color: theme.text }}
                      >
                        Certificate of Achievement
                      </p>
                      <p
                        className="mt-3 text-[9px] font-bold tracking-widest uppercase opacity-75"
                        style={{ color: theme.text }}
                      >
                        Proudly Presented To
                      </p>
                      <p
                        className="mt-1 rounded-md border border-current/20 px-3 py-1 font-serif text-sm font-bold italic"
                        style={{ color: theme.text }}
                      >
                        Vedraj Singh
                      </p>
                    </div>

                    {/* Bottom Cream Footer Band */}
                    <div className="relative z-10 border-t border-rust/20 bg-cream px-4 py-3.5 text-left">
                      <p className="line-clamp-2 text-xs leading-snug font-extrabold text-chocolate">
                        {cert.title}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between text-[10px] font-semibold text-rust">
                        <span className="truncate pr-2">{cert.issuer}</span>
                        <span className="shrink-0 font-mono text-burnt-orange">
                          {cert.date}
                        </span>
                      </div>
                      </div>
                    </motion.a>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Google Drive Full Folder Link (no hardcoded count) */}
          <div className="mt-6 flex justify-center">
            <a
              href={CERTIFICATES_DRIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-rust/30 bg-[#FBF0DC] px-5 py-2 text-xs font-bold text-chocolate no-underline shadow-xs transition-colors hover:border-burnt-orange hover:bg-peach"
            >
              <span>View All Certificates on Google Drive</span>
              <ExternalLink className="h-3.5 w-3.5 text-burnt-orange" />
            </a>
          </div>
        </div>

        {/* =========================================================
            CURVED GOLDEN ARCH MARQUEE UNDER CERTIFICATES
           ========================================================= */}
        <div
          aria-hidden="true"
          className="relative -mx-6 mt-12 overflow-hidden md:-mx-12 lg:-mx-16"
        >
          <svg
            viewBox="0 0 1440 190"
            className="h-auto w-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <path
                id="cert-curved-marquee"
                d="M -120,165 Q 720,-45 1560,165"
                fill="none"
              />
            </defs>
            <path
              d="M -80,155 Q 720,-45 1520,155"
              stroke="#E6B45D"
              strokeWidth="58"
              fill="none"
            />
            <text
              fill="#3A1D13"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="21"
              fontWeight="800"
              letterSpacing="1.5"
              dy="7"
            >
              <textPath href="#cert-curved-marquee" startOffset="0%">
                {MARQUEE_TEXT + MARQUEE_TEXT}
                <animate
                  attributeName="startOffset"
                  from="0%"
                  to="-50%"
                  dur="18s"
                  repeatCount="indefinite"
                />
              </textPath>
            </text>
          </svg>
        </div>

        {/* =========================================================
            INTERACTIVE TECHNICAL TOOLKIT CAPABILITY MAP
           ========================================================= */}
        <TechnicalToolkit />
      </div>
    </section>
  );
};
