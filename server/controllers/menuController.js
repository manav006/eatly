import MenuItem from "../models/MenuItem.js";

// GET all menu items (restaurant only)
export const getMenuItems = async (req, res) => {
  try {
    const items = await MenuItem.find({
      restaurant: req.user._id,
    }).sort({ createdAt: -1 });

    res.json(items);
  } catch (error) {
    console.error("GET MENU ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// CREATE menu item
export const createMenuItem = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;
    if (!name || !price || !category) {
      return res.status(400).json({
        message: "Name, price and category are required",
      });
    }

    const item = await MenuItem.create({
      restaurant: req.user._id,
      name,
      description,
      price,
      category,
    });

    res.status(201).json(item);
  } catch (error) {
    console.error("CREATE MENU ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE menu item
export const updateMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    if (item.restaurant.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    Object.assign(item, req.body);
    await item.save();

    res.json(item);
  } catch (error) {
    console.error("UPDATE MENU ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE menu item ✅ THIS WAS MISSING / MISNAMED
export const deleteMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    if (item.restaurant.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await item.deleteOne();
    res.json({ message: "Menu item deleted" });
  } catch (error) {
    console.error("DELETE MENU ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};
