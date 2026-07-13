import { Link } from "react-router-dom";
import { categoryLabels } from "../data/products";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-brand-100 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl" aria-hidden>
              🐾
            </span>
            <span className="font-display text-xl font-extrabold text-ink">Match</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-ink/60">
            Outfits a juego para vos y tu perro. Porque el mejor look es el que se comparte con
            cuatro patas.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
            Categorías
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-ink/60">
            {Object.entries(categoryLabels).map(([key, label]) => (
              <li key={key}>
                <Link to={`/tienda?categoria=${key}`} className="hover:text-brand-600">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
            Ayuda
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-ink/60">
            <li>
              <Link to="/nosotros" className="hover:text-brand-600">
                Sobre Match
              </Link>
            </li>
            <li>
              <Link to="/tienda" className="hover:text-brand-600">
                Guía de talles
              </Link>
            </li>
            <li>
              <a href="mailto:hola@match-outfits.com" className="hover:text-brand-600">
                hola@match-outfits.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brand-100 px-4 py-4 text-center text-xs text-ink/40">
        © {new Date().getFullYear()} Match. Hecho con cariño para vos y tu mejor amigo.
      </div>
    </footer>
  );
}
