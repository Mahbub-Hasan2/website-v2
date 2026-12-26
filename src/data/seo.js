import { projects } from "./projects.js";

// Title and description of every page. Used in the browser (usePageMeta)
// and at build time (scripts/static-pages.js).
export const pages = {
  "/": {
    title: "Munir Uddin Mahbub | Full-Stack Web Developer in Doha, Qatar",
    description:
      "Full-stack web developer specialized in MERN stack. React, Next.js, Node.js, Express and MongoDB.",
  },
  "/projects": {
    title: "Projects | Munir Uddin Mahbub",
    description: "Recent projects by Munir Uddin Mahbub.",
  },
  "/axivy": {
    title: "Axivy, my agency | Munir Uddin Mahbub",
    description:
      "Websites and WhatsApp enquiry systems for small businesses in Qatar.",
  },
  "/service": {
    title: "Services | Munir Uddin Mahbub",
    description: "Full website creation, online store, fixing problems and maintenance.",
  },
  "/blogs": {
    title: "Blog | Munir Uddin Mahbub",
    description: "JavaScript and React articles by Munir Uddin Mahbub.",
  },
  "/contact": {
    title: "Contact | Munir Uddin Mahbub",
    description: "Phone, WhatsApp, email and contact form.",
  },
  ...Object.fromEntries(
    projects.map((p) => [`/project/${p.slug}`, { title: `${p.title} | Munir Uddin Mahbub`, description: p.summary }])
  ),
};
