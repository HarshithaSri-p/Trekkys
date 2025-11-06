// models/cart.js
const mongoose = require("mongoose");

const CartSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: true,
  },
  packageName: {
    type: String,
    required: true,
  },
  services: [
    {
      name: String,
      price: Number,
    },
  ],
  totalPrice: {
    type: Number,
    required: true,
  },
});

const CartModel = mongoose.model("cart", CartSchema);
module.exports = CartModel;
