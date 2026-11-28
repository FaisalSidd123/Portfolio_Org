import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { initSmoothScroll, destroySmoothScroll } from "./lib/scroll";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Work from "./components/Work";
import Process from "./components/Process";
import Studio from "./components/Studio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const THEME_KEY = "gllitch_theme";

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

  useEffect(() => {
    initSmoothScroll();
    return () => destroySmoothScroll();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar theme={theme} toggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} />
      <main>
        <Hero />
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
