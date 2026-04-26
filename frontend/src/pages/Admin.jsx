import { Box, DollarSign, PackageCheck, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { useApp } from "../state/AppContext";
import { api } from "../utils/api";

export const Admin = ({ setPage }) => {
  const { state } = useApp();
  const [dashboard, setDashboard] = useState(null);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    Promise.all([api.getDashboard(), api.getAdminOrders(), api.getUsers()]).then(([summary, orderItems, userItems]) => {
      setDashboard(summary);
      setOrders(orderItems);
      setUsers(userItems);
    });
  }, []);

  if (!state.user) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-12 text-center">
        <div className="rounded-[2rem] bg-white p-10 shadow-sm ring-1 ring-slate-200">
          <h1 className="text-3xl font-black">Login as admin to manage the store</h1>
          <button onClick={() => setPage("auth")} className="mt-5 rounded-full bg-ink px-6 py-3 font-bold text-white">Login as admin</button>
        </div>
      </main>
    );
  }

  const cards = dashboard ? [
    [DollarSign, "Sales", `$${dashboard.sales.toFixed(0)}`],
    [Users, "Users", dashboard.usersCount],
    [Box, "Products", dashboard.productsCount],
    [PackageCheck, "Open orders", dashboard.openOrders]
  ] : [];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="font-bold uppercase tracking-[0.2em] text-ocean">Admin panel</p>
        <h1 className="mt-2 text-4xl font-black">Store command center</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {cards.map(([MetricIcon, label, value]) => (
          <div key={label} className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <MetricIcon className="h-7 w-7 text-ocean" />
            <p className="mt-4 text-sm font-bold uppercase tracking-widest text-slate-400">{label}</p>
            <p className="mt-1 text-3xl font-black">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-black">Manage orders</h2>
            <button className="rounded-full bg-slate-100 px-4 py-2 text-sm font-bold">Export</button>
          </div>
          <div className="space-y-3">
            {orders.map((order) => (
              <div key={order._id} className="rounded-2xl bg-slate-50 p-4">
                <div className="flex justify-between gap-3">
                  <strong>{order._id}</strong>
                  <span className="font-bold text-ocean">{order.status}</span>
                </div>
                <p className="text-sm text-slate-500">${order.totalPrice.toFixed(2)} · {order.orderItems.length} items</p>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-black">Manage users</h2>
            <button className="rounded-full bg-slate-100 px-4 py-2 text-sm font-bold">Invite</button>
          </div>
          <div className="space-y-3">
            {users.map((user) => (
              <div key={user._id} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                <div>
                  <strong>{user.name}</strong>
                  <p className="text-sm text-slate-500">{user.email}</p>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase">{user.role}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
      <section className="mt-8 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-2xl font-black">Product management</h2>
        <p className="mt-2 text-slate-500">Backend routes support add, edit, and delete products. This demo panel is ready to connect editable forms to those endpoints.</p>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {["Add product", "Edit inventory", "Delete discontinued SKUs"].map((item) => (
            <button key={item} className="rounded-2xl border border-slate-200 px-5 py-4 text-left font-black transition hover:bg-ink hover:text-white">{item}</button>
          ))}
        </div>
      </section>
    </main>
  );
};
