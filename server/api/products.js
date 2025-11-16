const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../utils/db');

// Get all products
router.get('/', (req, res) => {
  try {
    const db = readDB();
    res.json(db.products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add a new product
router.post('/', (req, res) => {
  try {
    const db = readDB();
    const { name, description, category, sp, cp, stockqty } = req.body;
    
    const newProduct = {
      id: Date.now().toString(),
      name: name || '',
      description: description || '',
      category: category || '',
      sp: parseFloat(sp) || 0,
      cp: parseFloat(cp) || 0,
      stockqty: parseInt(stockqty) || 0
    };
    
    db.products.push(newProduct);
    writeDB(db);
    res.json(newProduct);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete a product
router.delete('/:id', (req, res) => {
  try {
    const db = readDB();
    const { id } = req.params;
    const productId = String(id);
    
    const initialLength = db.products.length;
    db.products = db.products.filter(product => String(product.id) !== productId);
    
    // Also remove from cart and wishlist if exists
    db.cart = db.cart.filter(item => String(item.productId) !== productId);
    db.wishlist = db.wishlist.filter(item => String(item.productId) !== productId);
    
    if (db.products.length === initialLength) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    writeDB(db);
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

