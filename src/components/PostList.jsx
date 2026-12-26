import { FaDev } from "react-icons/fa";
import { HiOutlineExternalLink } from "react-icons/hi";
import { SiMedium } from "react-icons/si";

const format = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export default function PostList({ posts, heading: Heading = "h2" }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map(({ title, url, date, source, description }) => {
        const Icon = source === "Medium" ? SiMedium : FaDev;
        return (
          <li key={url} className="relative flex flex-col rounded-xl border bg-white p-5 shadow-sm transition-shadow hover:shadow-lg">
            <p className="flex items-center gap-2 text-xs font-medium text-gray-500">
              <Icon aria-hidden="true" className="text-lg text-gray-900" /> {source} · <time dateTime={date}>{format(date)}</time>
            </p>
            <Heading className="mt-3 font-poppins text-lg font-semibold text-gray-900">
              <a href={url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 hover:text-primary">
                {title}
              </a>
            </Heading>
            {description && <p className="mt-2 text-sm text-gray-600">{description}</p>}
            <p aria-hidden="true" className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold text-primary">
              Read on {source} <HiOutlineExternalLink />
            </p>
          </li>
        );
      })}
    </ul>
  );
}
