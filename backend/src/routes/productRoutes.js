import express from "express";
import { body } from "express-validator";
import {
  createProduct,
  createReview,
  deleteProduct,
  getFeaturedProducts,
  getProductById,
  getProducts,
  getRecommendations,
  toggleWishlist,
  updateProduct
} from "../controllers/productController.js";
import { adminOnly, protect } from "../middleware/auth.js";

const router = express.Router();

const productValidation = [
  body("name").trim().notEmpty().withMessage("Name is required."),
  body("slug").trim().notEmpty().withMessage("Slug is required."),
  body("brand").trim().notEmpty().withMessage("Brand is required."),
  body("category").trim().notEmpty().withMessage("Category is required."),
  body("description").trim().notEmpty().withMessage("Description is required."),
  body("price").isNumeric().withMessage("Price must be numeric."),
  body("countInStock").isNumeric().withMessage("Stock count must be numeric."),
  body("images").isArray({ min: 1 }).withMessage("At least one image is required.")
];

router.get("/", getProducts);
router.get("/featured", getFeaturedProducts);
router.get("/:id", getProductById);
router.get("/:id/recommendations", getRecommendations);
router.post("/", protect, adminOnly, productValidation, createProduct);
router.put("/:id", protect, adminOnly, updateProduct);
router.delete("/:id", protect, adminOnly, deleteProduct);
router.post("/:id/reviews", protect, createReview);
router.post("/:id/wishlist", protect, toggleWishlist);

export default router;
