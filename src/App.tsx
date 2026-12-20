import React, { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroSection } from "./components/HeroSection";
import { IntroSequence } from "./components/IntroSequence";
import { Navbar } from "./components/Navbar";
import { SectionMarquee } from "./components/SectionMarquee";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = lazy(() =>
  import("./components/AboutSection").then((m) => ({ default: m.AboutSection }))
);
const ProjectsSection = lazy(() =>
  import("./components/ProjectsSection").then((m) => ({
    default: m.ProjectsSection,
  }))
);
const ExperienceSection = lazy(() =>
  import("./components/ExperienceSection").then((m) => ({
    default: m.ExperienceSection,
  }))
);
const ContactSection = lazy(() =>
  import("./components/ContactSection").then((m) => ({
    default: m.ContactSection,
  }))
);
const Footer = lazy(() =>
  import("./components/Footer").then((m) => ({ default: m.Footer }))
);

export const App: React.FC = () => {
  const [introDone, setIntroDone] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  // Lenis smooth scroll synced with GSAP ScrollTrigger, respecting prefers-reduced-motion
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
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
  }, []);

  // Reliable live scroll-spy across lazy-loaded sections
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
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-cream text-chocolate">
        {/* Top Warm Scroll Progress Indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r from-burnt-orange via-amber to-golden"
        />

        {!introDone && <IntroSequence onComplete={handleIntroComplete} />}
        <Navbar activeSection={activeSection} />
        <main>
          <HeroSection />
          <Suspense
            fallback={
              <div className="py-24 text-center text-sm text-rust">
                Loading studio sections…
              </div>
            }
          >
            <SectionMarquee variant="tilted-tape" />
            <AboutSection />
            <SectionMarquee variant="dual-opposing" />
            <ProjectsSection />
            <ExperienceSection />
            <ContactSection />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </MotionConfig>
  );
};

export default App;
