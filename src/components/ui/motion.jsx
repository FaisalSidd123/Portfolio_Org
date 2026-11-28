import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

import { EASE } from "../../lib/ease";

/** Fade + rise into view once, as the element scrolls in. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  as = "div",
  className,
  style,
  ...rest
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Splits text into words that slide up from behind a mask.
 * `parts` lets you style individual phrases: [{ text, className }]
 */
export function SplitReveal({
  parts,
  className,
  delay = 0,
  stagger = 0.06,
  as = "h2",
  inView = true,
  play = true,
}) {
  const Tag = motion[as];
  const words = [];
  parts.forEach((part, pi) => {
    part.text
      .split(" ")
      .filter(Boolean)
      .forEach((w, wi) => {
        words.push({ key: `${pi}-${wi}`, word: w, className: part.className });
      });
  });

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const item = {
    hidden: { y: "110%" },
    show: { y: "0%", transition: { duration: 1, ease: EASE } },
  };

  const trigger = inView
    ? {
        whileInView: "show",
        viewport: { once: true, margin: "0px 0px -10% 0px" },
      }
    : { animate: play ? "show" : "hidden" };

  return (
    <Tag
      className={className}
      variants={container}
      initial="hidden"
      {...trigger}
    >
      {words.map(({ key, word, className: cls }, i) => (
        <span key={key}>
          <span className="word-mask">
            <motion.span variants={item} className={cls}>
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/** Gently pulls its child toward the cursor. */
export function Magnetic({ children, strength = 0.3, className }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy, display: "inline-flex" }}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  );
}
