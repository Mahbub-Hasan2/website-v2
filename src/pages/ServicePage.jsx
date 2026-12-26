import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import Services from "../components/Services.jsx";
import Video from "../components/Video.jsx";
import { pages } from "../data/seo.js";
import usePageMeta from "../lib/usePageMeta.js";

export default function ServicePage() {
  usePageMeta(pages["/service"]);
  return (
    <section className="bg-[#F4F7FD] py-12">
      <div className="wrap">
        <SectionHeading as="h1" label="Services" title="What I do" />
        <h2 className="sr-only">List of services</h2>
        <div className="grid items-center gap-8 lg:grid-cols-[3fr_2fr]">
          <Services />
          <Video />
        </div>
        <p className="mt-10 text-center">
          <Link to="/contact" className="btn-primary">
            Tell me about your project
          </Link>
        </p>
      </div>
    </section>
  );
}
