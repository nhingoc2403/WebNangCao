const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  price: Number,
  categories_id: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category"
    }
  ],
  images: [String],
  show: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model("Product", productSchema);
