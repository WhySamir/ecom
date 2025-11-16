const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../utils/db');

// Get wishlist
router.get('/', (req, res) => {
  try {
    const db = readDB();
    res.json(db.wishlist);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add to wishlist
router.post('/', (req, res) => {
  try {
    const db = readDB();
    const { productId } = req.body;
    
    const product = db.products.find(p => p.id === productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    const exists = db.wishlist.find(item => item.productId === productId);
    if (exists) {
      return res.json(db.wishlist);
    }
    
    db.wishlist.push({
      productId,
      product: product
    });
    
    writeDB(db);
    res.json(db.wishlist);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Remove from wishlist
router.delete('/:productId', (req, res) => {
  try {
    const db = readDB();
    const { productId } = req.params;
    
    db.wishlist = db.wishlist.filter(item => item.productId !== productId);
    writeDB(db);
    res.json(db.wishlist);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

