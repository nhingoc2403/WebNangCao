const mongoose = require("mongoose");

mongoose
  .connect("mongodb://127.0.0.1:27017/laptrinhweblab04")
  .then(() => console.log("✅ MongoDB LOCAL connected"))
  .catch((err) => console.log("❌ MongoDB error:", err));

module.exports = mongoose;
