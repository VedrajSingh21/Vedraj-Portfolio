import React, { useCallback, useEffect, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Analytics } from "@vercel/analytics/react";
import { HeroSection } from "./components/HeroSection";
import { IntroSequence } from "./components/IntroSequence";
import { Navbar } from "./components/Navbar";
import { SectionMarquee } from "./components/SectionMarquee";
import { AboutSection } from "./components/AboutSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { PortfolioBird } from "./components/PortfolioBird";
import { MotionEnabledContext, useSystemReducedMotion } from "./motionPolicy";

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [introDone, setIntroDone] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    const params = new URLSearchParams(window.location.search);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
    if (params.get("forceIntro") === "1") return false;
    try { if (sessionStorage.getItem("vedraj-intro-seen") === "1") return true; } catch {}
    const isAutomated =
      Boolean(navigator.webdriver) ||
      /bot|crawler|spider|headless|lighthouse|preview/i.test(
        navigator.userAgent
      );
    return params.get("skipIntro") === "1" || isAutomated;
  });

  const systemReduced = useSystemReducedMotion();
  const [motionPaused, setMotionPaused] = useState(() => {
    try { return typeof window !== "undefined" && sessionStorage.getItem("vedraj-motion-paused") === "1"; }
    catch { return false; }
  });
  const motionEnabled = !systemReduced && !motionPaused;
  const toggleMotion = () => {
    const paused = !motionPaused;
    setMotionPaused(paused);
    try { sessionStorage.setItem("vedraj-motion-paused", paused ? "1" : "0"); } catch {}
  };

  const [activeSection, setActiveSection] = useState<string>("home");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const handleIntroComplete = useCallback(() => {
    try { sessionStorage.setItem("vedraj-intro-seen", "1"); } catch {}
    setIntroDone(true);
  }, []);

  // Lenis smooth scroll synced with GSAP ScrollTrigger, respecting prefers-reduced-motion
  useEffect(() => {
    if (!motionEnabled || !introDone) return;

    const lenis = new Lenis({
      duration: 0.75,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: { duration: 0.6 },
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [motionEnabled, introDone]);

  // Live scroll-spy across all sections
  useEffect(() => {
    const sectionIds = ["home", "about", "projects", "experience", "contact"];

    const updateActiveSection = () => {
      const triggerY = window.innerHeight * 0.36;
      let current = "home";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <MotionEnabledContext.Provider value={motionEnabled}>
      <MotionConfig reducedMotion={motionEnabled ? "user" : "always"} transition={{ duration: motionEnabled ? 0.3 : 0 }}>
      <div data-motion={motionEnabled ? "on" : "off"} className="min-h-screen w-full overflow-x-clip bg-cream text-chocolate">
        {/* Top Warm Scroll Progress Indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r from-burnt-orange via-amber to-golden"
        />

        {!introDone && <IntroSequence onComplete={handleIntroComplete} />}
        {introDone && motionEnabled && <PortfolioBird />}
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded focus:bg-cream focus:px-4 focus:py-3 focus:text-chocolate">Skip to main content</a>
        <Navbar activeSection={activeSection} motionEnabled={motionEnabled} systemReduced={systemReduced} onToggleMotion={toggleMotion} />
        <main id="main-content" tabIndex={-1}>
          <HeroSection />
          <SectionMarquee variant="tilted-tape" />
          <AboutSection />
          <SectionMarquee variant="dual-opposing" />
          <ProjectsSection />
          <ExperienceSection />
          <ContactSection />
        </main>
        <Footer />
        <Analytics />
      </div>
      </MotionConfig>
    </MotionEnabledContext.Provider>
  );
};

export default App;
