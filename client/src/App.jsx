import React, { useState, useEffect } from "react";
import AddProduct from "./components/AddProduct";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";
import Checkout from "./components/Checkout";
import "./App.css";

const API_URL = "http://localhost:8000";

function App() {
  const [activeTab, setActiveTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    fetchProducts();
    fetchCart();
    fetchWishlist();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/api/products`);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const fetchCart = async () => {
    try {
      const response = await fetch(`${API_URL}/api/cart`);
      const data = await response.json();
      setCart(data);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  const fetchWishlist = async () => {
    try {
      const response = await fetch(`${API_URL}/api/wishlist`);
      const data = await response.json();
      setWishlist(data);
    } catch (error) {
      console.error("Error fetching wishlist:", error);
    }
  };

  const handleAddProduct = async (productData) => {
    try {
      await fetch(`${API_URL}/api/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });
      fetchProducts();
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Error adding product");
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await fetch(`${API_URL}/api/products/${productId}`, {
          method: "DELETE",
        });
        fetchProducts();
        fetchCart();
        fetchWishlist();
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("Error deleting product");
      }
    }
  };

  const handleAddToCart = async (productId, quantity = 1) => {
    try {
      await fetch(`${API_URL}/api/cart`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      });
      fetchCart();
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Error adding to cart");
    }
  };

  const handleUpdateCartQuantity = async (productId, quantity) => {
    try {
      await fetch(`${API_URL}/api/cart/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      });
      fetchCart();
    } catch (error) {
      console.error("Error updating cart:", error);
    }
  };

  const handleRemoveFromCart = async (productId) => {
    try {
      await fetch(`${API_URL}/api/cart/${productId}`, {
        method: "DELETE",
      });
      fetchCart();
    } catch (error) {
      console.error("Error removing from cart:", error);
    }
  };

  const handleAddToWishlist = async (productId) => {
    try {
      await fetch(`${API_URL}/api/wishlist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });
      fetchWishlist();
    } catch (error) {
      console.error("Error adding to wishlist:", error);
    }
  };

  const handleRemoveFromWishlist = async (productId) => {
    try {
      await fetch(`${API_URL}/api/wishlist/${productId}`, {
        method: "DELETE",
      });
      fetchWishlist();
    } catch (error) {
      console.error("Error removing from wishlist:", error);
    }
  };

  const handleCheckout = async (discount, vat) => {
    try {
      const response = await fetch(`${API_URL}/api/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ discount, vat }),
      });
      const data = await response.json();
      fetchCart();
      return data;
    } catch (error) {
      console.error("Error during checkout:", error);
      alert("Error during checkout");
      return null;
    }
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>E-commerce Lab</h1>
        <div className="nav">
          <button
            className={activeTab === "add-product" ? "active" : ""}
            onClick={() => setActiveTab("add-product")}
          >
            Add Product
          </button>
          <button
            className={activeTab === "products" ? "active" : ""}
            onClick={() => setActiveTab("products")}
          >
            Products
          </button>
          <button
            className={activeTab === "cart" ? "active" : ""}
            onClick={() => setActiveTab("cart")}
          >
            Cart ({getCartItemCount()})
          </button>
          <button
            className={activeTab === "wishlist" ? "active" : ""}
            onClick={() => setActiveTab("wishlist")}
          >
            Wishlist ({wishlist.length})
          </button>
          <button
            className={activeTab === "checkout" ? "active" : ""}
            onClick={() => setActiveTab("checkout")}
          >
            Checkout
          </button>
        </div>
      </div>

      {activeTab === "add-product" && (
        <AddProduct onAddProduct={handleAddProduct} />
      )}
      {activeTab === "products" && (
        <ProductList
          products={products}
          onAddToCart={handleAddToCart}
          onAddToWishlist={handleAddToWishlist}
          onDeleteProduct={handleDeleteProduct}
          wishlist={wishlist}
        />
      )}
      {activeTab === "cart" && (
        <Cart
          cart={cart}
          onUpdateQuantity={handleUpdateCartQuantity}
          onRemove={handleRemoveFromCart}
        />
      )}
      {activeTab === "wishlist" && (
        <Wishlist
          wishlist={wishlist}
          onRemove={handleRemoveFromWishlist}
          onAddToCart={handleAddToCart}
        />
      )}
      {activeTab === "checkout" && (
        <Checkout cart={cart} onCheckout={handleCheckout} />
      )}
    </div>
  );
}

export default App;
