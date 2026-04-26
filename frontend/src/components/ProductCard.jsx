import { Heart, ShoppingCart, Star } from "lucide-react";
import { useApp } from "../state/AppContext";

export const ProductCard = ({ product, onOpen }) => {
  const { state, dispatch } = useApp();
  const wished = state.wishlist.includes(product._id);

  return (
    <article className="group overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <button onClick={() => onOpen(product._id)} className="block w-full overflow-hidden bg-slate-100">
        <img src={product.images[0]} alt={product.name} className="h-60 w-full object-cover transition duration-500 group-hover:scale-105" />
      </button>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ocean">{product.category}</p>
            <button onClick={() => onOpen(product._id)} className="mt-1 text-left text-lg font-black text-ink hover:text-ocean">
              {product.name}
            </button>
            <p className="text-sm text-slate-500">{product.brand}</p>
          </div>
          <button
            onClick={() => dispatch({ type: "TOGGLE_WISHLIST", payload: product._id })}
            className={`rounded-full p-2 transition ${wished ? "bg-coral text-white" : "bg-slate-100 text-slate-500 hover:bg-rose-50 hover:text-coral"}`}
          >
            <Heart className="h-5 w-5" fill={wished ? "currentColor" : "none"} />
          </button>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <span className="font-bold text-ink">{product.rating}</span>
          <span>({product.numReviews} reviews)</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-black">${product.price}</span>
            {product.originalPrice && <span className="ml-2 text-sm text-slate-400 line-through">${product.originalPrice}</span>}
          </div>
          <button
            onClick={() => dispatch({ type: "ADD_TO_CART", payload: { product, qty: 1 } })}
            className="rounded-2xl bg-ink p-3 text-white transition hover:bg-ocean"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </article>
  );
};
