import { Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { useState } from "react";
import { useApp } from "../state/AppContext";

const navItems = [
  { id: "home", label: "Home" },
  { id: "products", label: "Products" },
  { id: "wishlist", label: "Wishlist" },
  { id: "profile", label: "Profile" },
  { id: "admin", label: "Admin" }
];

export const Header = ({ currentPage, setPage, search, setSearch }) => {
  const { state, totals, dispatch } = useApp();
  const [open, setOpen] = useState(false);

  const goTo = (page) => {
    setPage(page);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <button className="rounded-2xl p-2 md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
        <button onClick={() => goTo("home")} className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-white shadow-glow">CW</span>
          <span className="hidden text-xl font-black tracking-tight sm:block">CommerceWave</span>
        </button>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => goTo(item.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${currentPage === item.id ? "bg-ink text-white" : "text-slate-600 hover:bg-slate-100"}`}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="ml-auto hidden max-w-sm flex-1 items-center rounded-full bg-slate-100 px-4 py-2 lg:flex">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && goTo("products")}
            placeholder="Search products..."
            className="w-full bg-transparent px-3 text-sm outline-none"
          />
        </div>
        <button onClick={() => goTo("wishlist")} className="relative rounded-2xl bg-slate-100 p-3">
          <Heart className="h-5 w-5" />
          {state.wishlist.length > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-coral px-1.5 text-xs font-bold text-white">{state.wishlist.length}</span>}
        </button>
        <button onClick={() => goTo("cart")} className="relative rounded-2xl bg-ink p-3 text-white">
          <ShoppingBag className="h-5 w-5" />
          {totals.itemCount > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-coral px-1.5 text-xs font-bold">{totals.itemCount}</span>}
        </button>
        {state.user ? (
          <button onClick={() => dispatch({ type: "LOGOUT" })} className="hidden rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold sm:block">
            Logout
          </button>
        ) : (
          <button onClick={() => goTo("auth")} className="hidden items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold sm:flex">
            <UserRound className="h-4 w-4" /> Login
          </button>
        )}
      </div>
      {open && (
        <div className="border-t border-slate-100 bg-white px-4 py-3 md:hidden">
          <div className="mb-3 flex items-center rounded-full bg-slate-100 px-4 py-2">
            <Search className="h-4 w-4 text-slate-400" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." className="w-full bg-transparent px-3 text-sm outline-none" />
          </div>
          {navItems.map((item) => (
            <button key={item.id} onClick={() => goTo(item.id)} className="block w-full rounded-xl px-3 py-3 text-left font-semibold hover:bg-slate-100">
              {item.label}
            </button>
          ))}
          <button onClick={() => goTo("auth")} className="block w-full rounded-xl px-3 py-3 text-left font-semibold hover:bg-slate-100">Login / Register</button>
        </div>
      )}
    </header>
  );
};
