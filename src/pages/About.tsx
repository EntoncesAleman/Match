import { Link } from "react-router-dom";

export function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-ink">Nuestra historia</h1>
      <p className="mt-4 text-ink/70">
        Match nació de una idea simple: si tu perro te acompaña a todos lados, ¿por qué no
        vestirse igual? Diseñamos conjuntos gemelos —para vos y tu perro— pensados para que sean
        cómodos, resistentes y, sobre todo, que se vean increíbles en cualquier foto.
      </p>
      <p className="mt-4 text-ink/70">
        Cada colección se piensa en pareja: la misma paleta de colores, el mismo espíritu, pero
        con cortes adaptados a cada cuerpo. Usamos telas suaves e hipoalergénicas para que tu
        compañero esté tan cómodo como vos.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-brand-50 p-5 text-center">
          <div className="text-3xl">🧵</div>
          <p className="mt-2 text-sm font-semibold text-ink">Diseño en pareja</p>
        </div>
        <div className="rounded-2xl bg-brand-50 p-5 text-center">
          <div className="text-3xl">🐾</div>
          <p className="mt-2 text-sm font-semibold text-ink">Pensado para perros reales</p>
        </div>
        <div className="rounded-2xl bg-brand-50 p-5 text-center">
          <div className="text-3xl">💛</div>
          <p className="mt-2 text-sm font-semibold text-ink">Hecho con cariño</p>
        </div>
      </div>
      <Link
        to="/tienda"
        className="mt-10 inline-block rounded-full bg-brand-500 px-7 py-3 font-semibold text-white shadow-lg shadow-brand-200 hover:bg-brand-600"
      >
        Ver la colección
      </Link>
    </div>
  );
}
