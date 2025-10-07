const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: String,
  price: Number,
  originalPrice: Number,
  image: String,
  images: [String],
  videos: [String],
  category: String,
  subcategory: String,
  description: String,
  rating: Number,
  reviews: Array,
  reviewCount: Number,
  inStock: Boolean,
  stockCount: Number,
  brand: String
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
