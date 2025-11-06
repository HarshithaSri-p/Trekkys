const mongoose = require("mongoose");

const WishlistSchema = new mongoose.Schema({
  packageName: String,
  adminName: String,
  image: String,
  services: Array,
});

module.exports = mongoose.model("wishlist", WishlistSchema);
