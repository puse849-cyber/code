import { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const AppContext = createContext(null);

const initialState = {
  user: JSON.parse(localStorage.getItem("commercewave_user") || "null"),
  token: localStorage.getItem("commercewave_token"),
  cart: JSON.parse(localStorage.getItem("commercewave_cart") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("commercewave_wishlist") || "[]"),
  toast: null
};

const reducer = (state, action) => {
  switch (action.type) {
    case "LOGIN":
      return { ...state, user: action.payload.user, token: action.payload.token, wishlist: action.payload.user.wishlist || [] };
    case "LOGOUT":
      return { ...state, user: null, token: null, wishlist: [] };
    case "ADD_TO_CART": {
      const existing = state.cart.find((item) => item.product._id === action.payload.product._id);
      const cart = existing
        ? state.cart.map((item) => (
          item.product._id === action.payload.product._id ? { ...item, qty: item.qty + action.payload.qty } : item
        ))
        : [...state.cart, action.payload];
      return { ...state, cart, toast: `${action.payload.product.name} added to cart` };
    }
    case "UPDATE_QTY":
      return {
        ...state,
        cart: state.cart.map((item) => (
          item.product._id === action.payload.id ? { ...item, qty: action.payload.qty } : item
        )).filter((item) => item.qty > 0)
      };
    case "REMOVE_CART":
      return { ...state, cart: state.cart.filter((item) => item.product._id !== action.payload) };
    case "CLEAR_CART":
      return { ...state, cart: [] };
    case "TOGGLE_WISHLIST": {
      const exists = state.wishlist.includes(action.payload);
      return {
        ...state,
        wishlist: exists ? state.wishlist.filter((id) => id !== action.payload) : [...state.wishlist, action.payload]
      };
    }
    case "TOAST":
      return { ...state, toast: action.payload };
    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem("commercewave_cart", JSON.stringify(state.cart));
  }, [state.cart]);

  useEffect(() => {
    localStorage.setItem("commercewave_wishlist", JSON.stringify(state.wishlist));
  }, [state.wishlist]);

  useEffect(() => {
    if (state.user && state.token) {
      localStorage.setItem("commercewave_user", JSON.stringify(state.user));
      localStorage.setItem("commercewave_token", state.token);
    } else {
      localStorage.removeItem("commercewave_user");
      localStorage.removeItem("commercewave_token");
    }
  }, [state.user, state.token]);

  const totals = useMemo(() => {
    const itemCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = state.cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
    return { itemCount, subtotal };
  }, [state.cart]);

  const value = useMemo(() => ({ state, dispatch, totals }), [state, totals]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }

  return context;
};
