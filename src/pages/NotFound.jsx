import { Link } from "react-router-dom";
import usePageMeta from "../lib/usePageMeta.js";

export default function NotFound() {
  usePageMeta({ title: "Page not found | Munir Uddin Mahbub" });
  return (
    <section className="wrap py-24 text-center">
      <p className="font-poppins text-6xl font-bold text-primary">404</p>
      <h1 className="mt-3 font-poppins text-2xl font-semibold text-gray-900">This page could not be found</h1>
      <p className="mt-2 text-gray-600">The address may be wrong, or the page may have moved.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link to="/" className="btn-primary">
          Go home
        </Link>
        <Link to="/projects" className="btn-outline">
          See projects
        </Link>
      </div>
    </section>
  );
}
