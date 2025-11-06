const mongoose = require("mongoose");

const ServiceSchema = new mongoose.Schema({
  name: String,
  price: Number
});

const PackageSchema = new mongoose.Schema({
  packageName: String,
  image: String, // image filename stored here
  adminName: String,
  services: [ServiceSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Package", PackageSchema);
