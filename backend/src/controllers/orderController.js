import Stripe from "stripe";
import Coupon from "../models/Coupon.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { env } from "../config/env.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const stripe = env.stripeSecretKey ? new Stripe(env.stripeSecretKey) : null;

const calculateOrderTotals = async (items, couponCode) => {
  const productIds = items.map((item) => item.product);
  const products = await Product.find({ _id: { $in: productIds } });
  const productMap = new Map(products.map((product) => [product._id.toString(), product]));

  const orderItems = items.map((item) => {
    const product = productMap.get(item.product);
    if (!product) {
      throw new Error("A product in your cart is no longer available.");
    }
    if (product.countInStock < item.qty) {
      throw new Error(`${product.name} does not have enough stock.`);
    }

    return {
      product: product._id,
      name: product.name,
      qty: item.qty,
      image: product.images[0],
      price: product.price
    };
  });

  const itemsPrice = Number(orderItems.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2));
  const coupon = couponCode
    ? await Coupon.findOne({ code: couponCode.toUpperCase(), active: true, $or: [{ expiresAt: null }, { expiresAt: { $gt: new Date() } }] })
    : null;
  const discountPrice = coupon ? Number((itemsPrice * (coupon.discountPercent / 100)).toFixed(2)) : 0;
  const taxedAmount = itemsPrice - discountPrice;
  const taxPrice = Number((taxedAmount * 0.08).toFixed(2));
  const shippingPrice = taxedAmount > 150 ? 0 : 12;
  const totalPrice = Number((taxedAmount + taxPrice + shippingPrice).toFixed(2));

  return { orderItems, itemsPrice, discountPrice, taxPrice, shippingPrice, totalPrice };
};

export const createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress, paymentMethod = "Dummy", couponCode } = req.body;
  if (!items?.length) {
    return res.status(400).json({ message: "Cart is empty." });
  }

  const totals = await calculateOrderTotals(items, couponCode);
  const order = await Order.create({
    user: req.user._id,
    orderItems: totals.orderItems,
    shippingAddress,
    paymentMethod,
    ...totals
  });

  return res.status(201).json(order);
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate("user", "name email");
  if (!order) {
    return res.status(404).json({ message: "Order not found." });
  }

  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    return res.status(403).json({ message: "You cannot access this order." });
  }

  return res.json(order);
});

export const payOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    return res.status(404).json({ message: "Order not found." });
  }

  if (order.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    return res.status(403).json({ message: "You cannot pay this order." });
  }

  if (order.paymentMethod === "Stripe" && stripe) {
    const intent = await stripe.paymentIntents.create({
      amount: Math.round(order.totalPrice * 100),
      currency: "usd",
      metadata: { orderId: order._id.toString() }
    });
    return res.json({ clientSecret: intent.client_secret });
  }

  if (!env.demoPaymentEnabled) {
    return res.status(400).json({ message: "Demo payment is disabled." });
  }

  order.isPaid = true;
  order.paidAt = new Date();
  order.status = "Paid";
  order.paymentResult = {
    id: `demo_${Date.now()}`,
    status: "COMPLETED",
    emailAddress: req.user.email
  };
  await order.save();

  return res.json(order);
});

export const getAllOrders = asyncHandler(async (_req, res) => {
  const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
  res.json(orders);
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    return res.status(404).json({ message: "Order not found." });
  }

  order.status = req.body.status || order.status;
  if (order.status === "Delivered") {
    order.deliveredAt = new Date();
  }
  await order.save();
  return res.json(order);
});

export const dashboardSummary = asyncHandler(async (_req, res) => {
  const [orders, usersCount, productsCount] = await Promise.all([
    Order.find(),
    import("../models/User.js").then(({ default: User }) => User.countDocuments()),
    Product.countDocuments()
  ]);

  const sales = orders.reduce((sum, order) => sum + (order.isPaid ? order.totalPrice : 0), 0);
  const openOrders = orders.filter((order) => !["Delivered", "Cancelled"].includes(order.status)).length;
  const monthlySales = orders.reduce((acc, order) => {
    const key = order.createdAt.toISOString().slice(0, 7);
    acc[key] = (acc[key] || 0) + order.totalPrice;
    return acc;
  }, {});

  res.json({
    sales,
    usersCount,
    productsCount,
    ordersCount: orders.length,
    openOrders,
    monthlySales
  });
});
