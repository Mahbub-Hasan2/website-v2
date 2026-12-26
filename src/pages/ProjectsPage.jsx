import { useState } from "react";
import ProjectCard from "../components/ProjectCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { projects } from "../data/projects.js";
import { pages } from "../data/seo.js";
import { links } from "../data/site.js";
import { useDashboardProjects } from "../lib/projectsApi.js";
import usePageMeta from "../lib/usePageMeta.js";

const filters = ["All", "Product", "Client work", "GitHub"];

export default function ProjectsPage() {
  usePageMeta(pages["/projects"]);
  const [filter, setFilter] = useState("All");
  const all = [...projects, ...useDashboardProjects()];
  const shown = filter === "All" ? all : all.filter((p) => p.category === filter);

  return (
    <section className="bg-gray-50 py-12">
      <div className="wrap">
        <SectionHeading as="h1" label="Projects" title="My projects">
          Products I run, work for clients, and code you can read on GitHub.
        </SectionHeading>
        <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={filter === f ? "btn-primary" : "btn-outline"}
            >
              {f === "Product" ? "My products" : f}
            </button>
          ))}
        </div>
        <h2 className="sr-only">Project list</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <p className="mt-10 text-center">
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
            More on my GitHub
          </a>
        </p>
      </div>
    </section>
  );
}
