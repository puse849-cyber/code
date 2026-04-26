import { ArrowRight, BadgePercent, Sparkles, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { api } from "../utils/api";

const categories = ["Electronics", "Home", "Kitchen", "Travel", "Fitness", "Fashion"];

export const Home = ({ setPage, openProduct }) => {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    api.getFeaturedProducts().then(setFeatured);
  }, []);

  return (
    <main>
      <section className="relative overflow-hidden bg-ink">
        <div className="absolute inset-0 opacity-30">
          <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1800&q=80" alt="" className="h-full w-full object-cover" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
          <div className="max-w-3xl text-white">
            <p className="mb-5 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-bold backdrop-blur">
              Spring launch: WELCOME10 saves 10%
            </p>
            <h1 className="text-5xl font-black tracking-tight sm:text-7xl">
              Shop the future of everyday living.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-200">
              Curated products, secure checkout, wishlist, reviews, smart recommendations, and a full admin command center.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button onClick={() => setPage("products")} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-black text-ink transition hover:scale-105">
                Shop collection <ArrowRight className="h-5 w-5" />
              </button>
              <button onClick={() => setPage("admin")} className="rounded-full border border-white/30 px-6 py-3 font-black text-white backdrop-blur transition hover:bg-white/10">
                View admin demo
              </button>
            </div>
          </div>
          <div className="glass rounded-[2rem] p-5 shadow-glow">
            <img src="https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1000&q=80" alt="Shopping experience" className="h-80 w-full rounded-[1.5rem] object-cover" />
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              {[
                ["24k+", "Orders"],
                ["4.8", "Rating"],
                ["180+", "Brands"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-white p-4">
                  <div className="text-2xl font-black text-ink">{value}</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-400">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            [Truck, "Fast fulfillment", "Real-time order status and shipping-ready workflows."],
            [BadgePercent, "Coupons included", "WELCOME10 demonstrates discount logic at checkout."],
            [Sparkles, "AI-style picks", "Recommendations match products by category and tags."]
          ].map(([FeatureIcon, title, description]) => (
            <div key={title} className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <FeatureIcon className="h-8 w-8 text-ocean" />
              <h3 className="mt-4 text-xl font-black">{title}</h3>
              <p className="mt-2 text-slate-500">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-bold uppercase tracking-[0.2em] text-ocean">Featured categories</p>
            <h2 className="mt-2 text-4xl font-black">Browse by lifestyle</h2>
          </div>
          <button onClick={() => setPage("products")} className="rounded-full bg-ink px-5 py-3 font-bold text-white">View all</button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setPage("products")}
              className="rounded-[1.5rem] bg-white p-6 text-left font-black shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:bg-ink hover:text-white"
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="font-bold uppercase tracking-[0.2em] text-ocean">Trending now</p>
          <h2 className="mt-2 text-4xl font-black">Featured products</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.slice(0, 4).map((product) => (
            <ProductCard key={product._id} product={product} onOpen={openProduct} />
          ))}
        </div>
      </section>
    </main>
  );
};
