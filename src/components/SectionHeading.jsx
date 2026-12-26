export default function SectionHeading({ as: Tag = "h2", title }) {
  return <Tag className="mb-5 font-poppins text-xl font-bold text-gray-900 sm:text-2xl md:mb-6">{title}</Tag>;
}
