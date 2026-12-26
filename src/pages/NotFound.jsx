import { Link } from "react-router-dom";
import usePageMeta from "../lib/usePageMeta.js";

export default function NotFound() {
  usePageMeta({ title: "Page not found | Munir Uddin Mahbub" });
  return (
    <section className="wrap py-16 text-center">
      <p className="font-poppins text-5xl font-bold text-primary">404</p>
      <h1 className="mt-3 font-poppins text-lg font-semibold text-gray-900">This page could not be found</h1>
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
