import React from 'react';

const ProductList = ({ products, onAddToCart, onAddToWishlist, onDeleteProduct, wishlist }) => {
  const isInWishlist = (productId) => {
    return wishlist.some(item => item.productId === productId);
  };

  if (products.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <h3>No products available</h3>
          <p>Add some products to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <h2>Product List ({products.length} items)</h2>
      </div>
      <div className="product-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p>{product.description || 'No description available'}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Stock:</strong> {product.stockqty}</p>
            <div className="price">${product.sp.toFixed(2)}</div>
            <div className="actions">
              <button
                className="btn"
                onClick={() => onAddToCart(product.id)}
              >
                Add to Cart
              </button>
              <button
                className={`btn ${isInWishlist(product.id) ? 'btn-secondary' : ''}`}
                onClick={() => onAddToWishlist(product.id)}
                disabled={isInWishlist(product.id)}
              >
                {isInWishlist(product.id) ? 'In Wishlist' : 'Wishlist'}
              </button>
              <button
                className="btn btn-danger"
                onClick={() => onDeleteProduct(product.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;

