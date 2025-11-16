import React, { useState } from 'react';

const Checkout = ({ cart, onCheckout }) => {
  const [discount, setDiscount] = useState(0);
  const [vat, setVat] = useState(0);
  const [checkoutResult, setCheckoutResult] = useState(null);

  const calculateSubtotal = () => {
    return cart.reduce((total, item) => {
      return total + (item.product.sp * item.quantity);
    }, 0);
  };

  const calculateCheckout = () => {
    const subtotal = calculateSubtotal();
    const discountAmount = (subtotal * discount) / 100;
    const afterDiscount = subtotal - discountAmount;
    const vatAmount = (afterDiscount * vat) / 100;
    const total = afterDiscount + vatAmount;

    return {
      subtotal: subtotal.toFixed(2),
      discount: discountAmount.toFixed(2),
      discountPercent: discount,
      vat: vatAmount.toFixed(2),
      vatPercent: vat,
      total: total.toFixed(2)
    };
  };

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    const result = await onCheckout(discount, vat);
    if (result) {
      setCheckoutResult(result);
      setDiscount(0);
      setVat(0);
    }
  };

  const calculation = calculateCheckout();

  if (checkoutResult) {
    return (
      <div className="card">
        <h2>Checkout Successful!</h2>
        <div className="total-section">
          <h3>Order Summary</h3>
          <div className="total-row">
            <span>Subtotal:</span>
            <span>${checkoutResult.subtotal}</span>
          </div>
          {checkoutResult.discountPercent > 0 && (
            <div className="total-row">
              <span>Discount ({checkoutResult.discountPercent}%):</span>
              <span>-${checkoutResult.discount}</span>
            </div>
          )}
          {checkoutResult.vatPercent > 0 && (
            <div className="total-row">
              <span>VAT ({checkoutResult.vatPercent}%):</span>
              <span>${checkoutResult.vat}</span>
            </div>
          )}
          <div className="total-row final">
            <span>Total:</span>
            <span>${checkoutResult.total}</span>
          </div>
        </div>
        <button
          className="btn"
          onClick={() => {
            setCheckoutResult(null);
          }}
        >
          New Checkout
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <p>Add some products to your cart before checkout!</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <h2>Checkout</h2>
        <div className="checkout-form">
          <div className="form-group">
            <label>Discount (%):</label>
            <input
              type="number"
              value={discount}
              onChange={(e) => setDiscount(Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)))}
              min="0"
              max="100"
              step="0.1"
            />
          </div>
          <div className="form-group">
            <label>VAT (%):</label>
            <input
              type="number"
              value={vat}
              onChange={(e) => setVat(Math.max(0, parseFloat(e.target.value) || 0))}
              min="0"
              step="0.1"
            />
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Order Items</h3>
        {cart.map(item => (
          <div key={item.productId} className="cart-item">
            <div className="cart-item-info">
              <h4>{item.product.name}</h4>
              <p>Quantity: {item.quantity}</p>
            </div>
            <div className="cart-item-price">
              ${(item.product.sp * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="total-section">
          <h3>Payment Summary</h3>
          <div className="total-row">
            <span>Subtotal:</span>
            <span>${calculation.subtotal}</span>
          </div>
          {discount > 0 && (
            <div className="total-row">
              <span>Discount ({discount}%):</span>
              <span>-${calculation.discount}</span>
            </div>
          )}
          {vat > 0 && (
            <div className="total-row">
              <span>VAT ({vat}%):</span>
              <span>${calculation.vat}</span>
            </div>
          )}
          <div className="total-row final">
            <span>Total:</span>
            <span>${calculation.total}</span>
          </div>
        </div>
        <button className="btn" onClick={handleCheckout}>
          Complete Checkout
        </button>
      </div>
    </div>
  );
};

export default Checkout;

