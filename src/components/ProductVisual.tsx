import type { Product } from "../types/product";

export function ProductVisual({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  return (
    <div className={`relative flex items-center justify-center gap-3 ${className}`}>
      <div
        className={`flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br text-4xl shadow-inner sm:h-28 sm:w-28 sm:text-5xl ${product.human.gradient}`}
      >
        <span aria-hidden>{product.human.emoji}</span>
      </div>
      <div className="flex flex-col items-center text-brand-500">
        <span className="text-xl leading-none" aria-hidden>
          ✕
        </span>
      </div>
      <div
        className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br text-3xl shadow-inner sm:h-24 sm:w-24 sm:text-4xl ${product.dog.gradient}`}
      >
        <span aria-hidden>{product.dog.emoji}</span>
      </div>
    </div>
  );
}
