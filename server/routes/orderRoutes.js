import {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import express from "express";

const router = express.Router();

router.post("/", protect, createOrder);
router.get("/my", protect, getMyOrders);

router.get(
  "/",
  protect,
  authorizeRoles("restaurant"),
  getAllOrders
);

router.put(
  "/:id/status",
  protect,
  authorizeRoles("restaurant"),
  updateOrderStatus
);

export default router;
