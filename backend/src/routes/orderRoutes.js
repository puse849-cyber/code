import express from "express";
import {
  createOrder,
  dashboardSummary,
  getAllOrders,
  getMyOrders,
  getOrderById,
  payOrder,
  updateOrderStatus
} from "../controllers/orderController.js";
import { adminOnly, protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, createOrder);
router.get("/mine", protect, getMyOrders);
router.get("/admin", protect, adminOnly, getAllOrders);
router.get("/dashboard", protect, adminOnly, dashboardSummary);
router.get("/:id", protect, getOrderById);
router.post("/:id/pay", protect, payOrder);
router.put("/:id/status", protect, adminOnly, updateOrderStatus);

export default router;
