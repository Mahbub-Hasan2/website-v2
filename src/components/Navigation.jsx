import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { Link, NavLink } from "react-router-dom";
import { profile } from "../data/site.js";

const items = [
  ["/", "Home"],
  ["/projects", "Projects"],
  ["/axivy", "Axivy"],
  ["/service", "Services"],
  ["/blogs", "Blog"],
  ["/contact", "Contact"],
];

const linkClass = ({ isActive }) =>
  `block rounded px-3 py-2.5 text-sm font-medium hover:text-primary ${isActive ? "text-primary" : "text-gray-700"}`;

// App gives this a new key on every page change, so the phone menu closes after a tap.
export default function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-white shadow-sm">
      <nav aria-label="Main" className="wrap flex flex-wrap items-center justify-between py-2">
        <Link to="/" className="py-2 font-inter font-semibold text-primary" aria-label="Mahbub, home">
          {".{/"} Mahbub {"/}"}
        </Link>
        <button
          type="button"
          className="rounded-lg p-2.5 text-2xl text-gray-600 hover:bg-gray-100 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
        <div id="main-menu" className={`${open ? "block" : "hidden"} w-full pb-3 lg:flex lg:w-auto lg:items-center lg:pb-0`}>
          <ul className="lg:flex">
            {items.map(([to, label]) => (
              <li key={to}>
                <NavLink to={to} end={to === "/"} className={linkClass}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-primary mt-2 lg:ml-3 lg:mt-0">
            My Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
