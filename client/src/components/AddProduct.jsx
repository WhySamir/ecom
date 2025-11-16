import React, { useState } from 'react';

const AddProduct = ({ onAddProduct }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    sp: '',
    cp: '',
    stockqty: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.category || !formData.sp || !formData.cp) {
      alert('Please fill in all required fields');
      return;
    }

    onAddProduct(formData);
    setFormData({
      name: '',
      description: '',
      category: '',
      sp: '',
      cp: '',
      stockqty: ''
    });
    e.target.reset();
    alert('Product added successfully!');
  };

  return (
    <div className="card">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Product Name *:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter product name"
          />
        </div>
        <div className="form-group">
          <label>Description:</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter product description"
          />
        </div>
        <div className="form-group">
          <label>Category *:</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            placeholder="e.g., Electronics, Clothing, Books"
          />
        </div>
        <div className="form-group">
          <label>Selling Price (SP) *:</label>
          <input
            type="number"
            name="sp"
            value={formData.sp}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
            placeholder="0.00"
          />
        </div>
        <div className="form-group">
          <label>Cost Price (CP) *:</label>
          <input
            type="number"
            name="cp"
            value={formData.cp}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
            placeholder="0.00"
          />
        </div>
        <div className="form-group">
          <label>Stock Quantity:</label>
          <input
            type="number"
            name="stockqty"
            value={formData.stockqty}
            onChange={handleChange}
            min="0"
            placeholder="0"
          />
        </div>
        <button type="submit" className="btn">
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;

