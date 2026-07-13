import { Link } from "react-router-dom";
import { products } from "../data/products";
import { ProductCard } from "../components/ProductCard";

const featured = products.filter((p) => p.badge || p.isNew).slice(0, 4);

export function Home() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-700">
              🐾 Nueva colección disponible
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
              Outfits a juego para vos y tu <span className="text-brand-500">mejor amigo</span>
            </h1>
            <p className="mt-4 max-w-md text-lg text-ink/70">
              Conjuntos gemelos, cómodos y con estilo para humanos y perros. Porque las mejores
              fotos se toman de a dos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/tienda"
                className="rounded-full bg-brand-500 px-7 py-3 font-semibold text-white shadow-lg shadow-brand-200 transition hover:bg-brand-600"
              >
                Ver la tienda
              </Link>
              <Link
                to="/nosotros"
                className="rounded-full border border-brand-300 px-7 py-3 font-semibold text-brand-700 transition hover:bg-brand-50"
              >
                Nuestra historia
              </Link>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <div className="flex h-40 w-40 rotate-[-6deg] items-center justify-center rounded-[2rem] bg-gradient-to-br from-brand-400 to-brand-600 text-7xl shadow-xl sm:h-52 sm:w-52 sm:text-8xl">
              🧥
            </div>
            <div className="flex h-32 w-32 rotate-[8deg] items-center justify-center rounded-[2rem] bg-gradient-to-br from-teal-400 to-teal-600 text-6xl shadow-xl sm:h-40 sm:w-40 sm:text-7xl">
              🐕
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-brand-100 bg-white p-5 text-center">
            <div className="text-2xl">✂️</div>
            <h3 className="mt-2 font-display font-semibold text-ink">Talles para todos</h3>
            <p className="mt-1 text-sm text-ink/60">
              De XS a XXL para humanos y de XS a XL para perros de todas las razas.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-100 bg-white p-5 text-center">
            <div className="text-2xl">🌱</div>
            <h3 className="mt-2 font-display font-semibold text-ink">Telas amigables</h3>
            <p className="mt-1 text-sm text-ink/60">
              Materiales suaves e hipoalergénicos, seguros para la piel de tu compañero.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-100 bg-white p-5 text-center">
            <div className="text-2xl">📸</div>
            <h3 className="mt-2 font-display font-semibold text-ink">Hechos para lucirse</h3>
            <p className="mt-1 text-sm text-ink/60">
              Diseños pensados para esa foto que va a juntar cientos de likes.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-display text-2xl font-bold text-ink">Destacados</h2>
          <Link to="/tienda" className="text-sm font-semibold text-brand-600 hover:underline">
            Ver todo →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
