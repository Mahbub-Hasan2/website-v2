import { Link } from "react-router-dom";
import Picture from "./Picture.jsx";

export default function ProjectCard({ project, priority = false }) {
  const { slug, title, summary, image, category, skills, note } = project;
  const nameOnly = (
    <div className="grid h-full place-items-center bg-gradient-to-br from-blue-600 to-blue-900 p-6 text-center font-poppins text-2xl font-bold text-white">
      {title}
    </div>
  );
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition-shadow focus-within:shadow-lg hover:shadow-lg">
      <div className="aspect-[16/10] overflow-hidden border-b bg-gray-100">
        {image ? (
          <Picture
            src={image}
            alt=""
            priority={priority}
            fallback={nameOnly}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          nameOnly
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">{category}</p>
        <h3 className="mt-1 font-poppins text-lg font-semibold text-gray-900">
          {/* The link covers the whole card, so it works by touch, mouse and keyboard. */}
          <Link to={`/project/${slug}`} className="after:absolute after:inset-0 hover:text-primary">
            {title}
          </Link>
        </h3>
        {summary && <p className="mt-2 text-sm text-gray-600">{summary}</p>}
        {note && <p className="mt-2 text-xs text-gray-500">{note}</p>}
        <ul className="mt-auto flex flex-wrap gap-2 pt-4">
          {skills.slice(0, 4).map((s) => (
            <li key={s} className="tag">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
