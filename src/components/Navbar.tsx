import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Github, Linkedin, Menu, X, Pause, Play } from "lucide-react";
import { NAV_ITEMS } from "../data/portfolioData";

interface NavbarProps {
  activeSection: string;
  motionEnabled: boolean;
  systemReduced: boolean;
  onToggleMotion: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, motionEnabled, systemReduced, onToggleMotion }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        document.getElementById("mobile-menu-toggle")?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <motion.header
      role="banner"
      initial={motionEnabled ? { opacity: 0, y: -8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className={[
        "fixed top-0 right-0 left-0 z-40 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200",
        scrolled || mobileOpen
          ? "border-b border-rust/15 bg-cream/92 shadow-[0_6px_22px_rgba(58,29,19,0.07)] backdrop-blur-md"
          : "bg-transparent",
      ].join(" ")}
    >
      <div
        className={[
          "mx-auto flex w-full max-w-[1760px] items-center justify-between px-4  sm:px-6 md:px-12 lg:px-16",
          scrolled ? "py-3" : "pt-4 pb-2 sm:pt-5 lg:pt-7",
        ].join(" ")}
      >
        {/* Left: Custom Folded-Paper VS Monogram + Divider + Name */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          aria-label="Vedraj Singh Home"
          className="group inline-flex items-center gap-2.5 text-chocolate no-underline sm:gap-3.5"
        >
          <motion.span
            whileHover={{ rotate: -4, scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 20 }}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center sm:h-9.5 sm:w-9.5"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 44 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full overflow-visible"
            >
              <defs>
                {/* Transparent paper-gap mask where S spine crosses over V's right arm */}
                <mask id="vs-ribbon-cut">
                  <rect width="44" height="44" fill="white" />
                  <path
                    d="M21.2 16.8C24.5 19.2 31.8 20.4 34.4 24.8C36.8 28.8 34.2 34.8 28.2 36.2C23.5 37.3 19.8 35.5 18.2 32.6"
                    stroke="black"
                    strokeWidth="7.8"
                    strokeLinecap="round"
                  />
                </mask>
              </defs>

              {/* Subtle soft paper drop shadow */}
              <path
                d="M5 10L15.5 36.5H20.5L27.5 17.5"
                stroke="#3A1D13"
                strokeOpacity="0.14"
                strokeWidth="6.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="translate(0.8, 1.8)"
              />

              {/* V Ribbon Group (masked cleanly behind S spine with transparent gap) */}
              <g mask="url(#vs-ribbon-cut)">
                {/* V — Right ascending ribbon arm */}
                <path
                  d="M14.8 35.5L20.5 35.5L29.2 12.2L23.8 11.2L14.8 35.5Z"
                  fill="#71351F"
                />
                <path
                  d="M17.4 35.5L20.5 35.5L29.2 12.2L26.6 11.7L17.4 35.5Z"
                  fill="#B95B35"
                />

                {/* V — Left descending ribbon arm (front sunlit terracotta/burnt orange) */}
                <path
                  d="M4.5 9.2L10.6 8.2L20.5 35.5L14.8 35.5L4.5 9.2Z"
                  fill="#C94D20"
                />
                <path
                  d="M4.5 9.2L10.6 8.2L12 12L6.1 13.2L4.5 9.2Z"
                  fill="#E99A37"
                  fillOpacity="0.55"
                />

                {/* V — Bottom origami fold triangle */}
                <path
                  d="M14.8 35.5L20.5 35.5L18.1 28.8L14.8 35.5Z"
                  fill="#3A1D13"
                />
              </g>

              {/* S — Top folded ribbon loop (deep warm brown, curling behind/into V) */}
              <path
                d="M38.2 11.8C36.6 7.4 31.8 5.6 26.8 6.8C21.8 8 19.3 11.7 20.6 15.6C21.4 18 23.8 19.6 27.6 21.1L30.2 16.4C27.2 15.2 26 14.2 25.7 13C25.3 11.5 26.8 10.4 29 10C31.3 9.6 33.1 10.6 33.9 12.9L38.2 11.8Z"
                fill="#3A1D13"
              />
              {/* S — Top-right folded paper tab underside */}
              <path
                d="M33.9 12.9L38.2 11.8L36.5 16.2L32.8 15.1L33.9 12.9Z"
                fill="#71351F"
              />

              {/* S — Middle spine & lower ribbon curve (terracotta / burnt orange) */}
              <path
                d="M20.6 15.6C22.4 19.6 28.2 20.6 31.8 23.1C34.2 24.8 34.8 27.4 33.6 29.8C32.2 32.4 28.8 33.6 25.5 33C23.2 32.6 21.8 31.4 20.9 29.7L16.8 32.2C18.5 35.8 22.8 38.2 28.1 37.5C34.6 36.7 39.2 31.6 38.8 26.2C38.4 21.4 34.2 18.4 28.4 16.3L20.6 15.6Z"
                fill="#C94D20"
              />

              {/* S — Lower fold shadow & crease depth */}
              <path
                d="M29.4 21.7C32.8 23.6 34.4 26.5 33.6 29.8C32.7 31.6 31.1 32.7 29.1 33.1L31.4 36.9C35.8 35.6 39 31.3 38.8 26.2C38.5 22.7 36.1 20 32.4 18.1L29.4 21.7Z"
                fill="#71351F"
              />

              {/* S — Bottom-left folded ribbon tip */}
              <path
                d="M20.9 29.7L16.8 32.2L19.6 27.4L20.9 29.7Z"
                fill="#3A1D13"
              />
            </svg>
          </motion.span>

          <span
            className="h-5 w-[1.5px] rounded-full bg-chocolate/28"
            aria-hidden="true"
          />

          <span className="text-[0.94rem] font-bold tracking-[-0.015em] text-chocolate sm:text-[0.98rem]">
            Vedraj Singh
          </span>
        </a>

        {/* Right: Desktop Navigation Links + Socials + Mobile Menu Toggle */}
        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-1.5 sm:gap-2.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={[
                  "relative isolate hidden rounded-full px-4 py-2 text-[0.9rem] no-underline transition-colors duration-200 md:inline-block",
                  isActive
                    ? "font-semibold text-cream bg-burnt-orange shadow-[0_4px_12px_rgba(201,77,32,0.20)]"
                    : "font-medium text-rust hover:bg-peach/45 hover:text-chocolate",
                ].join(" ")}
              >
                {item.label}
              </a>
            );
          })}

          <span
            className="mx-1 hidden h-4.5 w-[1px] bg-chocolate/22 md:inline-block"
            aria-hidden="true"
          />

          <motion.a
            href="https://github.com/VedrajSingh21"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="GitHub"
            whileHover={{ y: -1.5, scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border border-rust/25 bg-cream/65 text-chocolate transition-colors hover:border-burnt-orange hover:bg-peach sm:h-9 sm:w-9"
          >
            <Github className="h-4 w-4 sm:h-4.5 sm:w-4.5" strokeWidth={1.9} />
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/vedrajsingh/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
            whileHover={{ y: -1.5, scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border border-rust/25 bg-cream/65 text-chocolate transition-colors hover:border-burnt-orange hover:bg-peach sm:h-9 sm:w-9"
          >
            <Linkedin className="h-4 w-4 sm:h-4.5 sm:w-4.5" strokeWidth={1.9} />
          </motion.a>

          <button type="button" onClick={onToggleMotion}
            aria-pressed={!motionEnabled}
            disabled={systemReduced}
            aria-label={systemReduced ? "Motion reduced by system preference" : motionEnabled ? "Pause decorative motion" : "Resume decorative motion"}
            title={systemReduced ? "Your system prefers reduced motion" : motionEnabled ? "Pause decorative motion" : "Resume decorative motion"}
            className="hidden h-8.5 w-8.5 items-center justify-center rounded-full border border-rust/25 bg-cream/65 text-chocolate hover:bg-peach disabled:opacity-60 min-[380px]:inline-flex sm:h-9 sm:w-9">
            {motionEnabled ? <Pause aria-hidden="true" className="h-4 w-4" /> : <Play aria-hidden="true" className="h-4 w-4" />}
          </button>
          {/* Mobile Menu Toggle */}
          <button
            type="button"
            id="mobile-menu-toggle"
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-full border border-rust/25 bg-cream/75 text-chocolate md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </nav>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={motionEnabled ? { opacity: 0, y: -6 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={motionEnabled ? { opacity: 0, y: -6 } : { opacity: 1 }}
            transition={{ duration: motionEnabled ? 0.2 : 0, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-rust/15 bg-cream/95 px-4 pb-4 md:hidden"
          >
            <div className="flex flex-col gap-1.5 pt-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={[
                      "rounded-xl px-4 py-2.5 text-sm font-semibold no-underline transition-colors",
                      isActive
                        ? "bg-burnt-orange text-cream"
                        : "text-chocolate hover:bg-peach/50",
                    ].join(" ")}
                  >
                    {item.label}
                  </a>
                );
              })}
              <button type="button" aria-pressed={!motionEnabled} onClick={onToggleMotion} disabled={systemReduced}
                className="rounded-xl border border-rust/20 px-4 py-2.5 text-left text-sm font-semibold text-rust min-[380px]:hidden">
                {systemReduced ? "Motion reduced by system preference" : motionEnabled ? "Pause decorative motion" : "Resume decorative motion"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
