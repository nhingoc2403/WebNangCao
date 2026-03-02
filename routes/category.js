const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Category = require("../models/Category");

// ================== CREATE ==================
router.post("/", async (req, res) => {
  try {
    const category = new Category(req.body);
    await category.save();
    res.json({
      message: "Create category success",
      data: category
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================== UPDATE ==================
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // console.log("ID nhận được:", id);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid category id" });
    }

    const category = await Category.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.json({
      message: "Update category success",
      data: category
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* 3️⃣ XOÁ CATEGORY THEO ID
   CHỈ XOÁ KHI:
   - KHÔNG có category con
*/
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid category id" });
    }

    const hasChild = await Category.findOne({ parentId: id });
    if (hasChild) {
      return res.status(400).json({
        message: "Cannot delete category with child categories",
      });
    }

    const deleted = await Category.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.json({ message: "Delete category success" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* 4️⃣ LẤY DANH SÁCH CATEGORY (CÓ CATEGORY CON) */
router.get("/", async (req, res) => {
  try {
    const categories = await Category.find();

    const map = {};
    categories.forEach(cat => {
      map[cat._id] = { ...cat._doc, children: [] };
    });

    const result = [];
    categories.forEach(cat => {
      if (cat.parentId) {
        map[cat.parentId]?.children.push(map[cat._id]);
      } else {
        result.push(map[cat._id]);
      }
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
