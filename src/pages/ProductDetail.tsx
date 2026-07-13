import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { categoryLabels, formatPrice, getProductBySlug, products } from "../data/products";
import { ProductVisual } from "../components/ProductVisual";
import { Rating } from "../components/Rating";
import { ProductCard } from "../components/ProductCard";
import { useCart } from "../context/CartContext";

export function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addItem } = useCart();

  const [humanSize, setHumanSize] = useState(product?.humanSizes[0] ?? "");
  const [dogSize, setDogSize] = useState(product?.dogSizes[0] ?? "");
  const [color, setColor] = useState(product?.colors[0] ?? "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-ink">Producto no encontrado</h1>
        <p className="mt-2 text-ink/60">Puede que el conjunto que buscás ya no esté disponible.</p>
        <Link to="/tienda" className="mt-6 inline-block text-brand-600 hover:underline">
          Volver a la tienda
        </Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  function handleAdd() {
    addItem({ productId: product!.id, humanSize, dogSize, color, qty });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav className="mb-6 text-sm text-ink/50">
        <Link to="/tienda" className="hover:text-brand-600">
          Tienda
        </Link>
        {" / "}
        <Link to={`/tienda?categoria=${product.category}`} className="hover:text-brand-600">
          {categoryLabels[product.category]}
        </Link>
        {" / "}
        <span className="text-ink/80">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="flex items-center justify-center rounded-3xl bg-brand-50/60 py-16">
          <ProductVisual product={product} className="scale-125" />
        </div>

        <div>
          {product.badge && (
            <span className="inline-block rounded-full bg-ink px-3 py-1 text-xs font-semibold text-cream">
              {product.badge}
            </span>
          )}
          <h1 className="mt-3 font-display text-3xl font-bold text-ink">{product.name}</h1>
          <div className="mt-2">
            <Rating value={product.rating} reviews={product.reviews} />
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-2xl font-bold text-brand-600">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-lg text-ink/40 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
          <p className="mt-4 text-ink/70">{product.description}</p>

          <div className="mt-6">
            <h3 className="text-sm font-semibold text-ink">Color</h3>
            <div className="mt-2 flex gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`h-8 w-8 rounded-full border-2 transition ${
                    color === c ? "border-ink scale-110" : "border-transparent"
                  }`}
                  style={{ backgroundColor: c }}
                  aria-label={`Color ${c}`}
                />
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-semibold text-ink">Talle humano</h3>
              <select
                value={humanSize}
                onChange={(e) => setHumanSize(e.target.value)}
                className="mt-2 w-full rounded-xl border border-brand-200 bg-white px-3 py-2"
              >
                {product.humanSizes.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-ink">Talle perro</h3>
              <select
                value={dogSize}
                onChange={(e) => setDogSize(e.target.value)}
                className="mt-2 w-full rounded-xl border border-brand-200 bg-white px-3 py-2"
              >
                {product.dogSizes.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center rounded-full border border-brand-200">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3 py-2 text-lg text-ink/70"
                aria-label="Restar cantidad"
              >
                −
              </button>
              <span className="w-8 text-center">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="px-3 py-2 text-lg text-ink/70"
                aria-label="Sumar cantidad"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAdd}
              className="flex-1 rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-200 transition hover:bg-brand-600"
            >
              {added ? "¡Agregado! 🎉" : "Agregar al carrito"}
            </button>
          </div>

          {added && (
            <button
              onClick={() => navigate("/carrito")}
              className="mt-3 text-sm font-semibold text-brand-600 hover:underline"
            >
              Ir al carrito →
            </button>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 font-display text-2xl font-bold text-ink">
            También te puede gustar
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
