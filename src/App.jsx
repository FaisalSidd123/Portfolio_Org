import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { initSmoothScroll, destroySmoothScroll } from "./lib/scroll";

import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Work from "./components/Work";
import Process from "./components/Process";
import Studio from "./components/Studio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const THEME_KEY = "gllitch_theme";
const INTRO_KEY = "gllitch_intro_seen";

// Play the intro once per browser session, and never for reduced motion.
function shouldPlayIntro() {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return sessionStorage.getItem(INTRO_KEY) !== "1";
  } catch {
    return false;
  }
}

export default function App() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains("light-theme") ? "light" : "dark"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("light-theme", theme === "light");
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#f5f3ee" : "#0c0c0d");
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  const [showIntro, setShowIntro] = useState(shouldPlayIntro);
  const [ready, setReady] = useState(!showIntro);
  const reveal = useCallback(() => setReady(true), []);
  const finishIntro = useCallback(() => {
    setShowIntro(false);
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    initSmoothScroll();
    return () => destroySmoothScroll();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {showIntro && <Intro onReveal={reveal} onDone={finishIntro} />}
      <Navbar ready={ready} theme={theme} toggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} />
      <main>
        <Hero ready={ready} />
        <Services />
        <Work />
        <Process />
        <Studio />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
