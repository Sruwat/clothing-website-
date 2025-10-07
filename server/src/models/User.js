const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: String,
  email: { type: String, unique: true },
  passwordHash: String,
  avatar: String,
  addresses: Array,
  wishlist: [String],
  orders: Array
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
