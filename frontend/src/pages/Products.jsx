import { SlidersHorizontal } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ErrorState } from "../components/ErrorState";
import { Loading } from "../components/Loading";
import { ProductCard } from "../components/ProductCard";
import { api } from "../utils/api";

export const Products = ({ search, setSearch, openProduct }) => {
  const [data, setData] = useState({ items: [], categories: [], page: 1, pages: 1, total: 0 });
  const [filters, setFilters] = useState({ category: "All", minPrice: "", maxPrice: "", rating: "", sort: "newest", page: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const params = useMemo(() => {
    const next = new URLSearchParams({ limit: "8", page: String(filters.page), sort: filters.sort });
    if (filters.category !== "All") next.set("category", filters.category);
    if (filters.minPrice) next.set("minPrice", filters.minPrice);
    if (filters.maxPrice) next.set("maxPrice", filters.maxPrice);
    if (filters.rating) next.set("rating", filters.rating);
    if (search) next.set("search", search);
    return next;
  }, [filters, search]);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setData(await api.getProducts(params));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const updateFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value, page: 1 }));

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-bold uppercase tracking-[0.2em] text-ocean">Product catalog</p>
          <h1 className="mt-2 text-4xl font-black">Find your next favorite</h1>
          <p className="mt-2 text-slate-500">{data.total} products match your filters</p>
        </div>
        <button onClick={() => setSearch("")} className="rounded-full border border-slate-200 px-5 py-3 font-bold">Clear search</button>
      </div>
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="h-fit rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="mb-5 flex items-center gap-2 text-lg font-black">
            <SlidersHorizontal className="h-5 w-5" /> Filters
          </div>
          <div className="space-y-5">
            <label className="block">
              <span className="text-sm font-bold text-slate-600">Category</span>
              <select value={filters.category} onChange={(event) => updateFilter("category", event.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3">
                <option>All</option>
                {data.categories.map((category) => <option key={category}>{category}</option>)}
              </select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label>
                <span className="text-sm font-bold text-slate-600">Min price</span>
                <input value={filters.minPrice} onChange={(event) => updateFilter("minPrice", event.target.value)} type="number" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" />
              </label>
              <label>
                <span className="text-sm font-bold text-slate-600">Max price</span>
                <input value={filters.maxPrice} onChange={(event) => updateFilter("maxPrice", event.target.value)} type="number" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" />
              </label>
            </div>
            <label className="block">
              <span className="text-sm font-bold text-slate-600">Minimum rating</span>
              <select value={filters.rating} onChange={(event) => updateFilter("rating", event.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3">
                <option value="">Any</option>
                <option value="4">4+ stars</option>
                <option value="4.5">4.5+ stars</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-bold text-slate-600">Sort</span>
              <select value={filters.sort} onChange={(event) => updateFilter("sort", event.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3">
                <option value="newest">Newest</option>
                <option value="rating">Top rated</option>
                <option value="priceAsc">Price low to high</option>
                <option value="priceDesc">Price high to low</option>
              </select>
            </label>
          </div>
        </aside>
        <section>
          {loading && <Loading label="Loading products..." />}
          {error && <ErrorState message={error} onRetry={loadProducts} />}
          {!loading && !error && (
            <>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {data.items.map((product) => <ProductCard key={product._id} product={product} onOpen={openProduct} />)}
              </div>
              <div className="mt-8 flex items-center justify-center gap-3">
                <button disabled={filters.page <= 1} onClick={() => setFilters((current) => ({ ...current, page: current.page - 1 }))} className="rounded-full border border-slate-200 px-5 py-2 font-bold disabled:opacity-40">
                  Previous
                </button>
                <span className="font-bold">Page {data.page} of {data.pages}</span>
                <button disabled={filters.page >= data.pages} onClick={() => setFilters((current) => ({ ...current, page: current.page + 1 }))} className="rounded-full border border-slate-200 px-5 py-2 font-bold disabled:opacity-40">
                  Next
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
};
