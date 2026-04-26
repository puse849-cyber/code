import { validationResult } from "express-validator";
import Product from "../models/Product.js";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const buildProductFilters = (query) => {
  const filters = {};

  if (query.category && query.category !== "All") {
    filters.category = query.category;
  }

  if (query.minPrice || query.maxPrice) {
    filters.price = {};
    if (query.minPrice) {
      filters.price.$gte = Number(query.minPrice);
    }
    if (query.maxPrice) {
      filters.price.$lte = Number(query.maxPrice);
    }
  }

  if (query.rating) {
    filters.rating = { $gte: Number(query.rating) };
  }

  if (query.search) {
    filters.$text = { $search: query.search };
  }

  return filters;
};

export const getProducts = asyncHandler(async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Math.min(Number(req.query.limit || 8), 48);
  const skip = (page - 1) * limit;
  const filters = buildProductFilters(req.query);
  const sortMap = {
    newest: { createdAt: -1 },
    priceAsc: { price: 1 },
    priceDesc: { price: -1 },
    rating: { rating: -1 }
  };
  const sort = sortMap[req.query.sort] || sortMap.newest;

  const [items, total, categories] = await Promise.all([
    Product.find(filters).sort(sort).skip(skip).limit(limit),
    Product.countDocuments(filters),
    Product.distinct("category")
  ]);

  res.json({
    items,
    categories,
    page,
    pages: Math.ceil(total / limit) || 1,
    total
  });
});

export const getFeaturedProducts = asyncHandler(async (_req, res) => {
  const products = await Product.find({ featured: true }).sort({ rating: -1 }).limit(8);
  res.json(products);
});

export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate("reviews.user", "name");
  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  return res.json(product);
});

export const createProduct = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ message: "Validation failed.", errors: errors.array() });
  }

  const product = await Product.create(req.body);
  return res.status(201).json(product);
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  return res.json(product);
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  return res.json({ message: "Product deleted." });
});

export const createReview = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  const alreadyReviewed = product.reviews.some((review) => review.user.toString() === req.user._id.toString());
  if (alreadyReviewed) {
    return res.status(409).json({ message: "You already reviewed this product." });
  }

  product.reviews.push({
    user: req.user._id,
    name: req.user.name,
    rating: Number(req.body.rating),
    comment: req.body.comment
  });
  product.numReviews = product.reviews.length;
  product.rating = product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length;
  await product.save();

  return res.status(201).json(product);
});

export const toggleWishlist = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  const user = await User.findById(req.user._id);
  const productId = product._id.toString();
  const wishlistIds = user.wishlist.map((item) => item.toString());

  if (wishlistIds.includes(productId)) {
    user.wishlist = user.wishlist.filter((item) => item.toString() !== productId);
  } else {
    user.wishlist.push(product._id);
  }

  await user.save();
  await user.populate("wishlist");
  return res.json({ wishlist: user.wishlist });
});

export const getRecommendations = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  const recommendations = await Product.find({
    _id: { $ne: product._id },
    $or: [{ category: product.category }, { tags: { $in: product.tags } }]
  })
    .sort({ rating: -1, numReviews: -1 })
    .limit(4);

  res.json(recommendations);
});
