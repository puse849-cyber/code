import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Admin } from "./pages/Admin";
import { Auth } from "./pages/Auth";
import { Cart } from "./pages/Cart";
import { Checkout } from "./pages/Checkout";
import { Home } from "./pages/Home";
import { ProductDetail } from "./pages/ProductDetail";
import { Products } from "./pages/Products";
import { Profile } from "./pages/Profile";
import { Wishlist } from "./pages/Wishlist";
import { useApp } from "./state/AppContext";

const Footer = ({ setPage }) => (
  <footer className="mt-16 border-t border-slate-200 bg-white">
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
      <div className="md:col-span-2">
        <div className="flex items-center gap-3 text-xl font-black">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-white">CW</span>
          CommerceWave
        </div>
        <p className="mt-4 max-w-md text-slate-500">Production-ready ecommerce starter with React, Tailwind, Express, MongoDB, JWT auth, checkout, admin, and extensible APIs.</p>
      </div>
      <div>
        <h4 className="font-black">Shop</h4>
        <button onClick={() => setPage("products")} className="mt-3 block text-slate-500">Products</button>
        <button onClick={() => setPage("wishlist")} className="mt-2 block text-slate-500">Wishlist</button>
      </div>
      <div>
        <h4 className="font-black">Account</h4>
        <button onClick={() => setPage("profile")} className="mt-3 block text-slate-500">Profile</button>
        <button onClick={() => setPage("admin")} className="mt-2 block text-slate-500">Admin</button>
      </div>
    </div>
  </footer>
);

export default function App() {
  const { state, dispatch } = useApp();
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");
  const [selectedProductId, setSelectedProductId] = useState(null);

  const openProduct = (id) => {
    setSelectedProductId(id);
    setPage("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (!state.toast) return undefined;
    const timer = window.setTimeout(() => dispatch({ type: "TOAST", payload: null }), 2600);
    return () => window.clearTimeout(timer);
  }, [dispatch, state.toast]);

  const pages = {
    home: <Home setPage={setPage} openProduct={openProduct} />,
    products: <Products search={search} setSearch={setSearch} openProduct={openProduct} />,
    product: <ProductDetail productId={selectedProductId} openProduct={openProduct} setPage={setPage} />,
    cart: <Cart setPage={setPage} />,
    checkout: <Checkout setPage={setPage} />,
    auth: <Auth setPage={setPage} />,
    profile: <Profile setPage={setPage} />,
    wishlist: <Wishlist openProduct={openProduct} setPage={setPage} />,
    admin: <Admin setPage={setPage} />
  };

  return (
    <div className="min-h-screen bg-mist">
      <Header currentPage={page} setPage={setPage} search={search} setSearch={setSearch} />
      {pages[page] || pages.home}
      <Footer setPage={setPage} />
      {state.toast && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-6 py-3 font-bold text-white shadow-2xl">
          {state.toast}
        </div>
      )}
    </div>
  );
}
