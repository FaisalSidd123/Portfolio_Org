import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { STACK } from "../data/site";
import { scrollToTarget } from "../lib/scroll";
import { Magnetic, SplitReveal } from "./ui/motion";
import { EASE } from "../lib/ease";
import AutomationVisual from "./AutomationVisual";
import "./Hero.css";

const ROTATING = ["perform.", "convert.", "scale.", "last."];

export default function Hero({ ready = true }) {
  const ref = useRef(null);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setWordIndex((i) => (i + 1) % ROTATING.length),
      2600,
    );
    return () => clearInterval(id);
  }, []);

  // Soft light that follows the cursor across the hero.
  const mx = useMotionValue(50);
  const my = useMotionValue(40);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, var(--accent-soft), transparent 70%)`;

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 100);
    my.set(((e.clientY - r.top) / r.height) * 100);
  };

  // Content drifts up and fades as you scroll away.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const go = (href) => (e) => {
    e.preventDefault();
    scrollToTarget(href);
  };

  return (
    <section id="top" ref={ref} className="hero" onMouseMove={onMove}>
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-glow" />
        <motion.div
          className="hero-spotlight"
          style={{ background: spotlight }}
        />
      </div>

      <motion.div
        className="container hero-content"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <div className="hero-copy">
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          >
            <span className="hero-badge-dot" />
            Design &amp; development studio
          </motion.div>

          <h1 className="display hero-title">
            <SplitReveal
              as="span"
              inView={false}
              play={ready}
              delay={0.3}
              stagger={0.07}
              parts={[{ text: "We design and build digital products that" }]}
            />{" "}
            <span className="hero-rotator">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={ROTATING[wordIndex]}
                  className="serif accent"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.65, ease: EASE }}
                >
                  {ROTATING[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <div className="hero-bottom">
            <motion.p
              className="lead"
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
            >
              F&amp;W Gllitch partners with businesses to craft websites, web
              apps and brands that look considered, load fast and bring in real
              results.
            </motion.p>

            <motion.div
              className="hero-ctas"
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.9, ease: EASE, delay: 1.05 }}
            >
              <Magnetic>
                <a
                  href="#contact"
                  onClick={go("#contact")}
                  className="btn btn-primary"
                >
                  Start a project
                  <span className="btn-icon">
                    <ArrowUpRight size={18} />
                  </span>
                </a>
              </Magnetic>
              <a href="#work" onClick={go("#work")} className="btn btn-ghost">
                View our work
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 50, scale: 0.96 }}
          animate={ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={{ duration: 1.3, ease: EASE, delay: 0.45 }}
        >
          <AutomationVisual />
        </motion.div>
      </motion.div>

      <div className="marquee" aria-label="Technologies we work with">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <ul key={dup} aria-hidden={dup === 1}>
              {STACK.map((name) => (
                <li key={name}>
                  {name}
                  <span className="marquee-sep">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
