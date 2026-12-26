import { FaDev, FaMedium } from "react-icons/fa";
import { HiOutlineExternalLink } from "react-icons/hi";

const format = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export default function PostList({ posts, heading: Heading = "h2" }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
      {posts.map(({ title, url, date, source }) => {
        const Icon = source === "Medium" ? FaMedium : FaDev;
        return (
          <li key={url} className="relative flex flex-col rounded-xl border bg-white p-4 shadow-sm transition-shadow hover:shadow-lg">
            <p className="flex items-center gap-2 text-xs font-medium text-gray-500">
              <Icon aria-hidden="true" className="text-lg text-gray-900" /> {source} · <time dateTime={date}>{format(date)}</time>
            </p>
            <Heading className="mt-2 font-poppins text-sm sm:text-base font-semibold text-gray-900">
              <a href={url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 hover:text-primary">
                {title}
              </a>
            </Heading>
            <p aria-hidden="true" className="mt-auto flex items-center gap-1 pt-3 text-xs font-semibold text-primary">
              Read on {source} <HiOutlineExternalLink />
            </p>
          </li>
        );
      })}
    </ul>
  );
}
