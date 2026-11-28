import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { BRAND, NAV_LINKS, SOCIALS } from "../data/site";
import { scrollToTarget, lockScroll } from "../lib/scroll";
import { EASE } from "../lib/ease";
import "./Navbar.css";

export default function Navbar({ theme, toggleTheme, ready = true }) {
  const [entered, setEntered] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const [hovered, setHovered] = useState(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  // Solid background after leaving the top; hide on scroll down, show on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (open || y < 480) setHidden(false);
    else if (y > prev + 2) setHidden(true);
    else if (y < prev - 2) setHidden(false);
  });

  // Highlight the section currently in view.
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    const onTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open]);

  const go = (href) => (e) => {
    e.preventDefault();
    setOpen(false);
    // let the menu start closing before scrolling
    setTimeout(() => scrollToTarget(href), open ? 350 : 0);
  };

  const pill = hovered ?? active;

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? "is-scrolled" : ""}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden || !ready ? -100 : 0, opacity: ready ? 1 : 0 }}
        transition={{ duration: entered ? 0.6 : 0.9, ease: EASE, delay: entered ? 0 : 0.5 }}
        onAnimationComplete={() => ready && setEntered(true)}
      >
        <div className="nav-inner">
          <a
            href="#top"
            className="nav-brand"
            onClick={go("#top")}
            aria-label={`${BRAND.name} — home`}
          >
            <span className="nav-logo">
              <img
                src={theme === "light" ? "/New Logo.png" : "/New logo 2.png"}
                alt=""
              />
            </span>
            <span className="nav-wordmark">
              F&amp;W <span className="serif">Gllitch</span>
            </span>
          </a>

          <nav
            className="nav-links"
            aria-label="Primary"
            onMouseLeave={() => setHovered(null)}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={go(link.href)}
                onMouseEnter={() => setHovered(link.href)}
                className={active === link.href ? "is-active" : ""}
              >
                {pill === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="nav-link-label">{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={
                theme === "light"
                  ? "Switch to dark mode"
                  : "Switch to light mode"
              }
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  style={{ display: "grid" }}
                >
                  {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <a
              href="#contact"
              onClick={go("#contact")}
              className="btn btn-primary btn-sm nav-cta"
            >
              Start a project
            </a>

            <button
              className={`menu-toggle ${open ? "is-open" : ""}`}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <motion.div className="nav-progress" style={{ scaleX: progress }} />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
          >
            <nav className="mobile-links" aria-label="Mobile">
              {NAV_LINKS.map((link, i) => (
                <div className="word-mask" key={link.href}>
                  <motion.a
                    href={link.href}
                    onClick={go(link.href)}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%" }}
                    transition={{
                      duration: 0.7,
                      ease: EASE,
                      delay: 0.15 + i * 0.06,
                    }}
                  >
                    <span className="mobile-index">0{i + 1}</span>
                    {link.label}
                  </motion.a>
                </div>
              ))}
            </nav>
            <motion.div
              className="mobile-footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
            >
              <a
                href="#contact"
                onClick={go("#contact")}
                className="btn btn-primary"
              >
                Start a project <ArrowUpRight size={18} />
              </a>
              <div className="mobile-socials">
                {SOCIALS.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
