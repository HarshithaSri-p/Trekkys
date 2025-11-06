const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

// model imports
const UserDataModel = require("./models/userdata");
const AdminDataModel = require("./models/admindata");
const PackageModel = require("./models/package");
const OrderModel = require("./models/orders");
const CartModel = require("./models/cart");
const WishlistModel = require("./models/wishlist");

const app = express();
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/travel-v2");

// ---------- MULTER CONFIG ----------
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// ---------- AUTH ROUTES ----------
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  UserDataModel.findOne({ email }).then((user) => {
    if (!user) return res.json("No record exists");
    if (user.password === password) res.json("Success");
    else res.json("the password is wrong");
  });
});

app.post("/admin", (req, res) => {
  const { email, password } = req.body;
  AdminDataModel.findOne({ email }).then((user) => {
    if (!user) return res.json("No record exists");
    if (user.password === password) res.json("Success");
    else res.json("the password is wrong");
  });
});

app.post("/register", (req, res) => {
  UserDataModel.create(req.body)
    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});

app.post("/admin-register", (req, res) => {
  AdminDataModel.create(req.body)
    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});

// ---------- PACKAGE ROUTES ----------
app.post("/add-package", upload.single("image"), async (req, res) => {
  try {
    const { packageName, adminName, services } = req.body;
    const parsedServices = JSON.parse(services);

    const newPackage = new PackageModel({
      packageName,
      adminName,
      image: req.file.filename,
      services: parsedServices,
    });

    await newPackage.save();
    res.json({ success: true, message: "Package added successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.get("/packages", async (req, res) => {
  try {
    const packages = await PackageModel.find();
    res.json(packages);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Update package (edit services)
app.put("/update-package/:id", async (req, res) => {
  try {
    const { services } = req.body;
    await PackageModel.findByIdAndUpdate(req.params.id, { services });
    res.json({ success: true, message: "Package updated successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Delete package
app.delete("/delete-package/:id", async (req, res) => {
  try {
    await PackageModel.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Package deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ---------- ORDER ROUTES ----------
app.post("/add-order", async (req, res) => {
  try {
    const { order_id, customerName, packageName, salesPrice } = req.body;
    const newOrder = new OrderModel({
      order_id,
      customerName,
      packageName,
      salesPrice,
    });
    await newOrder.save();
    res.json({ success: true, message: "Order added successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.get("/orders", async (req, res) => {
  try {
    const orders = await OrderModel.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ---------- CART ROUTES (MongoDB version only) ----------

// Add to cart
app.post("/add-cart", async (req, res) => {
  try {
    const { userName, packageName, services } = req.body;
    const totalPrice = services.reduce((sum, s) => sum + Number(s.price || 0), 0);

    const newCartItem = new CartModel({
      userName,
      packageName,
      services,
      totalPrice,
    });

    await newCartItem.save();
    res.json({ success: true, message: "Added to cart successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get cart items
app.get("/cart", async (req, res) => {
  try {
    const cartItems = await CartModel.find();
    res.json(cartItems);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Remove single item
app.delete("/cart/:id", async (req, res) => {
  try {
    await CartModel.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Item removed from cart" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Empty the entire cart
app.delete("/cart", async (req, res) => {
  try {
    await CartModel.deleteMany();
    res.json({ success: true, message: "Cart emptied" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Confirm order (move all cart items to orders)
app.post("/confirm-order", async (req, res) => {
  try {
    const cartItems = await CartModel.find();
    if (cartItems.length === 0) {
      return res.status(400).json({ success: false, message: "Cart is empty" });
    }

    for (const item of cartItems) {
      const order = new OrderModel({
        order_id: "ORD" + Date.now(),
        customerName: item.userName,
        packageName: item.packageName,
        salesPrice: item.totalPrice,
      });
      await order.save();
    }

    await CartModel.deleteMany();
    res.json({ success: true, message: "Order confirmed successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ---------- WISHLIST ROUTES (optional, not affecting cart) ----------
// Add to wishlist
app.post("/add-wishlist", async (req, res) => {
  try {
    const wishlistItem = new WishlistModel(req.body);
    await wishlistItem.save();
    res.json({ success: true, message: "Added to wishlist" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get wishlist
app.get("/wishlist", async (req, res) => {
  try {
    const items = await WishlistModel.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Remove from wishlist
app.delete("/remove-wishlist/:id", async (req, res) => {
  try {
    await WishlistModel.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Removed from wishlist" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});


// ---------- START SERVER ----------
app.listen(3001, () => {
  console.log("Server kiddo");
});
