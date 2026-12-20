import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "../data/portfolioData";

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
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

  return (
    <motion.header
      role="banner"
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={[
        "fixed top-0 right-0 left-0 z-40 transition-all duration-300",
        scrolled || mobileOpen
          ? "border-b border-rust/15 bg-cream/92 shadow-[0_6px_22px_rgba(58,29,19,0.07)] backdrop-blur-md"
          : "bg-transparent",
      ].join(" ")}
    >
      <div
        className={[
          "mx-auto flex w-full max-w-[1760px] items-center justify-between px-4 transition-all duration-300 sm:px-6 md:px-12 lg:px-16",
          scrolled ? "py-3" : "pt-4 pb-2 sm:pt-5 lg:pt-7",
        ].join(" ")}
      >
        {/* Left: Custom V Lettermark + Divider + Name */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          aria-label="Vedraj Singh Home"
          className="group inline-flex items-center gap-2.5 text-chocolate no-underline sm:gap-3.5"
        >
          <motion.span
            whileHover={{ rotate: -5, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 360, damping: 20 }}
            className="inline-flex h-8 w-8 items-center justify-center sm:h-8.5 sm:w-8.5"
            aria-hidden="true"
          >
            <svg viewBox="0 0 36 36" fill="none" className="h-full w-full">
              <rect
                x="1.5"
                y="1.5"
                width="33"
                height="33"
                rx="9"
                fill="#F8E4C5"
                stroke="#3A1D13"
                strokeWidth="1.6"
              />
              <path
                d="M10.5 10.5L17.6 25.5H18.4L25.5 10.5"
                stroke="#C94D20"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="25.5" cy="10.5" r="1.5" fill="#E99A37" />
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
                aria-current={isActive ? "page" : undefined}
                className={[
                  "relative hidden rounded-full px-4 py-2 text-[0.9rem] no-underline transition-colors duration-200 md:inline-block",
                  isActive
                    ? "font-semibold text-cream"
                    : "font-medium text-rust hover:bg-peach/45 hover:text-chocolate",
                ].join(" ")}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-burnt-orange shadow-[0_4px_12px_rgba(201,77,32,0.24)]"
                  />
                )}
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

          {/* Mobile Menu Toggle */}
          <button
            type="button"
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
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-rust/15 bg-cream/95 px-4 pb-4 md:hidden"
          >
            <div className="flex flex-col gap-1.5 pt-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
