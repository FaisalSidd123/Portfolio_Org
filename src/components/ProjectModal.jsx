import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, X } from "lucide-react";
import { lockScroll } from "../lib/scroll";
import { EASE } from "../lib/ease";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    lockScroll(true);
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            data-lenis-prevent
            initial={{ y: "6%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "4%", opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={onClose}
              aria-label="Close case study"
            >
              <X size={18} />
            </button>

            <div className="modal-head">
              <span className="eyebrow">
                {project.category} · {project.year}
              </span>
              <h3 id="modal-title" className="h2">
                {project.title}
              </h3>
              <p className="lead">{project.subtitle}</p>
            </div>

            <motion.div
              className="modal-image"
              initial={{ clipPath: "inset(12% 6% 12% 6% round 18px)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0% round 18px)" }}
              transition={{ duration: 1, ease: EASE, delay: 0.1 }}
            >
              <img
                src={encodeURI(project.image)}
                alt={`${project.title} preview`}
              />
            </motion.div>

            <div className="modal-body">
              <div className="modal-overview">
                <h4 className="modal-label">Overview</h4>
                {project.overview.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}

                <h4 className="modal-label">What we delivered</h4>
                <ul className="modal-features">
                  {project.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>

              <aside className="modal-aside">
                <div>
                  <h4 className="modal-label">Scope</h4>
                  <p>{project.scope}</p>
                </div>
                <div>
                  <h4 className="modal-label">Stack</h4>
                  <div className="modal-stack">
                    {project.stack.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                {(project.liveUrl || project.repoUrl) && (
                  <div className="modal-links">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary"
                      >
                        Visit live site
                        <span className="btn-icon">
                          <ArrowUpRight size={18} />
                        </span>
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-ghost"
                      >
                        <Code2 size={16} /> View source
                      </a>
                    )}
                  </div>
                )}
              </aside>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
