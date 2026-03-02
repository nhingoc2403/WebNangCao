const express = require("express");
const router = express.Router();
const Product = require("../models/Product");


// ==================
// API – BÀI 4
// ==================

// 1. Thêm product
router.post("/", async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.json({
      message: "Create product success",
      data: product
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Sửa product
router.put("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({
      message: "Update product success",
      data: product
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Xóa product
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Delete product success" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Lấy danh sách product (API)
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ==================
// VIEW – BÀI 5
// ==================

// 5. Danh sách sản phẩm (EJS)
router.get("/view/list", async (req, res) => {
  const products = await Product.find();
  res.render("product", { products });
});

// 6. Xem giỏ hàng
// ⚠️ PHẢI ĐẶT TRƯỚC /view/:id
router.get("/view/cart", (req, res) => {
  const cart = req.session.cart || [];
  res.render("cart", { cart });
});

// 7. Chi tiết sản phẩm
router.get("/view/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.render("product-detail", { product });
});

// 8. Thêm vào giỏ hàng
router.post("/add-to-cart/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!req.session.cart) {
    req.session.cart = [];
  }

  req.session.cart.push(product);
  res.redirect("/products/view/cart");
});

module.exports = router;
