import React from 'react';

const Cart = ({ cart, onUpdateQuantity, onRemove }) => {
  const calculateTotal = () => {
    return cart.reduce((total, item) => {
      return total + (item.product.sp * item.quantity);
    }, 0);
  };

  if (cart.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <p>Add some products to your cart!</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <h2>Shopping Cart ({cart.length} items)</h2>
      </div>
      <div className="card">
        {cart.map(item => (
          <div key={item.productId} className="cart-item">
            <div className="cart-item-info">
              <h4>{item.product.name}</h4>
              <p>{item.product.category}</p>
              <p>${item.product.sp.toFixed(2)} each</p>
            </div>
            <div className="cart-item-price">
              ${(item.product.sp * item.quantity).toFixed(2)}
            </div>
            <div className="quantity-controls">
              <button
                onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}
              >
                +
              </button>
            </div>
            <button
              className="btn btn-danger"
              onClick={() => onRemove(item.productId)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="card">
        <div className="total-section">
          <h3>Cart Summary</h3>
          <div className="total-row">
            <span>Subtotal:</span>
            <span>${calculateTotal().toFixed(2)}</span>
          </div>
          <div className="total-row final">
            <span>Total:</span>
            <span>${calculateTotal().toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

