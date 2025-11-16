import React from 'react';

const Wishlist = ({ wishlist, onRemove, onAddToCart }) => {
  if (wishlist.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <h3>Your wishlist is empty</h3>
          <p>Add some products to your wishlist!</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <h2>Wishlist ({wishlist.length} items)</h2>
      </div>
      <div className="product-grid">
        {wishlist.map(item => (
          <div key={item.productId} className="product-card">
            <h3>{item.product.name}</h3>
            <p>{item.product.description || 'No description available'}</p>
            <p><strong>Category:</strong> {item.product.category}</p>
            <p><strong>Stock:</strong> {item.product.stockqty}</p>
            <div className="price">${item.product.sp.toFixed(2)}</div>
            <div className="actions">
              <button
                className="btn"
                onClick={() => onAddToCart(item.productId)}
              >
                Add to Cart
              </button>
              <button
                className="btn btn-danger"
                onClick={() => onRemove(item.productId)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;

