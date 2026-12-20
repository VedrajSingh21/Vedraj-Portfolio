import React, { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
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

  // Track active section for navbar indicator
  useEffect(() => {
    const sectionIds = ["home", "about", "projects", "experience", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.05 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-cream text-chocolate">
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
