import express from "express";
import MenuItem from "../models/MenuItem.js";
import {
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from "../controllers/menuController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// ✅ public menu (customers)
router.get("/public", async (req, res) => {
  try {
    const items = await MenuItem.find({
      isAvailable: true,
    }).sort({ category: 1 });

    res.json(items);
  } catch (error) {
    console.error("PUBLIC MENU ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// 🔒 restaurant only
router.use(protect, authorizeRoles("restaurant"));

router.get("/", getMenuItems);
router.post("/", createMenuItem);
router.put("/:id", updateMenuItem);
router.delete("/:id", deleteMenuItem);

export default router;
