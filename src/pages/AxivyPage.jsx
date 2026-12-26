import { HiOutlineExternalLink } from "react-icons/hi";
import { Link } from "react-router-dom";
import Picture from "../components/Picture.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { pages } from "../data/seo.js";
import usePageMeta from "../lib/usePageMeta.js";

const services = ["Website Development", "WhatsApp Systems", "Lead Management", "CRM Systems", "Business automation"];

export default function AxivyPage() {
  usePageMeta(pages["/axivy"]);
  return (
    <>
      <section className="wrap py-8 md:py-12 text-center">
        <Picture priority src="/images/axivy-logo.webp" alt="" className="mx-auto w-40 sm:w-48" />
        <h1 className="mt-4 font-poppins text-xl font-bold text-gray-900 sm:text-2xl md:text-3xl">My agency</h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm sm:text-base text-gray-600">
          Websites and WhatsApp enquiry systems for small businesses in Qatar.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="https://axivy.vercel.app" target="_blank" rel="noopener noreferrer" className="btn-primary">
            Visit Axivy <HiOutlineExternalLink aria-hidden="true" />
          </a>
          <Link to="/contact" className="btn-outline">
            Contact me
          </Link>
        </div>
      </section>

      <section className="wrap pb-10 md:pb-14">
        <SectionHeading title="Services" />
        <ul className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {services.map((s) => (
            <li key={s} className="rounded-lg border bg-white px-3 py-2 text-xs sm:text-sm font-medium shadow-sm">
              {s}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#7A1735] py-8 text-white md:py-12">
        <div className="wrap grid items-center gap-6 md:grid-cols-2 md:gap-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-white/80">Our product</p>
            <h2 className="mt-1 font-poppins text-xl font-bold sm:text-2xl">Axivy Restaurant OS</h2>
            <p className="mt-2 text-sm text-white/90">
              Operating system for restaurants and cafes in Qatar.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://axivy-restaurant-os.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-white text-[#7A1735] hover:bg-gray-100"
              >
                Try the demo <HiOutlineExternalLink aria-hidden="true" />
              </a>
              <Link to="/project/axivy-restaurant-os" className="btn border border-white/70 text-white hover:bg-white/10">
                Details
              </Link>
            </div>
          </div>
          <Picture
            src="/images/restaurant-os.webp"
            alt="Axivy Restaurant OS: your own online ordering, no commission"
            className="rounded-xl shadow-lg"
          />
        </div>
      </section>
    </>
  );
}
