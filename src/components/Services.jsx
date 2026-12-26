const services = [
  ["Full website creation", "Business, portfolio, company, e-commerce store or blog."],
  ["Online store & shopping", "Payment gateway and shopping cart."],
  ["Fixing problems", "Any type of problems & bugs."],
  ["Maintenance & optimization", "Slow loading website? I can boost the speed."],
];

export default function Services() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4">
      {services.map(([name, text]) => (
        <li key={name} className="rounded-xl border-l-4 border-primary bg-white p-3 sm:p-4 shadow-sm">
          <h3 className="font-poppins text-sm sm:text-base font-semibold text-gray-900">{name}</h3>
          <p className="mt-1 text-xs sm:text-sm text-gray-600">{text}</p>
        </li>
      ))}
    </ul>
  );
}
