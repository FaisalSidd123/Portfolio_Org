import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Code2, PenTool, Rocket, Search } from "lucide-react";
import { PROCESS } from "../data/site";
import { Reveal, SplitReveal } from "./ui/motion";
import Panel from "./ui/Panel";
import { EASE } from "../lib/ease";
import "./Process.css";

const ICONS = [Search, PenTool, Code2, Rocket];

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });

  return (
    <Panel id="process" tone="alt" className="section">
      <div className="process-glow" aria-hidden="true" />
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <span className="eyebrow">How we work</span>
            </Reveal>
            <SplitReveal
              className="h2"
              parts={[
                { text: "A clear process," },
                { text: "no surprises.", className: "serif" },
              ]}
            />
          </div>
          <Reveal delay={0.15}>
            <p className="lead">
              Four focused stages, with regular check-ins and a staging link you
              can follow at every step.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="process-track">
          <div className="process-line" aria-hidden="true">
            <motion.span
              className="process-line-fill process-line-x"
              style={{ scaleX: progress }}
            />
            <motion.span
              className="process-line-fill process-line-y"
              style={{ scaleY: progress }}
            />
          </div>

          <ol className="process-steps">
            {PROCESS.map((step, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <motion.li
                  key={step.title}
                  className="process-step"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                  transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 }}
                >
                  <span className="process-dot">
                    <Icon size={18} strokeWidth={1.7} />
                  </span>
                  <div className="process-card">
                    <span className="process-big-num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="process-step-label">Step {i + 1}</span>
                    <h3 className="h3">{step.title}</h3>
                    <p className="muted">{step.description}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </Panel>
  );
}
