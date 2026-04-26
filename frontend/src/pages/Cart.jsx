import { Trash2 } from "lucide-react";
import { useApp } from "../state/AppContext";

export const Cart = ({ setPage }) => {
  const { state, totals, dispatch } = useApp();
  const tax = totals.subtotal * 0.08;
  const shipping = totals.subtotal > 150 || totals.subtotal === 0 ? 0 : 12;
  const total = totals.subtotal + tax + shipping;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black">Shopping cart</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <section className="space-y-4">
          {state.cart.length === 0 && (
            <div className="rounded-[2rem] bg-white p-10 text-center shadow-sm ring-1 ring-slate-200">
              <p className="text-xl font-black">Your cart is empty.</p>
              <button onClick={() => setPage("products")} className="mt-5 rounded-full bg-ink px-6 py-3 font-bold text-white">Start shopping</button>
            </div>
          )}
          {state.cart.map((item) => (
            <article key={item.product._id} className="grid gap-4 rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:grid-cols-[120px_1fr_auto]">
              <img src={item.product.images[0]} alt={item.product.name} className="h-28 w-28 rounded-2xl object-cover" />
              <div>
                <h3 className="text-xl font-black">{item.product.name}</h3>
                <p className="text-slate-500">${item.product.price} each</p>
                <select value={item.qty} onChange={(event) => dispatch({ type: "UPDATE_QTY", payload: { id: item.product._id, qty: Number(event.target.value) } })} className="mt-4 rounded-xl border border-slate-200 px-3 py-2">
                  {Array.from({ length: 10 }, (_, index) => index + 1).map((value) => <option key={value}>{value}</option>)}
                </select>
              </div>
              <button onClick={() => dispatch({ type: "REMOVE_CART", payload: item.product._id })} className="h-fit rounded-2xl bg-rose-50 p-3 text-rose-600">
                <Trash2 />
              </button>
            </article>
          ))}
        </section>
        <aside className="h-fit rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-2xl font-black">Order summary</h2>
          <div className="mt-5 space-y-3 text-slate-600">
            <div className="flex justify-between"><span>Subtotal</span><strong>${totals.subtotal.toFixed(2)}</strong></div>
            <div className="flex justify-between"><span>Tax</span><strong>${tax.toFixed(2)}</strong></div>
            <div className="flex justify-between"><span>Shipping</span><strong>{shipping ? `$${shipping.toFixed(2)}` : "Free"}</strong></div>
            <div className="flex justify-between border-t border-slate-200 pt-4 text-xl text-ink"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
          </div>
          <button disabled={!state.cart.length} onClick={() => setPage("checkout")} className="mt-6 w-full rounded-full bg-ink px-6 py-4 font-black text-white disabled:opacity-40">
            Checkout
          </button>
        </aside>
      </div>
    </main>
  );
};
