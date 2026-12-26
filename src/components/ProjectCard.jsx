import { Link } from "react-router-dom";
import Picture from "./Picture.jsx";

export default function ProjectCard({ project, priority = false }) {
  const { slug, title, summary, image, category, skills, note } = project;
  const nameOnly = (
    <div className="grid h-full place-items-center bg-gradient-to-br from-blue-600 to-blue-900 p-3 text-center font-poppins text-base sm:text-xl font-bold text-white">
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
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">{category}</p>
        <h3 className="mt-0.5 font-poppins text-sm sm:text-base font-semibold text-gray-900">
          {/* The link covers the whole card, so it works by touch, mouse and keyboard. */}
          <Link to={`/project/${slug}`} className="after:absolute after:inset-0 hover:text-primary">
            {title}
          </Link>
        </h3>
        {summary && <p className="mt-1 text-xs text-gray-600 sm:text-sm">{summary}</p>}
        {note && <p className="mt-1 text-xs text-gray-500">{note}</p>}
        <ul className="mt-auto hidden flex-wrap gap-1.5 pt-3 sm:flex">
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
