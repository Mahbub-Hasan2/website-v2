const services = [
  ["Full website creation", "Business, portfolio, company, e-commerce store or blog."],
  ["Online store & shopping", "Payment gateway and shopping cart. I can add it to your existing website too."],
  ["Fixing problems", "Bugs on any website."],
  ["Maintenance & speed", "If your website is slow, or you don't have time to maintain it."],
];

export default function Services() {
  return (
    <ul className="divide-y border-y">
      {services.map(([name, text]) => (
        <li key={name} className="py-3">
          <h3 className="font-poppins text-sm font-semibold text-gray-900 sm:text-base">{name}</h3>
          <p className="mt-0.5 text-xs text-gray-600 sm:text-sm">{text}</p>
        </li>
      ))}
    </ul>
  );
}
