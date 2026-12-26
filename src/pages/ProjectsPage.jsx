import { useState } from "react";
import ProjectCard from "../components/ProjectCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { projects } from "../data/projects.js";
import { pages } from "../data/seo.js";
import { links } from "../data/site.js";
import { useDashboardProjects } from "../lib/projectsApi.js";
import usePageMeta from "../lib/usePageMeta.js";

const groups = [
  ["Product", "My products"],
  ["Client work", "Client work"],
  ["GitHub", "GitHub projects"],
];

export default function ProjectsPage() {
  usePageMeta(pages["/projects"]);
  const [filter, setFilter] = useState("All");
  const all = [...projects, ...useDashboardProjects()];
  const shown = groups.filter(([category]) => filter === "All" || filter === category);

  return (
    <section className="bg-gray-50 py-8 md:py-12">
      <div className="wrap">
        <SectionHeading as="h1" label="Projects" title="My Recent Projects" />
        <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap justify-center gap-2">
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
        {shown.map(([category, title], group) => (
          <section key={category} className="mb-10">
            <h2 className="mb-4 font-poppins text-lg font-bold sm:text-xl text-gray-900">{title}</h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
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
