import { useState } from "react";
import ProjectCard from "../components/ProjectCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { projects } from "../data/projects.js";
import { pages } from "../data/seo.js";
import { links } from "../data/site.js";
import { useDashboardProjects } from "../lib/projectsApi.js";
import usePageMeta from "../lib/usePageMeta.js";

const groups = [
  ["Product", "My products", "Things I started and run myself."],
  ["Client work", "Client work", "Built for clients, from the first plan to delivery."],
  ["GitHub", "Code on GitHub", "Projects whose code you can read."],
];

export default function ProjectsPage() {
  usePageMeta(pages["/projects"]);
  const [filter, setFilter] = useState("All");
  const all = [...projects, ...useDashboardProjects()];
  const shown = groups.filter(([category]) => filter === "All" || filter === category);

  return (
    <section className="bg-gray-50 py-12">
      <div className="wrap">
        <SectionHeading as="h1" label="Projects" title="My projects">
          Products I run, work for clients, and code you can read on GitHub.
        </SectionHeading>
        <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap justify-center gap-2">
          {[["All", "All"], ...groups].map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className={filter === value ? "btn-primary" : "btn-outline"}
            >
              {label}
            </button>
          ))}
        </div>
        {shown.map(([category, title, text], group) => (
          <section key={category} className="mb-14">
            <h2 className="font-poppins text-2xl font-bold text-gray-900">{title}</h2>
            <p className="mb-6 mt-1 text-gray-600">{text}</p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {all
                .filter((p) => p.category === category)
                .map((p, i) => (
                  <ProjectCard key={p.slug} project={p} priority={group === 0 && i === 0} />
                ))}
            </div>
          </section>
        ))}
        <p className="text-center">
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
            More on my GitHub
          </a>
        </p>
      </div>
    </section>
  );
}
