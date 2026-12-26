import Picture from "./Picture.jsx";

const work = [
  ["Zawiyah Foundation", "Full-stack developer, internship", "Mar 2021 - Dec 2021"],
  ["Payra Soft", "Full-stack developer, internship", "Jan 2021 - Feb 2021"],
];
const courses = [
  ["Think in a Redux Way", "Learn with Sumit", "2020"],
  ["Complete Web Development Course", "Programming Hero", "2020"],
];

const List = ({ title, items }) => (
  <div>
    <h3 className="font-poppins text-sm font-semibold text-gray-800 sm:text-base">{title}</h3>
    <ul className="mt-2 divide-y border-y">
      {items.map(([name, detail, date]) => (
        <li key={name} className="flex items-baseline justify-between gap-4 py-3">
          <div>
            <p className="text-sm font-semibold text-gray-900">{name}</p>
            <p className="text-xs text-gray-600 sm:text-sm">{detail}</p>
          </div>
          <p className="shrink-0 text-xs text-gray-500">{date}</p>
        </li>
      ))}
    </ul>
  </div>
);

const Start = () => (
  <figure className="flex items-center gap-4 md:col-span-2">
    <Picture src="/images/mahbub.webp" alt="Munir Uddin Mahbub a few years ago" className="w-24 sm:w-28" />
    <figcaption className="text-sm text-gray-600">Me when I started coding.</figcaption>
  </figure>
);

export default function Experience() {
  return (
    <div className="grid gap-6 md:grid-cols-2 md:gap-8">
      <List title="Work" items={work} />
      <List title="Courses" items={courses} />
      <Start />
    </div>
  );
}
