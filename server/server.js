const express = require("express");
const cors = require("cors");
const productsRoutes = require("./api/products");
const cartRoutes = require("./api/cart");
const wishlistRoutes = require("./api/wishlist");
const checkoutRoutes = require("./api/checkout");

const app = express();
const PORT = 8000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/products", productsRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/checkout", checkoutRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
