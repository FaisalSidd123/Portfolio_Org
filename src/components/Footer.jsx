import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import BrandLogo from "./ui/BrandLogo";
import { BRAND, CONTACT, NAV_LINKS, SERVICES, SOCIALS } from "../data/site";
import { scrollToTarget } from "../lib/scroll";
import { EASE } from "../lib/ease";
import "./Footer.css";

export default function Footer() {
  const go = (href) => (e) => {
    e.preventDefault();
    scrollToTarget(href);
  };

  return (
    <footer className="footer panel panel-base">
      <div className="container">
        <div className="footer-top">
          <div className="footer-intro">
            <BrandLogo variant="mark" className="footer-mark" />
            <p className="h3">
              Websites, apps and brands,{" "}
              <span className="serif">designed with care.</span>
            </p>
            {CONTACT.email && (
              <a
                href={`mailto:${CONTACT.email}`}
                className="footer-email link-underline"
              >
                {CONTACT.email}
              </a>
            )}
          </div>

          <div className="footer-cols">
            <div>
              <h4 className="modal-label">Navigate</h4>
              <ul>
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={go(l.href)}
                      className="link-underline"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="modal-label">Services</h4>
              <ul>
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <a
                      href="#services"
                      onClick={go("#services")}
                      className="link-underline"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {SOCIALS.length > 0 && (
              <div>
                <h4 className="modal-label">Connect</h4>
                <ul>
                  {SOCIALS.map((s) => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="link-underline"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <motion.div
          className="footer-wordmark"
          aria-hidden="true"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span
            variants={{ hidden: { y: "100%" }, show: { y: "0%" } }}
            transition={{ duration: 1.2, ease: EASE }}
          >
            Gllitch
          </motion.span>
        </motion.div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </span>
          <button
            className="footer-top-btn"
            onClick={() => scrollToTarget("#top")}
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
