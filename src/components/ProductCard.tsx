import { Link } from "react-router-dom";
import type { Product } from "../types/product";
import { formatPrice } from "../data/products";
import { ProductVisual } from "./ProductVisual";
import { Rating } from "./Rating";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/producto/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-brand-100 bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-100"
    >
      <div className="relative flex items-center justify-center bg-brand-50/60 py-8">
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-cream">
            {product.badge}
          </span>
        )}
        {product.isNew && (
          <span className="absolute right-3 top-3 rounded-full bg-teal-500 px-3 py-1 text-xs font-semibold text-cream">
            Nuevo
          </span>
        )}
        <ProductVisual product={product} />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-lg font-semibold text-ink group-hover:text-brand-600">
          {product.name}
        </h3>
        <Rating value={product.rating} reviews={product.reviews} />
        <div className="mt-auto flex items-baseline gap-2 pt-2">
          <span className="text-lg font-bold text-brand-600">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-sm text-ink/40 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
