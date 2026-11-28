// Central place for site copy and settings.
// Edit text here instead of hunting through components.

export const BRAND = {
  name: "F&W Gllitch",
  short: "Gllitch",
  tagline: "Design & development studio",
};

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Studio", href: "#studio" },
  { label: "Contact", href: "#contact" },
];

// Contact details shown beside the form and in the footer.
// Leave a value empty ("") to hide it — only fill in real details.
export const CONTACT = {
  email: "",
  phone: "",
  location: "",
};

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/FaisalSidd123" },
  // { label: "LinkedIn", href: "https://linkedin.com/company/..." },
  // { label: "Instagram", href: "https://instagram.com/..." },
];

export const SERVICES = [
  {
    id: "web",
    title: "Websites & Web Platforms",
    description:
      "Fast, search-friendly marketing sites and platforms that are easy for your team to run and update.",
    deliverables: ["Marketing websites", "Landing pages", "E-commerce", "CMS integration"],
  },
  {
    id: "apps",
    title: "Web Apps & Dashboards",
    description:
      "Custom applications, client portals and internal tools, taken from first MVP to production.",
    deliverables: ["SaaS & portals", "Admin dashboards", "Auth & payments", "AI integrations"],
  },
  {
    id: "automation",
    title: "Automation & AI",
    description:
      "Workflows that capture leads, sync your tools and handle repetitive work, so your team doesn't have to.",
    deliverables: ["Lead workflows", "CRM & tool sync", "AI assistants", "Reporting"],
  },
  {
    id: "design",
    title: "Brand & Interface Design",
    description:
      "Identity and UI systems that feel considered at every touchpoint, from logo to checkout.",
    deliverables: ["Brand identity", "UI / UX design", "Design systems", "Prototyping"],
  },
  {
    id: "growth",
    title: "SEO & Growth",
    description:
      "Technical SEO, analytics and conversion work that turns visitors into enquiries and sales.",
    deliverables: ["Technical SEO", "Analytics setup", "Conversion optimisation", "Performance"],
  },
];

export const PROCESS = [
  {
    title: "Discover",
    description:
      "We learn your business, your customers and your goals, then agree on scope, timeline and what success looks like.",
  },
  {
    title: "Design",
    description:
      "Wireframes become polished interfaces. You review real screens early, so there are no surprises later.",
  },
  {
    title: "Build",
    description:
      "We develop in short, visible iterations with clean, maintainable code and a staging link you can follow along on.",
  },
  {
    title: "Launch & grow",
    description:
      "We handle deployment, analytics and SEO foundations, then stay on hand to improve what's working.",
  },
];

export const STACK = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "PostgreSQL",
  "Supabase",
  "Firebase",
  "MongoDB",
  "Tailwind CSS",
  "Framer Motion",
  "GSAP",
  "Figma",
];
