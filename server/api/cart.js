const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../utils/db');

// Get cart
router.get('/', (req, res) => {
  try {
    const db = readDB();
    res.json(db.cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add to cart
router.post('/', (req, res) => {
  try {
    const db = readDB();
    const { productId, quantity = 1 } = req.body;
    
    const product = db.products.find(p => p.id === productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    const existingCartItem = db.cart.find(item => item.productId === productId);
    
    if (existingCartItem) {
      existingCartItem.quantity += quantity;
    } else {
      db.cart.push({
        productId,
        quantity,
        product: product
      });
    }
    
    writeDB(db);
    res.json(db.cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update cart item quantity
router.put('/:productId', (req, res) => {
  try {
    const db = readDB();
    const { productId } = req.params;
    const { quantity } = req.body;
    
    const cartItem = db.cart.find(item => item.productId === productId);
    if (!cartItem) {
      return res.status(404).json({ error: 'Cart item not found' });
    }
    
    if (quantity <= 0) {
      db.cart = db.cart.filter(item => item.productId !== productId);
    } else {
      cartItem.quantity = quantity;
    }
    
    writeDB(db);
    res.json(db.cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Remove from cart
router.delete('/:productId', (req, res) => {
  try {
    const db = readDB();
    const { productId } = req.params;
    
    db.cart = db.cart.filter(item => item.productId !== productId);
    writeDB(db);
    res.json(db.cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

