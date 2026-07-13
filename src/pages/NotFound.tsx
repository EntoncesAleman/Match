import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <div className="text-5xl">🐕‍🦺</div>
      <h1 className="mt-4 font-display text-2xl font-bold text-ink">Página no encontrada</h1>
      <p className="mt-2 text-ink/60">Parece que este hueso está enterrado en otro lado.</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-200 hover:bg-brand-600"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
