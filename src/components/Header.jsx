import { Link, NavLink } from "react-router-dom";

export default function Header() {
  const navClass = ({ isActive }) =>
    `text-sm font-semibold transition ${isActive ? "text-indigo-600" : "text-slate-600 hover:text-indigo-600"}`;
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link
          to="/"
          className="text-2xl font-black tracking-tight text-slate-900"
        >
          Blog<span className="text-indigo-600">Space.</span>
        </Link>
        <nav className="flex items-center gap-6">
          <NavLink to="/" className={navClass}>
            Home
          </NavLink>
          <a
            href="#footer"
            className="text-sm font-semibold text-slate-600 transition hover:text-indigo-600"
          >
            About
          </a>
        </nav>
      </div>
    </header>
  );
}
