import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Check, Database, Mail, Send, Sparkles, Zap } from "lucide-react";
import { EASE } from "../lib/ease";
import "./AutomationVisual.css";

// Illustrative workflow — the kind of automation we build for clients.
const STEPS = [
  { icon: Mail, title: "New enquiry received", meta: "Website contact form" },
  {
    icon: Sparkles,
    title: "AI qualifies the lead",
    meta: "Intent: high · Budget: matched",
  },
  {
    icon: Database,
    title: "CRM record created",
    meta: "Added to sales pipeline",
  },
  { icon: Send, title: "Proposal sent", meta: "Email + WhatsApp follow-up" },
];

const EVENTS = [
  "Invoice generated",
  "Team notified on Slack",
  "Meeting booked for Tuesday",
  "Customer synced to CRM",
  "Weekly report emailed",
  "Stock levels updated",
  "Welcome email sent",
];

const CYCLE = STEPS.length + 2; // steps + a short "all done" pause

export default function AutomationVisual() {
  const [tick, setTick] = useState(0);
  const [runs, setRuns] = useState(0);
  const [events, setEvents] = useState(() =>
    EVENTS.slice(0, 3).map((t, i) => ({ id: i, t })),
  );

  useEffect(() => {
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      setTick(n);
      if (n % CYCLE === STEPS.length) setRuns((r) => r + 1);
    }, 1300);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setEvents((list) => {
        const next = list[0].id + 1;
        return [{ id: next, t: EVENTS[next % EVENTS.length] }, ...list].slice(
          0,
          3,
        );
      });
    }, 2400);
    return () => clearInterval(id);
  }, []);

  const active = tick % CYCLE;
  const progress = Math.min(active, STEPS.length) / STEPS.length;

  // 3D tilt toward the cursor
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(px, [0, 1], [-9, 9]), {
    stiffness: 120,
    damping: 18,
  });
  const rotateX = useSpring(useTransform(py, [0, 1], [7, -7]), {
    stiffness: 120,
    damping: 18,
  });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      className="auto-wrap"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
      aria-label="Example of an automated lead workflow"
      role="img"
    >
      <motion.div className="auto-stage" style={{ rotateX, rotateY }}>
        <div className="auto-card">
          <div className="auto-head">
            <span className="auto-head-icon">
              <Zap size={16} />
            </span>
            <div>
              <p className="auto-head-title">Lead-to-proposal workflow</p>
              <p className="auto-head-sub">Automation · runs 24/7</p>
            </div>
            <span className="auto-live">
              <span className="auto-live-dot" /> Live
            </span>
          </div>

          <ol className="auto-steps">
            {STEPS.map((step, i) => {
              const state =
                active > i ? "done" : active === i ? "running" : "queued";
              const Icon = step.icon;
              return (
                <li key={step.title} className={`auto-step is-${state}`}>
                  <span className="auto-node">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={state === "done" ? "check" : "icon"}
                        initial={{ scale: 0.4, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.4, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        style={{ display: "grid" }}
                      >
                        {state === "done" ? (
                          <Check size={15} strokeWidth={2.5} />
                        ) : (
                          <Icon size={15} />
                        )}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  {i < STEPS.length - 1 && (
                    <span className="auto-connector">
                      <span className="auto-connector-fill" />
                      <span className="auto-pulse" />
                    </span>
                  )}
                  <div className="auto-step-text">
                    <p className="auto-step-title">{step.title}</p>
                    <p className="auto-step-meta">{step.meta}</p>
                  </div>
                  <span className="auto-status">
                    {state === "done"
                      ? "Done"
                      : state === "running"
                        ? "Running"
                        : "Queued"}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="auto-foot">
            <div className="auto-bar">
              <motion.span
                className="auto-bar-fill"
                animate={{ scaleX: progress }}
                transition={{ duration: 0.8, ease: EASE }}
              />
            </div>
            <span className="auto-foot-text">
              {Math.round(progress * 100)}% complete
            </span>
          </div>
        </div>

        <div className="auto-float auto-float-chart">
          <p className="auto-float-label">Leads captured</p>
          <p className="auto-float-value">
            {128 + runs}
            <span className="auto-float-delta">this week</span>
          </p>
          <svg viewBox="0 0 160 48" className="auto-spark" aria-hidden="true">
            <defs>
              <linearGradient id="spark-fill" x1="0" x2="0" y1="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--accent)"
                  stopOpacity="0.35"
                />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 40 C 18 38, 26 30, 40 31 S 62 22, 78 24 S 104 12, 120 14 S 146 4, 160 6 L160 48 L0 48 Z"
              fill="url(#spark-fill)"
            />
            <path
              className="auto-spark-line"
              d="M0 40 C 18 38, 26 30, 40 31 S 62 22, 78 24 S 104 12, 120 14 S 146 4, 160 6"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="auto-float auto-float-log">
          <p className="auto-float-label">Activity</p>
          <ul>
            <AnimatePresence initial={false} mode="popLayout">
              {events.map((e) => (
                <motion.li
                  key={e.id}
                  layout
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <span className="auto-log-check">
                    <Check size={10} strokeWidth={3} />
                  </span>
                  {e.t}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
}
