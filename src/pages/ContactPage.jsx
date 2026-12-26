import ContactDetails from "../components/ContactDetails.jsx";
import { pages } from "../data/seo.js";
import usePageMeta from "../lib/usePageMeta.js";

export default function ContactPage() {
  usePageMeta(pages["/contact"]);
  return (
    <section className="bg-[#F4F7FD] py-8 md:py-12">
      <div className="wrap">
        <ContactDetails />
      </div>
    </section>
  );
}
