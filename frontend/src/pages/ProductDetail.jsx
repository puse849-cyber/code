import { Heart, ShieldCheck, Star, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import { Loading } from "../components/Loading";
import { ProductCard } from "../components/ProductCard";
import { useApp } from "../state/AppContext";
import { api } from "../utils/api";

export const ProductDetail = ({ productId, openProduct, setPage }) => {
  const { state, dispatch } = useApp();
  const [product, setProduct] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [qty, setQty] = useState(1);
  const [image, setImage] = useState("");

  useEffect(() => {
    if (!productId) return;
    api.getProduct(productId).then((item) => {
      setProduct(item);
      setImage(item?.images?.[0] || "");
    });
    api.getRecommendations(productId).then(setRecommendations);
  }, [productId]);

  if (!product) {
    return <main className="mx-auto max-w-7xl px-4 py-10"><Loading label="Loading product..." /></main>;
  }

  const wished = state.wishlist.includes(product._id);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <button onClick={() => setPage("products")} className="mb-6 rounded-full border border-slate-200 px-5 py-2 font-bold">Back to products</button>
      <section className="grid gap-10 lg:grid-cols-2">
        <div>
          <img src={image} alt={product.name} className="h-[540px] w-full rounded-[2rem] object-cover shadow-sm" />
          <div className="mt-4 flex gap-3">
            {product.images.map((item) => (
              <button key={item} onClick={() => setImage(item)} className={`overflow-hidden rounded-2xl ring-2 ${image === item ? "ring-ocean" : "ring-transparent"}`}>
                <img src={item} alt="" className="h-20 w-20 object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <p className="font-bold uppercase tracking-[0.2em] text-ocean">{product.category}</p>
          <h1 className="mt-2 text-4xl font-black">{product.name}</h1>
          <p className="mt-1 text-slate-500">{product.brand}</p>
          <div className="mt-4 flex items-center gap-2">
            <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
            <span className="font-black">{product.rating}</span>
            <span className="text-slate-500">({product.numReviews} reviews)</span>
          </div>
          <p className="mt-6 text-5xl font-black">${product.price}</p>
          <p className="mt-6 text-lg leading-8 text-slate-600">{product.description}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {product.specs?.map((spec) => (
              <div key={spec.label} className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">{spec.label}</p>
                <p className="mt-1 font-black">{spec.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <select value={qty} onChange={(event) => setQty(Number(event.target.value))} className="rounded-2xl border border-slate-200 px-4 py-3 font-bold">
              {Array.from({ length: Math.min(product.countInStock, 10) }, (_, index) => index + 1).map((value) => <option key={value}>{value}</option>)}
            </select>
            <button onClick={() => dispatch({ type: "ADD_TO_CART", payload: { product, qty } })} className="rounded-full bg-ink px-8 py-4 font-black text-white transition hover:bg-ocean">
              Add to cart
            </button>
            <button onClick={() => dispatch({ type: "TOGGLE_WISHLIST", payload: product._id })} className={`rounded-full px-5 py-4 font-black ${wished ? "bg-coral text-white" : "bg-slate-100"}`}>
              <Heart className="inline h-5 w-5" fill={wished ? "currentColor" : "none"} /> Wishlist
            </button>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 p-4 font-bold text-emerald-800"><Truck /> Free shipping over $150</div>
            <div className="flex items-center gap-3 rounded-2xl bg-blue-50 p-4 font-bold text-blue-800"><ShieldCheck /> Secure checkout</div>
          </div>
        </div>
      </section>
      <section className="mt-12 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-2xl font-black">Customer reviews</h2>
          <div className="mt-5 space-y-4">
            {(product.reviews?.length ? product.reviews : [{ _id: "empty", name: "CommerceWave", rating: 5, comment: "Reviews for this product will appear here." }]).map((review) => (
              <div key={review._id} className="rounded-2xl bg-slate-50 p-5">
                <div className="flex items-center justify-between">
                  <strong>{review.name}</strong>
                  <span className="text-sm font-bold text-amber-600">{review.rating} stars</span>
                </div>
                <p className="mt-2 text-slate-600">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[2rem] bg-ink p-8 text-white">
          <h3 className="text-2xl font-black">Why it fits you</h3>
          <p className="mt-3 text-slate-300">Our recommendation engine weighs category, tags, rating, and review volume to surface similar products.</p>
        </div>
      </section>
      {recommendations.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-6 text-3xl font-black">Recommended for you</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recommendations.map((item) => <ProductCard key={item._id} product={item} onOpen={openProduct} />)}
          </div>
        </section>
      )}
    </main>
  );
};
