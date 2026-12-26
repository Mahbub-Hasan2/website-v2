import { useEffect, useState } from "react";
import { BsGithub } from "react-icons/bs";
import { HiArrowLeft, HiArrowRight, HiOutlineExternalLink } from "react-icons/hi";
import { Link, useParams } from "react-router-dom";
import Picture from "../components/Picture.jsx";
import ProjectSkeleton from "../components/ProjectSkeleton.jsx";
import { getProject, projects } from "../data/projects.js";
import { profile } from "../data/site.js";
import { fetchDashboardProject } from "../lib/projectsApi.js";
import usePageMeta from "../lib/usePageMeta.js";
import NotFound from "./NotFound.jsx";

const Part = ({ title, children }) => (
  <section className="mt-8">
    <h2 className="font-poppins text-xl font-semibold text-gray-900">{title}</h2>
    <div className="mt-2 space-y-2 text-gray-600">{children}</div>
  </section>
);

function ProjectView({ project }) {
  const { slug, title, category, summary, image, gallery = [], live, github, note, skills, problem, work, result, paragraphs } =
    project;
  usePageMeta({ title: `${title} | ${profile.name}`, description: summary });
  const next = projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];

  return (
    <article className="wrap py-10">
      <Link to="/projects" className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-primary">
        <HiArrowLeft aria-hidden="true" /> All projects
      </Link>
      <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-gray-500">{category}</p>
      <h1 className="font-poppins text-3xl font-bold text-gray-900 md:text-4xl">{title}</h1>
      {summary && <p className="mt-3 max-w-3xl text-lg text-gray-600">{summary}</p>}

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_18rem]">
        <div className="min-w-0">
          {image && (
            <Picture priority src={image} alt={`${title} preview`} className="h-auto w-full rounded-xl border shadow-sm" />
          )}
          {problem && (
            <Part title="The problem">
              <p>{problem}</p>
            </Part>
          )}
          {work && (
            <Part title="What I built">
              <ul className="list-disc space-y-2 pl-5">
                {work.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </Part>
          )}
          {result && (
            <Part title="Where it stands">
              <p>{result}</p>
            </Part>
          )}
          {paragraphs?.length > 0 && (
            <Part title="About this project">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Part>
          )}
        </div>

        <aside aria-label="Project facts" className="space-y-5 rounded-xl border bg-gray-50 p-5 lg:sticky lg:top-24">
          {note && <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">{note}</p>}
          {(live || github) && (
            <div className="grid gap-3">
              {live && (
                <a href={live} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Visit website <HiOutlineExternalLink aria-hidden="true" />
                </a>
              )}
              {github && (
                <a href={github} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <BsGithub aria-hidden="true" /> View code
                </a>
              )}
            </div>
          )}
          {skills.length > 0 && (
            <div>
              <h2 className="font-poppins font-semibold text-gray-900">Built with</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {skills.map((s) => (
                  <li key={s} className="tag">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {gallery.length > 0 && (
        <Part title="Screenshots">
          <div className="grid items-start gap-5 pt-2 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map(({ src, alt }) => (
              <figure key={src}>
                <a href={src} target="_blank" rel="noopener noreferrer">
                  <Picture src={src} alt={alt} className="h-auto w-full rounded-lg border shadow-sm" />
                </a>
                <figcaption className="mt-2 text-sm text-gray-500">{alt}</figcaption>
              </figure>
            ))}
          </div>
        </Part>
      )}

      <p className="mt-12 border-t pt-6 text-right">
        <Link to={`/project/${next.slug}`} className="btn-outline">
          Next: {next.title} <HiArrowRight aria-hidden="true" />
        </Link>
      </p>
    </article>
  );
}

function DashboardProject({ id }) {
  const [state, setState] = useState({ status: "loading" });
  useEffect(() => {
    const ctrl = new AbortController();
    fetchDashboardProject(id, ctrl.signal)
      .then((project) => setState(project ? { status: "ready", project } : { status: "missing" }))
      .catch(() => !ctrl.signal.aborted && setState({ status: "missing" }));
    return () => ctrl.abort();
  }, [id]);

  if (state.status === "loading") return <ProjectSkeleton />;
  if (state.status === "missing") return <NotFound />;
  return <ProjectView project={state.project} />;
}

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (project) return <ProjectView project={project} />;
  // Only ids from the dashboard (24 hex characters) are worth asking the API about.
  return /^[0-9a-f]{24}$/.test(slug) ? <DashboardProject id={slug} /> : <NotFound />;
}
