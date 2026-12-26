import { projects } from "./projects.js";

// Title and description of every page. Used in the browser (usePageMeta)
// and at build time (scripts/static-pages.js).
export const pages = {
  "/": {
    title: "Munir Uddin Mahbub | Full-Stack Web Developer in Doha, Qatar",
    description:
      "Full-stack developer working with React, Next.js, Node.js and MongoDB. Founder of Axivy and maker of Axivy Restaurant OS and Deen First.",
  },
  "/projects": {
    title: "Projects | Munir Uddin Mahbub",
    description: "Products, client work and open-source projects built by Munir Uddin Mahbub.",
  },
  "/axivy": {
    title: "Axivy, my agency | Munir Uddin Mahbub",
    description:
      "Axivy builds websites and WhatsApp enquiry systems for small businesses in Qatar, and makes Axivy Restaurant OS.",
  },
  "/service": {
    title: "Services | Munir Uddin Mahbub",
    description: "Full websites, online stores, bug fixing, speed and maintenance for your website.",
  },
  "/blogs": {
    title: "Blog | Munir Uddin Mahbub",
    description: "Articles on JavaScript, React and web development by Munir Uddin Mahbub.",
  },
  "/contact": {
    title: "Contact | Munir Uddin Mahbub",
    description: "Get in touch about a website, a web app or a project idea.",
  },
  ...Object.fromEntries(
    projects.map((p) => [`/project/${p.slug}`, { title: `${p.title} | Munir Uddin Mahbub`, description: p.summary }])
  ),
};
