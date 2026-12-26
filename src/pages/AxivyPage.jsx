import { HiOutlineExternalLink } from "react-icons/hi";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import { pages } from "../data/seo.js";
import usePageMeta from "../lib/usePageMeta.js";

const steps = [
  ["A customer asks", "On the website, WhatsApp or Instagram."],
  ["It is saved", "Name, phone and request go into one list."],
  ["You get an alert", "So you know about it right away."],
  ["You reply on WhatsApp", "Starting from a ready-written reply."],
  ["It is booked", "With a reminder, so no one forgets."],
];

const services = [
  "Websites",
  "WhatsApp enquiry systems",
  "Lead management",
  "CRM setup",
  "Business automation",
  "AI assistants for common questions",
];

export default function AxivyPage() {
  usePageMeta(pages["/axivy"]);
  return (
    <>
      <section className="wrap py-12 text-center">
        <img src="/images/axivy-logo.webp" alt="" width="400" height="200" className="mx-auto w-56" />
        <h1 className="mt-4 font-poppins text-3xl font-bold text-gray-900 md:text-4xl">Axivy, my agency</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
          Axivy builds simple websites and WhatsApp enquiry systems for small businesses in Qatar. The goal is that every
          customer message is saved, answered and followed up.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="https://axivy.vercel.app" target="_blank" rel="noopener noreferrer" className="btn-primary">
            Visit Axivy <HiOutlineExternalLink aria-hidden="true" />
          </a>
          <Link to="/contact" className="btn-outline">
            Talk to me
          </Link>
        </div>
      </section>

      <section className="bg-[#F4F7FD] py-14">
        <div className="wrap">
          <SectionHeading title="Why I started it">
            I also run Gari Qatar, a car accessories store, so I know the problems of WhatsApp orders and follow-ups
            first-hand. We test our systems there before we set them up for a client.
          </SectionHeading>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map(([title, text], i) => (
              <li key={title} className="rounded-xl bg-white p-5 shadow-sm">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-3 font-poppins font-semibold text-gray-900">{title}</h3>
                <p className="mt-1 text-sm text-gray-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-14">
        <SectionHeading title="What Axivy does">
          It starts with a free one-page audit. After that you get the exact scope and a fixed price in writing.
        </SectionHeading>
        <ul className="flex flex-wrap justify-center gap-3">
          {services.map((s) => (
            <li key={s} className="rounded-lg border bg-white px-4 py-2.5 text-sm font-medium shadow-sm">
              {s}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#7A1735] py-14 text-white">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-white/80">Our product</p>
            <h2 className="mt-1 font-poppins text-3xl font-bold">Axivy Restaurant OS</h2>
            <p className="mt-4 text-white/90">
              Restaurants and cafes in Qatar get their own online menu, QR ordering and order link in English and Arabic.
              Guests order directly, with 0% commission from Axivy, and every order adds to the restaurant's own customer
              list.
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
                How it was built
              </Link>
            </div>
          </div>
          <img
            src="/images/restaurant-os.webp"
            alt="Axivy Restaurant OS: your own online ordering, no commission"
            width="1100"
            height="688"
            loading="lazy"
            className="rounded-xl shadow-lg"
          />
        </div>
      </section>
    </>
  );
}
