import { mockOrders, mockProducts } from "../data/mockData";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const delay = (value) => new Promise((resolve) => {
  window.setTimeout(() => resolve(value), 250);
});

const getStoredOrders = () => JSON.parse(localStorage.getItem("commercewave_orders") || "null") || mockOrders;
const setStoredOrders = (orders) => localStorage.setItem("commercewave_orders", JSON.stringify(orders));

const localApi = {
  async getProducts(params = {}) {
    const category = params.get?.("category");
    const search = params.get?.("search")?.toLowerCase();
    const minPrice = Number(params.get?.("minPrice") || 0);
    const maxPrice = Number(params.get?.("maxPrice") || Infinity);
    const rating = Number(params.get?.("rating") || 0);
    const page = Number(params.get?.("page") || 1);
    const limit = Number(params.get?.("limit") || 8);
    const sort = params.get?.("sort") || "newest";

    let products = mockProducts.filter((product) => {
      const matchesCategory = !category || category === "All" || product.category === category;
      const matchesSearch = !search || `${product.name} ${product.brand} ${product.category} ${product.tags.join(" ")}`.toLowerCase().includes(search);
      const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
      const matchesRating = product.rating >= rating;
      return matchesCategory && matchesSearch && matchesPrice && matchesRating;
    });

    products = [...products].sort((a, b) => {
      if (sort === "priceAsc") return a.price - b.price;
      if (sort === "priceDesc") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return Number(b.featured) - Number(a.featured);
    });

    const total = products.length;
    const pages = Math.max(Math.ceil(total / limit), 1);
    const items = products.slice((page - 1) * limit, page * limit);
    return delay({ items, total, pages, page, categories: [...new Set(mockProducts.map((product) => product.category))] });
  },
  async getFeaturedProducts() {
    return delay(mockProducts.filter((product) => product.featured));
  },
  async getProduct(id) {
    return delay(mockProducts.find((product) => product._id === id));
  },
  async getRecommendations(id) {
    const product = mockProducts.find((item) => item._id === id);
    return delay(mockProducts.filter((item) => item._id !== id && item.category === product?.category).slice(0, 4));
  },
  async login({ email }) {
    const user = {
      id: "local-user",
      name: email.includes("admin") ? "Admin User" : "Taylor Customer",
      email,
      role: email.includes("admin") ? "admin" : "customer",
      wishlist: []
    };
    return delay({ user, token: "local-demo-token" });
  },
  async register({ name, email }) {
    return delay({ user: { id: "local-user", name, email, role: "customer", wishlist: [] }, token: "local-demo-token" });
  },
  async createOrder(payload) {
    const orderItems = payload.items.map((item) => {
      const product = mockProducts.find((candidate) => candidate._id === item.product);
      return {
        product: product._id,
        name: product.name,
        qty: item.qty,
        image: product.images[0],
        price: product.price
      };
    });
    const itemsPrice = orderItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discountPrice = payload.couponCode?.toUpperCase() === "WELCOME10" ? itemsPrice * 0.1 : 0;
    const taxPrice = (itemsPrice - discountPrice) * 0.08;
    const shippingPrice = itemsPrice > 150 ? 0 : 12;
    const order = {
      _id: `order-${Date.now()}`,
      createdAt: new Date().toISOString(),
      orderItems,
      shippingAddress: payload.shippingAddress,
      paymentMethod: payload.paymentMethod,
      itemsPrice,
      discountPrice,
      taxPrice,
      shippingPrice,
      totalPrice: itemsPrice - discountPrice + taxPrice + shippingPrice,
      status: "Processing",
      isPaid: false
    };
    setStoredOrders([order, ...getStoredOrders()]);
    return delay(order);
  },
  async payOrder(id) {
    const orders = getStoredOrders().map((order) => (
      order._id === id ? { ...order, isPaid: true, status: "Paid", paidAt: new Date().toISOString() } : order
    ));
    setStoredOrders(orders);
    return delay(orders.find((order) => order._id === id));
  },
  async getMyOrders() {
    return delay(getStoredOrders());
  },
  async getDashboard() {
    const orders = getStoredOrders();
    return delay({
      sales: orders.reduce((sum, order) => sum + order.totalPrice, 0),
      usersCount: 1248,
      productsCount: mockProducts.length,
      ordersCount: orders.length,
      openOrders: orders.filter((order) => order.status !== "Delivered").length,
      monthlySales: { "2026-04": 18240, "2026-03": 15400, "2026-02": 12950 }
    });
  },
  async getAdminOrders() {
    return delay(getStoredOrders());
  },
  async getUsers() {
    return delay([
      { _id: "admin", name: "Admin User", email: "admin@commercewave.test", role: "admin" },
      { _id: "customer", name: "Taylor Customer", email: "customer@commercewave.test", role: "customer" }
    ]);
  }
};

export const apiRequest = async (path, options = {}) => {
  const token = localStorage.getItem("commercewave_token");
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    },
    ...options
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || "Request failed");
  }

  return data;
};

const withFallback = async (request, fallback) => {
  try {
    return await request();
  } catch (error) {
    if (import.meta.env.DEV || error instanceof TypeError) {
      return fallback();
    }
    throw error;
  }
};

export const api = {
  getProducts: (params) => withFallback(() => apiRequest(`/products?${params.toString()}`), () => localApi.getProducts(params)),
  getFeaturedProducts: () => withFallback(() => apiRequest("/products/featured"), localApi.getFeaturedProducts),
  getProduct: (id) => withFallback(() => apiRequest(`/products/${id}`), () => localApi.getProduct(id)),
  getRecommendations: (id) => withFallback(() => apiRequest(`/products/${id}/recommendations`), () => localApi.getRecommendations(id)),
  login: (payload) => withFallback(() => apiRequest("/auth/login", { method: "POST", body: JSON.stringify(payload) }), () => localApi.login(payload)),
  register: (payload) => withFallback(() => apiRequest("/auth/register", { method: "POST", body: JSON.stringify(payload) }), () => localApi.register(payload)),
  createOrder: (payload) => withFallback(() => apiRequest("/orders", { method: "POST", body: JSON.stringify(payload) }), () => localApi.createOrder(payload)),
  payOrder: (id) => withFallback(() => apiRequest(`/orders/${id}/pay`, { method: "POST" }), () => localApi.payOrder(id)),
  getMyOrders: () => withFallback(() => apiRequest("/orders/mine"), localApi.getMyOrders),
  getDashboard: () => withFallback(() => apiRequest("/orders/dashboard"), localApi.getDashboard),
  getAdminOrders: () => withFallback(() => apiRequest("/orders/admin"), localApi.getAdminOrders),
  getUsers: () => withFallback(() => apiRequest("/admin/users"), localApi.getUsers)
};
