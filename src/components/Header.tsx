import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { categoryLabels } from "../data/products";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition hover:text-brand-600 ${
    isActive ? "text-brand-600" : "text-ink/70"
  }`;

export function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="animate-wag text-2xl" aria-hidden>
            🐾
          </span>
          <span className="font-display text-xl font-extrabold tracking-tight text-ink">
            Match
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/tienda" className={navLinkClass} end>
            Toda la tienda
          </NavLink>
          {Object.entries(categoryLabels).map(([key, label]) => (
            <NavLink key={key} to={`/tienda?categoria=${key}`} className={navLinkClass}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/nosotros" className={navLinkClass}>
            Nosotros
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/carrito"
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-cream shadow-sm transition hover:bg-brand-600"
            aria-label="Ver carrito"
          >
            🛍️
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-teal-500 px-1 text-xs font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-200 text-ink md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Abrir menú"
            aria-expanded={open}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-3 border-t border-brand-100 px-4 py-4 md:hidden">
          <NavLink to="/tienda" className={navLinkClass} end onClick={() => setOpen(false)}>
            Toda la tienda
          </NavLink>
          {Object.entries(categoryLabels).map(([key, label]) => (
            <NavLink
              key={key}
              to={`/tienda?categoria=${key}`}
              className={navLinkClass}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          <NavLink to="/nosotros" className={navLinkClass} onClick={() => setOpen(false)}>
            Nosotros
          </NavLink>
        </nav>
      )}
    </header>
  );
}
