import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice, products } from "../data/products";
import { ProductVisual } from "../components/ProductVisual";

const SHIPPING = 4999;
const FREE_SHIPPING_THRESHOLD = 60000;

export function Cart() {
  const { items, removeItem, updateQty } = useCart();

  const enriched = items.map((item, index) => ({
    item,
    index,
    product: products.find((p) => p.id === item.productId),
  }));

  const subtotal = enriched.reduce(
    (sum, { item, product }) => sum + (product ? product.price * item.qty : 0),
    0,
  );
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <div className="text-5xl">🛍️</div>
        <h1 className="mt-4 font-display text-2xl font-bold text-ink">Tu carrito está vacío</h1>
        <p className="mt-2 text-ink/60">
          Todavía no agregaste ningún conjunto. ¡Vamos a encontrar el look perfecto!
        </p>
        <Link
          to="/tienda"
          className="mt-6 inline-block rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-200 hover:bg-brand-600"
        >
          Ir a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-ink">Tu carrito</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {enriched.map(({ item, index, product }) => {
            if (!product) return null;
            return (
              <div
                key={index}
                className="flex flex-col gap-4 rounded-2xl border border-brand-100 bg-white p-4 sm:flex-row sm:items-center"
              >
                <div className="flex justify-center rounded-xl bg-brand-50/60 p-3">
                  <ProductVisual product={product} className="scale-75" />
                </div>
                <div className="flex-1">
                  <Link
                    to={`/producto/${product.slug}`}
                    className="font-display font-semibold text-ink hover:text-brand-600"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm text-ink/60">
                    Talle humano: {item.humanSize} · Talle perro: {item.dogSize}
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <span
                      className="h-4 w-4 rounded-full border border-ink/10"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center rounded-full border border-brand-200">
                    <button
                      onClick={() => updateQty(index, item.qty - 1)}
                      className="px-3 py-1.5 text-ink/70"
                      aria-label="Restar cantidad"
                    >
                      −
                    </button>
                    <span className="w-6 text-center">{item.qty}</span>
                    <button
                      onClick={() => updateQty(index, item.qty + 1)}
                      className="px-3 py-1.5 text-ink/70"
                      aria-label="Sumar cantidad"
                    >
                      +
                    </button>
                  </div>
                  <span className="w-24 text-right font-semibold text-ink">
                    {formatPrice(product.price * item.qty)}
                  </span>
                  <button
                    onClick={() => removeItem(index)}
                    className="text-ink/40 hover:text-brand-600"
                    aria-label="Eliminar del carrito"
                  >
                    ✕
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="h-fit rounded-2xl border border-brand-100 bg-white p-6">
          <h2 className="font-display text-lg font-semibold text-ink">Resumen</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-ink/70">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-ink/70">
              <span>Envío</span>
              <span>{shipping === 0 ? "Gratis" : formatPrice(shipping)}</span>
            </div>
            {shipping > 0 && (
              <p className="text-xs text-teal-600">
                Te faltan {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} para envío gratis.
              </p>
            )}
          </div>
          <div className="mt-4 flex justify-between border-t border-brand-100 pt-4 font-display text-lg font-bold text-ink">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <Link
            to="/checkout"
            className="mt-6 block rounded-full bg-brand-500 px-6 py-3 text-center font-semibold text-white shadow-lg shadow-brand-200 hover:bg-brand-600"
          >
            Finalizar compra
          </Link>
        </div>
      </div>
    </div>
  );
}
