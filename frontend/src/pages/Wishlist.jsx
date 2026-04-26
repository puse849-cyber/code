import { ProductCard } from "../components/ProductCard";
import { mockProducts } from "../data/mockData";
import { useApp } from "../state/AppContext";

export const Wishlist = ({ openProduct, setPage }) => {
  const { state } = useApp();
  const products = mockProducts.filter((product) => state.wishlist.includes(product._id));

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black">Wishlist</h1>
      {products.length === 0 ? (
        <div className="mt-8 rounded-[2rem] bg-white p-10 text-center shadow-sm ring-1 ring-slate-200">
          <p className="text-xl font-black">No saved products yet.</p>
          <button onClick={() => setPage("products")} className="mt-5 rounded-full bg-ink px-6 py-3 font-bold text-white">Discover products</button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => <ProductCard key={product._id} product={product} onOpen={openProduct} />)}
        </div>
      )}
    </main>
  );
};
