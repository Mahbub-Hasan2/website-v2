const services = [
  [
    "Full websites",
    "Business sites, portfolios, blogs and company websites, designed for phones first and built from start to finish.",
  ],
  [
    "Online stores",
    "Product pages, cart, checkout and payment. I can also add a shop to the website you already have.",
  ],
  [
    "Fixing problems",
    "Something broken on your website? I find the cause, fix it and tell you what went wrong.",
  ],
  [
    "Speed and maintenance",
    "A slow website loses visitors. I make it faster, and can look after it if you don't have the time.",
  ],
];

export default function Services() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {services.map(([name, text]) => (
        <li key={name} className="rounded-xl border-l-4 border-primary bg-white p-5 shadow-sm">
          <h3 className="font-poppins text-lg font-semibold text-gray-900">{name}</h3>
          <p className="mt-2 text-sm text-gray-600">{text}</p>
        </li>
      ))}
    </ul>
  );
}
