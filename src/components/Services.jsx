import {
  Code2,
  LayoutDashboard,
  PenTool,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { motion } from "framer-motion";
import { SERVICES } from "../data/site";
import { Reveal, SplitReveal } from "./ui/motion";
import Panel from "./ui/Panel";
import { EASE } from "../lib/ease";
import "./Services.css";

const ICONS = {
  web: Code2,
  apps: LayoutDashboard,
  automation: Workflow,
  design: PenTool,
  growth: TrendingUp,
};

/* ---------- Small looping illustrations, one per service ---------- */

function WebViz() {
  return (
    <div className="viz viz-web" aria-hidden="true">
      <div className="viz-browser">
        <div className="viz-browser-bar">
          <i />
          <i />
          <i />
          <span className="viz-url">yourbrand.com</span>
        </div>
        <div className="viz-browser-body">
          <span className="sk sk-nav" />
          <span className="sk sk-h1" />
          <span className="sk sk-h2" />
          <span className="sk sk-btn" />
          <div className="sk-cards">
            <span className="sk sk-card" />
            <span className="sk sk-card" />
            <span className="sk sk-card" />
          </div>
        </div>
      </div>
      <div className="viz-score">
        <svg viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="15.5" className="viz-score-track" />
          <circle cx="18" cy="18" r="15.5" className="viz-score-fill" />
        </svg>
        <span>Fast</span>
      </div>
    </div>
  );
}

function AppsViz() {
  return (
    <div className="viz viz-apps" aria-hidden="true">
      <div className="viz-kpis">
        <span />
        <span />
      </div>
      <div className="viz-bars">
        {[45, 70, 52, 88, 64, 95, 76].map((h, i) => (
          <span
            key={i}
            style={{ "--h": `${h}%`, animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </div>
    </div>
  );
}

function AutomationViz() {
  return (
    <div className="viz viz-auto" aria-hidden="true">
      <div className="viz-auto-box">
        <svg viewBox="0 0 240 120" className="viz-auto-svg">
          <path
            className="viz-auto-path"
            d="M40 60 C 80 60, 80 25, 120 25 S 160 60, 200 60"
          />
          <path
            className="viz-auto-path"
            d="M40 60 C 80 60, 80 95, 120 95 S 160 60, 200 60"
          />
          <circle r="3.5" className="viz-auto-dot">
            <animateMotion
              dur="2.6s"
              repeatCount="indefinite"
              path="M40 60 C 80 60, 80 25, 120 25 S 160 60, 200 60"
            />
          </circle>
          <circle r="3.5" className="viz-auto-dot">
            <animateMotion
              dur="2.6s"
              begin="1.3s"
              repeatCount="indefinite"
              path="M40 60 C 80 60, 80 95, 120 95 S 160 60, 200 60"
            />
          </circle>
        </svg>
        <span className="viz-node" style={{ left: "16.6%", top: "50%" }}>
          ⚡
        </span>
        <span className="viz-node" style={{ left: "50%", top: "20.8%" }}>
          AI
        </span>
        <span className="viz-node" style={{ left: "50%", top: "79.2%" }}>
          @
        </span>
        <span
          className="viz-node viz-node-end"
          style={{ left: "83.3%", top: "50%" }}
        >
          ✓
        </span>
      </div>
    </div>
  );
}

function DesignViz() {
  return (
    <div className="viz viz-design" aria-hidden="true">
      <span className="viz-type">
        A<span className="serif">a</span>
      </span>
      <div className="viz-swatches">
        <span style={{ background: "var(--accent)" }} />
        <span style={{ background: "var(--text)" }} />
        <span style={{ background: "var(--text-muted)" }} />
        <span style={{ background: "var(--bg-soft)" }} />
      </div>
      <span className="viz-cursor" />
    </div>
  );
}

function GrowthViz() {
  return (
    <div className="viz viz-growth" aria-hidden="true">
      <svg viewBox="0 0 240 110" preserveAspectRatio="none">
        <defs>
          <linearGradient id="growth-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[28, 55, 82].map((y) => (
          <line
            key={y}
            x1="0"
            x2="240"
            y1={y}
            y2={y}
            className="viz-grid-line"
          />
        ))}
        <path
          d="M0 95 C 30 92, 45 80, 70 78 S 110 60, 135 55 S 185 30, 240 12 L240 110 L0 110 Z"
          fill="url(#growth-fill)"
        />
        <path
          className="viz-growth-line"
          d="M0 95 C 30 92, 45 80, 70 78 S 110 60, 135 55 S 185 30, 240 12"
        />
      </svg>
      <span className="viz-growth-tag">↑ Organic traffic</span>
    </div>
  );
}

const VIZ = {
  web: WebViz,
  apps: AppsViz,
  automation: AutomationViz,
  design: DesignViz,
  growth: GrowthViz,
};

function trackPointer(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function Services() {
  return (
    <Panel id="services" tone="alt" className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <span className="eyebrow">Services</span>
            </Reveal>
            <SplitReveal
              className="h2"
              parts={[
                { text: "Everything you need to" },
                { text: "launch & grow", className: "serif" },
                { text: "online." },
              ]}
            />
          </div>
          <Reveal delay={0.15}>
            <p className="lead">
              One team for strategy, design, engineering and automation, so
              nothing gets lost between handoffs.
            </p>
          </Reveal>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.id];
            const Viz = VIZ[service.id];
            return (
              <motion.article
                key={service.id}
                className={`service-card service-${service.id}`}
                onMouseMove={trackPointer}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.1 }}
              >
                <div className="service-visual">{Viz && <Viz />}</div>
                <div className="service-body">
                  <div className="service-top">
                    <span className="service-icon">
                      <Icon size={20} strokeWidth={1.6} />
                    </span>
                    <span className="service-num">0{i + 1}</span>
                  </div>
                  <h3 className="h3">{service.title}</h3>
                  <p className="muted">{service.description}</p>
                  <ul className="service-list">
                    {service.deliverables.map((d) => (
                      <li key={d} className="chip">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </Panel>
  );
}
