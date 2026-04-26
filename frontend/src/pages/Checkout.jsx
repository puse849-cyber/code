import { useState } from "react";
import { useApp } from "../state/AppContext";
import { api } from "../utils/api";

export const Checkout = ({ setPage }) => {
  const { state, dispatch } = useApp();
  const [form, setForm] = useState({ fullName: "", street: "", city: "", state: "", postalCode: "", country: "United States", paymentMethod: "Dummy", couponCode: "WELCOME10" });
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    const order = await api.createOrder({
      items: state.cart.map((item) => ({ product: item.product._id, qty: item.qty })),
      shippingAddress: form,
      paymentMethod: form.paymentMethod,
      couponCode: form.couponCode
    });
    await api.payOrder(order._id);
    dispatch({ type: "CLEAR_CART" });
    dispatch({ type: "TOAST", payload: "Order placed successfully" });
    setLoading(false);
    setPage("profile");
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black">Secure checkout</h1>
      <form onSubmit={submit} className="mt-8 grid gap-6 rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200 md:grid-cols-2">
        {[
          ["fullName", "Full name"],
          ["street", "Street address"],
          ["city", "City"],
          ["state", "State"],
          ["postalCode", "Postal code"],
          ["country", "Country"]
        ].map(([key, label]) => (
          <label key={key} className="block">
            <span className="text-sm font-bold text-slate-600">{label}</span>
            <input required value={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" />
          </label>
        ))}
        <label className="block">
          <span className="text-sm font-bold text-slate-600">Payment method</span>
          <select value={form.paymentMethod} onChange={(event) => setForm({ ...form, paymentMethod: event.target.value })} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3">
            <option value="Dummy">Dummy payment</option>
            <option value="Stripe">Stripe intent</option>
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-bold text-slate-600">Coupon</span>
          <input value={form.couponCode} onChange={(event) => setForm({ ...form, couponCode: event.target.value })} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" />
        </label>
        <button disabled={loading || !state.cart.length} className="md:col-span-2 rounded-full bg-ink px-6 py-4 font-black text-white disabled:opacity-40">
          {loading ? "Processing..." : "Place order"}
        </button>
      </form>
    </main>
  );
};
