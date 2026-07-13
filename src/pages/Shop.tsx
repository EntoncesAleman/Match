import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { categoryLabels, products } from "../data/products";
import type { Category } from "../types/product";
import { ProductCard } from "../components/ProductCard";

const allSizes = Array.from(
  new Set(products.flatMap((p) => p.humanSizes)),
).sort((a, b) => a.length - b.length || a.localeCompare(b));

const sortOptions = [
  { value: "relevance", label: "Relevancia" },
  { value: "price-asc", label: "Precio: menor a mayor" },
  { value: "price-desc", label: "Precio: mayor a menor" },
  { value: "rating", label: "Mejor calificados" },
] as const;

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("categoria") as Category | null;

  const [size, setSize] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState(60000);
  const [sort, setSort] = useState<(typeof sortOptions)[number]["value"]>("relevance");

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.price <= maxPrice);
    if (categoryParam) list = list.filter((p) => p.category === categoryParam);
    if (size) list = list.filter((p) => p.humanSizes.includes(size));

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
    }
    return list;
  }, [categoryParam, size, maxPrice, sort]);

  function setCategory(cat: Category | null) {
    if (cat) {
      setSearchParams({ categoria: cat });
    } else {
      setSearchParams({});
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-ink">Tienda</h1>
      <p className="mt-1 text-ink/60">
        {filtered.length} {filtered.length === 1 ? "conjunto" : "conjuntos"} disponibles
      </p>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        <aside className="w-full shrink-0 lg:w-64">
          <div className="space-y-6 rounded-2xl border border-brand-100 bg-white p-5">
            <div>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
                Categoría
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  onClick={() => setCategory(null)}
                  className={`rounded-full border px-3 py-1.5 text-sm transition ${
                    !categoryParam
                      ? "border-brand-500 bg-brand-500 text-white"
                      : "border-brand-200 text-ink/70 hover:border-brand-400"
                  }`}
                >
                  Todas
                </button>
                {Object.entries(categoryLabels).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setCategory(key as Category)}
                    className={`rounded-full border px-3 py-1.5 text-sm transition ${
                      categoryParam === key
                        ? "border-brand-500 bg-brand-500 text-white"
                        : "border-brand-200 text-ink/70 hover:border-brand-400"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
                Talle (humano)
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  onClick={() => setSize(null)}
                  className={`rounded-full border px-3 py-1.5 text-sm transition ${
                    !size
                      ? "border-brand-500 bg-brand-500 text-white"
                      : "border-brand-200 text-ink/70 hover:border-brand-400"
                  }`}
                >
                  Todos
                </button>
                {allSizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`rounded-full border px-3 py-1.5 text-sm transition ${
                      size === s
                        ? "border-brand-500 bg-brand-500 text-white"
                        : "border-brand-200 text-ink/70 hover:border-brand-400"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
                Precio máximo
              </h3>
              <input
                type="range"
                min={20000}
                max={60000}
                step={1000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-3 w-full accent-brand-500"
              />
              <p className="mt-1 text-sm text-ink/60">
                Hasta{" "}
                {new Intl.NumberFormat("es-AR", {
                  style: "currency",
                  currency: "ARS",
                  maximumFractionDigits: 0,
                }).format(maxPrice)}
              </p>
            </div>
          </div>
        </aside>

        <div className="flex-1">
          <div className="mb-6 flex justify-end">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="rounded-full border border-brand-200 bg-white px-4 py-2 text-sm text-ink"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-brand-200 py-20 text-center text-ink/50">
              No encontramos conjuntos con esos filtros. Probá ajustar el precio o la categoría.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
