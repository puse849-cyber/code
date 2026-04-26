import { useState } from "react";
import { useApp } from "../state/AppContext";
import { api } from "../utils/api";

export const Auth = ({ setPage }) => {
  const { dispatch } = useApp();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "admin@commercewave.test", password: "Password123!" });
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const payload = mode === "login" ? { email: form.email, password: form.password } : form;
      const result = mode === "login" ? await api.login(payload) : await api.register(payload);
      dispatch({ type: "LOGIN", payload: result });
      setPage("profile");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
      <section className="rounded-[2rem] bg-ink p-10 text-white">
        <p className="font-bold uppercase tracking-[0.2em] text-blue-200">Member access</p>
        <h1 className="mt-3 text-5xl font-black">Login, track orders, save favorites.</h1>
        <p className="mt-5 text-slate-300">Use the demo admin account to explore the dashboard or create a new customer account.</p>
        <div className="mt-8 rounded-2xl bg-white/10 p-5 text-sm">
          <p><strong>Admin:</strong> admin@commercewave.test / Password123!</p>
          <p className="mt-2"><strong>Customer:</strong> customer@commercewave.test / Password123!</p>
        </div>
      </section>
      <form onSubmit={submit} className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <div className="mb-6 flex rounded-full bg-slate-100 p-1">
          {["login", "register"].map((item) => (
            <button key={item} type="button" onClick={() => setMode(item)} className={`flex-1 rounded-full px-4 py-3 font-black capitalize ${mode === item ? "bg-white shadow-sm" : "text-slate-500"}`}>
              {item}
            </button>
          ))}
        </div>
        {mode === "register" && (
          <label className="mb-4 block">
            <span className="text-sm font-bold text-slate-600">Name</span>
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" />
          </label>
        )}
        <label className="mb-4 block">
          <span className="text-sm font-bold text-slate-600">Email</span>
          <input value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} type="email" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" />
        </label>
        <label className="mb-4 block">
          <span className="text-sm font-bold text-slate-600">Password</span>
          <input value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} type="password" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" />
        </label>
        {error && <p className="mb-4 rounded-xl bg-rose-50 p-3 font-semibold text-rose-700">{error}</p>}
        <button className="w-full rounded-full bg-ink px-6 py-4 font-black text-white">{mode === "login" ? "Login" : "Create account"}</button>
      </form>
    </main>
  );
};
