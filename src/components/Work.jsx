import { useMemo, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { PROJECTS, PROJECT_FILTERS } from "../data/projects";
import { Reveal, SplitReveal } from "./ui/motion";
import { EASE } from "../lib/ease";
import ProjectModal from "./ProjectModal";
import Panel from "./ui/Panel";
import "./Work.css";

const INITIAL_COUNT = 6;

function ProjectCard({ project, index, onOpen }) {
  // "View" badge that follows the cursor over the image.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 28 });
  const sy = useSpring(y, { stiffness: 300, damping: 28 });
  const [hover, setHover] = useState(false);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <motion.article
      layout
      className="project-card"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.7, ease: EASE, delay: (index % 2) * 0.08 }}
    >
      <button
        className="project-media"
        onClick={() => onOpen(project)}
        onMouseMove={onMove}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        aria-label={`View case study: ${project.title}`}
      >
        <img src={encodeURI(project.image)} alt="" loading="lazy" />
        <motion.span
          className="project-cursor"
          style={{ x: sx, y: sy }}
          animate={{ scale: hover ? 1 : 0, opacity: hover ? 1 : 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          View
        </motion.span>
      </button>

      <div className="project-meta">
        <div>
          <span className="project-index">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="project-title">
            <button onClick={() => onOpen(project)} className="link-underline">
              {project.title}
            </button>
          </h3>
          <p className="muted project-sub">{project.subtitle}</p>
        </div>
        <div className="project-tags">
          <span className="chip">{project.category}</span>
          <span className="chip">{project.year}</span>
        </div>
      </div>
    </motion.article>
  );
}

export default function Work() {
  const [filter, setFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState(null);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter),
    [filter],
  );
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);

  return (
    <Panel id="work" tone="base" className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <span className="eyebrow">Selected work</span>
            </Reveal>
            <SplitReveal
              className="h2"
              parts={[
                { text: "Recent projects," },
                { text: "built to perform.", className: "serif" },
              ]}
            />
          </div>
          <Reveal delay={0.15}>
            <div
              className="work-filters"
              role="tablist"
              aria-label="Filter projects"
            >
              {PROJECT_FILTERS.map((f) => (
                <button
                  key={f}
                  role="tab"
                  aria-selected={filter === f}
                  className={filter === f ? "is-active" : ""}
                  onClick={() => setFilter(f)}
                >
                  {filter === f && (
                    <motion.span
                      layoutId="work-filter"
                      className="work-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  <span>{f}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="work-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onOpen={setActive}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length > INITIAL_COUNT && (
          <Reveal className="work-more">
            <button
              className="btn btn-ghost"
              onClick={() => setShowAll((v) => !v)}
            >
              {showAll
                ? "Show fewer projects"
                : `Show all projects (${filtered.length})`}
              <span
                className="btn-icon"
                style={{ transform: showAll ? "rotate(45deg)" : "none" }}
              >
                {showAll ? <Plus size={18} /> : <ArrowUpRight size={18} />}
              </span>
            </button>
          </Reveal>
        )}
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </Panel>
  );
}
