import { useEffect, useState } from "react";
import { projects } from "../data/projects.js";

// Projects added from the dashboard still show up here. The site works without this API.
const API = "https://mahbub-backend.vercel.app/projects";

const getJson = async (url, signal) => {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
};

export function newFromDashboard(list) {
  const known = new Set(projects.map((p) => p.backendId).filter(Boolean));
  return (Array.isArray(list) ? list : [])
    .filter((p) => p?.descriptionId && !known.has(p.descriptionId))
    .map((p) => ({
      slug: p.descriptionId,
      title: p.title,
      category: "Client work",
      summary: "",
      image: p.photo,
      live: p.projectUrl,
      skills: [],
    }));
}

export function useDashboardProjects() {
  const [extra, setExtra] = useState([]);
  useEffect(() => {
    const ctrl = new AbortController();
    getJson(`${API}/0`, ctrl.signal)
      .then((list) => setExtra(newFromDashboard(list)))
      .catch(() => {});
    return () => ctrl.abort();
  }, []);
  return extra;
}

export const fetchDashboardProject = async (id, signal) => {
  const p = await getJson(`${API}/sing/${encodeURIComponent(id)}`, signal);
  if (!p?.title) return null;
  return {
    slug: id,
    title: p.title,
    category: "Client work",
    summary: "",
    live: p.projectUrl,
    skills: p.skills ?? [],
    paragraphs: (p.description ?? []).filter(Boolean),
    gallery: (p.photos ?? []).map(({ photo }, i) => ({ src: photo, alt: `${p.title}, screenshot ${i + 1}` })),
  };
};
