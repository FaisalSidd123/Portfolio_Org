import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  ArrowUpRight,
  Check,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { CONTACT, SERVICES } from "../data/site";
import { Magnetic, Reveal, SplitReveal } from "./ui/motion";
import { EASE } from "../lib/ease";
import Panel from "./ui/Panel";
import "./Contact.css";

// EmailJS — same service/template as before. The template receives
// from_name, from_email and message.
const EMAILJS = {
  serviceId: "service_gqnlnei",
  templateId: "template_56m4uuc",
  publicKey: "8zUnTp7KfKeEQns-b",
};

const INTERESTS = SERVICES.map((s) => s.title);
const BUDGETS = ["Under $1k", "$1k – $5k", "$5k – $15k", "$15k+"];

const NEXT_STEPS = [
  "We read your message and reply with a few questions.",
  "A short call to understand goals, scope and timeline.",
  "You receive a clear proposal with cost and milestones.",
];

function Field({
  label,
  name,
  type = "text",
  textarea = false,
  required = true,
}) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <label className={`field ${textarea ? "field-textarea" : ""}`}>
      <Tag
        name={name}
        type={textarea ? undefined : type}
        required={required}
        placeholder=" "
        rows={textarea ? 4 : undefined}
      />
      <span className="field-label">{label}</span>
      <span className="field-line" />
    </label>
  );
}

function ChipGroup({ label, options, value, onChange, multi = false }) {
  const toggle = (opt) => {
    if (multi)
      onChange(
        value.includes(opt) ? value.filter((v) => v !== opt) : [...value, opt],
      );
    else onChange(value === opt ? "" : opt);
  };
  const isOn = (opt) => (multi ? value.includes(opt) : value === opt);

  return (
    <fieldset className="chip-group">
      <legend className="field-legend">{label}</legend>
      <div className="chip-options">
        {options.map((opt) => (
          <button
            type="button"
            key={opt}
            className={`chip-option ${isOn(opt) ? "is-on" : ""}`}
            aria-pressed={isOn(opt)}
            onClick={() => toggle(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function Contact() {
  const [interests, setInterests] = useState([]);
  const [budget, setBudget] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const details = [
      interests.length ? `Interested in: ${interests.join(", ")}` : null,
      budget ? `Budget: ${budget}` : null,
    ].filter(Boolean);

    const message = [
      ...details,
      details.length ? "" : null,
      data.get("message"),
    ]
      .filter((l) => l !== null)
      .join("\n");

    setStatus("sending");
    setError("");
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: data.get("from_name"),
          from_email: data.get("from_email"),
          message,
        },
        { publicKey: EMAILJS.publicKey },
      );
      setStatus("sent");
      form.reset();
      setInterests([]);
      setBudget("");
    } catch (err) {
      setStatus("error");
      setError(err?.text || err?.message || "Something went wrong.");
    }
  };

  const contactItems = [
    CONTACT.email && {
      icon: Mail,
      label: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
    },
    CONTACT.phone && {
      icon: Phone,
      label: CONTACT.phone,
      href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
    },
    CONTACT.location && { icon: MapPin, label: CONTACT.location },
  ].filter(Boolean);

  return (
    <Panel id="contact" tone="alt" className="section contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="container">
        <div className="contact-intro">
          <Reveal>
            <span className="eyebrow">Contact</span>
          </Reveal>
          <SplitReveal
            className="display contact-title"
            parts={[
              { text: "Have a project" },
              { text: "in mind?", className: "serif accent" },
            ]}
          />
          <Reveal delay={0.2}>
            <p className="lead">
              Tell us a little about what you're building. We'll get back to you
              with next steps and an honest estimate.
            </p>
          </Reveal>
        </div>

        <div className="contact-grid">
          <Reveal className="contact-form-wrap">
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  className="contact-success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <motion.span
                    className="contact-success-icon"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 18,
                      delay: 0.15,
                    }}
                  >
                    <Check size={28} />
                  </motion.span>
                  <h3 className="h2">Thank you.</h3>
                  <p className="lead">
                    Your message is on its way. We'll be in touch shortly.
                  </p>
                  <button
                    className="btn btn-ghost"
                    onClick={() => setStatus("idle")}
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="contact-form"
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="field-row">
                    <Field label="Your name" name="from_name" />
                    <Field
                      label="Email address"
                      name="from_email"
                      type="email"
                    />
                  </div>

                  <ChipGroup
                    label="I'm interested in"
                    options={INTERESTS}
                    value={interests}
                    onChange={setInterests}
                    multi
                  />
                  <ChipGroup
                    label="Budget (optional)"
                    options={BUDGETS}
                    value={budget}
                    onChange={setBudget}
                  />

                  <Field
                    label="Tell us about your project"
                    name="message"
                    textarea
                  />

                  <div className="form-footer">
                    <Magnetic strength={0.2}>
                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={status === "sending"}
                      >
                        {status === "sending" ? (
                          <>
                            Sending <Loader2 size={18} className="spin" />
                          </>
                        ) : (
                          <>
                            Send message
                            <span className="btn-icon">
                              <ArrowUpRight size={18} />
                            </span>
                          </>
                        )}
                      </button>
                    </Magnetic>
                    {status === "error" && (
                      <p className="form-error" role="alert">
                        Couldn't send your message ({error}). Please try again
                        in a moment.
                      </p>
                    )}
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          <Reveal delay={0.15} as="aside" className="contact-aside">
            <h4 className="modal-label">What happens next</h4>
            <ol className="next-steps">
              {NEXT_STEPS.map((step, i) => (
                <li key={step}>
                  <span className="next-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            {contactItems.length > 0 && (
              <>
                <h4 className="modal-label" style={{ marginTop: "2.5rem" }}>
                  Reach us directly
                </h4>
                <ul className="contact-direct">
                  {contactItems.map(({ icon: Icon, label, href }) => (
                    <li key={label}>
                      <Icon size={16} />
                      {href ? (
                        <a href={href} className="link-underline">
                          {label}
                        </a>
                      ) : (
                        <span>{label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Reveal>
        </div>
      </div>
    </Panel>
  );
}
