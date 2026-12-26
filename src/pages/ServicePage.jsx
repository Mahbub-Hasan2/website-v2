import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import Services from "../components/Services.jsx";
import Video from "../components/Video.jsx";
import { pages } from "../data/seo.js";
import usePageMeta from "../lib/usePageMeta.js";

export default function ServicePage() {
  usePageMeta(pages["/service"]);
  return (
    <section className="py-8 md:py-12">
      <div className="wrap">
        <SectionHeading as="h1" title="What I do" />
        <h2 className="sr-only">List of services</h2>
        <div className="grid items-start gap-6 md:grid-cols-2 md:gap-8">
          <Services />
          <Video />
        </div>
        <p className="mt-6">
          <Link to="/contact" className="btn-primary">
            Contact me
          </Link>
        </p>
      </div>
    </section>
  );
}
