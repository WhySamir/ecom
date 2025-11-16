const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../utils/db');

// Checkout with discount and VAT
router.post('/', (req, res) => {
  try {
    const db = readDB();
    const { discount = 0, vat = 0 } = req.body;
    
    let subtotal = 0;
    db.cart.forEach(item => {
      subtotal += item.product.sp * item.quantity;
    });
    
    const discountAmount = (subtotal * discount) / 100;
    const afterDiscount = subtotal - discountAmount;
    const vatAmount = (afterDiscount * vat) / 100;
    const total = afterDiscount + vatAmount;
    
    const checkoutData = {
      subtotal: subtotal.toFixed(2),
      discount: discountAmount.toFixed(2),
      discountPercent: discount,
      vat: vatAmount.toFixed(2),
      vatPercent: vat,
      total: total.toFixed(2),
      items: db.cart
    };
    
    // Clear cart after checkout
    db.cart = [];
    writeDB(db);
    
    res.json(checkoutData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

