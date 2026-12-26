export default function SectionHeading({ as: Tag = "h2", label, title, children }) {
  return (
    <div className="mx-auto mb-6 max-w-2xl md:mb-8 text-center">
      {label && <p className="font-poppins text-xs font-bold uppercase tracking-wide text-gray-500">{label}</p>}
      <Tag className="font-poppins text-xl font-bold text-gray-900 sm:text-2xl md:text-3xl">{title}</Tag>
      {children && <p className="mt-2 text-sm text-gray-600">{children}</p>}
    </div>
  );
}
