import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice, products } from "../data/products";

const SHIPPING = 4999;
const FREE_SHIPPING_THRESHOLD = 60000;

export function Checkout() {
  const { items, clear } = useCart();
  const navigate = useNavigate();
  const [placed, setPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const subtotal = items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING;
  const total = subtotal + shipping;

  if (items.length === 0 && !placed) {
    return <Navigate to="/carrito" replace />;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const number = `MTC-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(number);
    setPlaced(true);
    clear();
  }

  if (placed) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <div className="text-5xl">🎉</div>
        <h1 className="mt-4 font-display text-2xl font-bold text-ink">¡Gracias por tu compra!</h1>
        <p className="mt-2 text-ink/60">
          Tu pedido <span className="font-semibold text-brand-600">{orderNumber}</span> fue
          confirmado. Esta es una tienda de demostración, así que no se realizó ningún cobro real.
        </p>
        <Link
          to="/tienda"
          className="mt-6 inline-block rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-200 hover:bg-brand-600"
        >
          Seguir comprando
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-ink">Checkout</h1>
      <p className="mt-1 text-sm text-ink/50">
        Demo sin pagos reales — completá cualquier dato para simular la compra.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-2">
          <fieldset className="rounded-2xl border border-brand-100 bg-white p-6">
            <legend className="px-1 font-display font-semibold text-ink">Datos de contacto</legend>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <input
                required
                placeholder="Nombre completo"
                className="rounded-xl border border-brand-200 px-3 py-2 sm:col-span-2"
              />
              <input
                required
                type="email"
                placeholder="Email"
                className="rounded-xl border border-brand-200 px-3 py-2 sm:col-span-2"
              />
              <input required placeholder="Nombre de tu perro 🐶" className="rounded-xl border border-brand-200 px-3 py-2 sm:col-span-2" />
            </div>
          </fieldset>

          <fieldset className="rounded-2xl border border-brand-100 bg-white p-6">
            <legend className="px-1 font-display font-semibold text-ink">Envío</legend>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <input required placeholder="Dirección" className="rounded-xl border border-brand-200 px-3 py-2 sm:col-span-2" />
              <input required placeholder="Ciudad" className="rounded-xl border border-brand-200 px-3 py-2" />
              <input required placeholder="Código postal" className="rounded-xl border border-brand-200 px-3 py-2" />
            </div>
          </fieldset>

          <fieldset className="rounded-2xl border border-brand-100 bg-white p-6">
            <legend className="px-1 font-display font-semibold text-ink">Pago</legend>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <input required placeholder="Número de tarjeta" className="rounded-xl border border-brand-200 px-3 py-2 sm:col-span-2" />
              <input required placeholder="MM/AA" className="rounded-xl border border-brand-200 px-3 py-2" />
              <input required placeholder="CVV" className="rounded-xl border border-brand-200 px-3 py-2" />
            </div>
          </fieldset>

          <button
            type="submit"
            className="w-full rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-200 hover:bg-brand-600"
          >
            Confirmar pedido — {formatPrice(total)}
          </button>
        </form>

        <div className="h-fit rounded-2xl border border-brand-100 bg-white p-6">
          <h2 className="font-display text-lg font-semibold text-ink">Tu pedido</h2>
          <ul className="mt-4 space-y-2 text-sm text-ink/70">
            {items.map((item, i) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              return (
                <li key={i} className="flex justify-between">
                  <span>
                    {product.name} × {item.qty}
                  </span>
                  <span>{formatPrice(product.price * item.qty)}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 space-y-2 border-t border-brand-100 pt-4 text-sm text-ink/70">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Envío</span>
              <span>{shipping === 0 ? "Gratis" : formatPrice(shipping)}</span>
            </div>
          </div>
          <div className="mt-4 flex justify-between border-t border-brand-100 pt-4 font-display text-lg font-bold text-ink">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <button
            type="button"
            onClick={() => navigate("/carrito")}
            className="mt-4 text-sm text-ink/50 hover:text-brand-600"
          >
            ← Volver al carrito
          </button>
        </div>
      </div>
    </div>
  );
}
