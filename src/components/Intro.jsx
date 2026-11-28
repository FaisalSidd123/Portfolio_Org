import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { EASE } from "../lib/ease";
import { lockScroll } from "../lib/scroll";
import BrandLogo from "./ui/BrandLogo";
import "./Intro.css";

const WORD = "Gllitch";
const COUNT_DURATION = 1.9;
const SLOW_OUT = [0.76, 0, 0.24, 1];

/**
 * Full-screen opening sequence: the wordmark rises letter by letter while a
 * counter runs to 100, then the screen lifts away on a curved edge.
 * Calls onReveal as it starts lifting so the hero can animate in beneath it.
 */
export default function Intro({ onReveal, onDone }) {
  const [leaving, setLeaving] = useState(false);
  const progress = useMotionValue(0);
  const count = useTransform(progress, (v) => String(Math.round(v)).padStart(3, "0"));
  const barScale = useTransform(progress, [0, 100], [0, 1]);

  useEffect(() => {
    lockScroll(true);
    const controls = animate(progress, 100, {
      duration: COUNT_DURATION,
      delay: 0.25,
      ease: [0.6, 0, 0.2, 1],
      onComplete: () => {
        setLeaving(true);
        onReveal();
      },
    });
    return () => controls.stop();
  }, [progress, onReveal]);

  return (
    <motion.div
      className="intro"
      aria-hidden="true"
      initial={{ y: "0%", borderBottomLeftRadius: "50% 0%", borderBottomRightRadius: "50% 0%" }}
      animate={
        leaving
          ? { y: "-100%", borderBottomLeftRadius: "50% 22%", borderBottomRightRadius: "50% 22%" }
          : undefined
      }
      transition={{ duration: 1.15, ease: SLOW_OUT, delay: 0.15 }}
      onAnimationComplete={() => {
        if (!leaving) return;
        lockScroll(false);
        onDone();
      }}
    >
      <motion.div
        className="intro-inner"
        animate={leaving ? { y: -60, opacity: 0 } : undefined}
        transition={{ duration: 0.8, ease: SLOW_OUT }}
      >
        <motion.div
          className="intro-logo"
          initial={{ opacity: 0, scale: 0.7, rotate: -90, clipPath: "circle(0% at 50% 50%)" }}
          animate={{ opacity: 1, scale: 1, rotate: 0, clipPath: "circle(75% at 50% 50%)" }}
          transition={{ duration: 1.3, ease: EASE, delay: 0.1 }}
        >
          <BrandLogo variant="mark" />
        </motion.div>
        <div className="intro-word">
          <span className="intro-part serif accent">
            {WORD.split("").map((ch, i) => (
              <span key={i} className="intro-mask">
                <motion.span
                  className="intro-char"
                  initial={{ y: "110%", rotate: 8 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.35 + i * 0.06 }}
                >
                  {ch}
                </motion.span>
              </span>
            ))}
          </span>
        </div>

        <motion.p
          className="intro-tag"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.85 }}
        >
          Design &amp; development studio
        </motion.p>
      </motion.div>

      <motion.div
        className="intro-foot"
        initial={{ opacity: 0 }}
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <span className="intro-label">Loading experience</span>
        <div className="intro-bar">
          <motion.span style={{ scaleX: barScale }} />
        </div>
        <motion.span className="intro-count">{count}</motion.span>
      </motion.div>
    </motion.div>
  );
}
