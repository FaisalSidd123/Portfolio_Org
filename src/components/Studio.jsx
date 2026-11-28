import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import { PROJECTS } from "../data/projects";
import { SERVICES, STACK } from "../data/site";
import { Reveal } from "./ui/motion";
import Panel from "./ui/Panel";
import "./Studio.css";

const STATEMENT =
  "We're a small, focused team of designers and engineers. We work closely with founders and businesses to turn ideas into fast, thoughtful products, and we stay around after launch to help them grow.";

// Words that get the serif accent treatment.
const EMPHASIS = new Set(["focused", "thoughtful", "grow."]);

const BAND = ["Strategy", "Design", "Engineering", "Automation", "Growth"];

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={EMPHASIS.has(children) ? "serif" : undefined}
    >
      {children}
    </motion.span>
  );
}

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

function Band({ progress, from, to, italic }) {
  const x = useTransform(progress, [0, 1], [from, to]);
  const items = [...BAND, ...BAND, ...BAND];
  return (
    <motion.div
      className={`studio-band ${italic ? "is-italic" : ""}`}
      style={{ x }}
    >
      {items.map((w, i) => (
        <span key={i} className="studio-band-item">
          <span className={(i + (italic ? 1 : 0)) % 2 ? "serif" : undefined}>
            {w}
          </span>
          <span className="studio-band-star">✦</span>
        </span>
      ))}
    </motion.div>
  );
}

const STATS = [
  { value: PROJECTS.length, suffix: "+", label: "Projects delivered" },
  { value: SERVICES.length, suffix: "", label: "Disciplines under one roof" },
  { value: STACK.length, suffix: "+", label: "Technologies in our toolkit" },
];

export default function Studio() {
  const bandsRef = useRef(null);
  const textRef = useRef(null);
  const { scrollYProgress: bandProgress } = useScroll({
    target: bandsRef,
    offset: ["start end", "end start"],
  });
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 85%", "end 45%"],
  });
  const words = STATEMENT.split(" ");

  return (
    <Panel id="studio" tone="invert" className="section studio">
      <div ref={bandsRef} className="studio-bands" aria-hidden="true">
        <Band progress={bandProgress} from="0%" to="-28%" />
        <Band progress={bandProgress} from="-28%" to="0%" italic />
      </div>

      <div className="container">
        <Reveal>
          <span className="eyebrow">The studio</span>
        </Reveal>

        <p ref={textRef} className="studio-statement">
          {words.map((w, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <span key={i}>
                <Word progress={scrollYProgress} range={[start, end]}>
                  {w}
                </Word>{" "}
              </span>
            );
          })}
        </p>

        <div className="studio-stats">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="studio-stat">
              <span className="studio-stat-value">
                <Counter to={s.value} suffix={s.suffix} />
              </span>
              <span className="muted">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </Panel>
  );
}
