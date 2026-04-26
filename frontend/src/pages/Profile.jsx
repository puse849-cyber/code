import { useEffect, useState } from "react";
import { useApp } from "../state/AppContext";
import { api } from "../utils/api";

export const Profile = ({ setPage }) => {
  const { state } = useApp();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.getMyOrders().then(setOrders);
  }, []);

  if (!state.user) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-12 text-center">
        <div className="rounded-[2rem] bg-white p-10 shadow-sm ring-1 ring-slate-200">
          <h1 className="text-3xl font-black">Login to view your profile</h1>
          <button onClick={() => setPage("auth")} className="mt-5 rounded-full bg-ink px-6 py-3 font-bold text-white">Login</button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
        <aside className="h-fit rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <div className="grid h-20 w-20 place-items-center rounded-3xl bg-ink text-2xl font-black text-white">{state.user.name?.slice(0, 2).toUpperCase()}</div>
          <h1 className="mt-5 text-3xl font-black">{state.user.name}</h1>
          <p className="text-slate-500">{state.user.email}</p>
          <p className="mt-4 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-ocean">{state.user.role}</p>
          <button onClick={() => setPage("wishlist")} className="mt-6 w-full rounded-full border border-slate-200 px-5 py-3 font-bold">View wishlist</button>
        </aside>
        <section className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-2xl font-black">Order history</h2>
          <div className="mt-5 space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="rounded-2xl bg-slate-50 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-black">{order._id}</p>
                    <p className="text-sm text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">{order.status}</span>
                  <strong>${order.totalPrice.toFixed(2)}</strong>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
