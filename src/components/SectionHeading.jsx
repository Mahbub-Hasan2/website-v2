export default function SectionHeading({ as: Tag = "h2", label, title, children }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      {label && <p className="font-poppins text-sm font-bold uppercase tracking-wide text-gray-500">{label}</p>}
      <Tag className="font-poppins text-3xl font-bold text-gray-900 md:text-4xl">{title}</Tag>
      {children && <p className="mt-3 text-gray-600">{children}</p>}
    </div>
  );
}
