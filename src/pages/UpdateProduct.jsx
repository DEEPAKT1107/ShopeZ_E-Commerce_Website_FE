import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import './UpdateProduct.css'; // Reusing your Signup CSS

export default function UpdateProduct() {
  const [product, setProduct] = useState({
    id: '',
    name: '',
    description: '',
    price: '',
    image: ''
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const query = new URLSearchParams(location.search);
  const productId = query.get('id');

  // Fetch existing product details
  useEffect(() => {
    if (productId) {
      axios.get(`http://localhost:8080/searchProduct?id=${productId}`)
        .then(res => {
          setProduct(res.data);
        })
        .catch(err => {
          console.error('Failed to fetch product:', err);
          setMessage('Error loading product data.');
        });
    }
  }, [productId]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.post('http://localhost:8080/updateProduct', product);
      setMessage('Product updated successfully!');
      navigate('/admin_page'); // Redirect to product list or admin
    } catch (err) {
      console.error('Error updating product:', err);
      setMessage('Failed to update product.');
    }
  };

  return (
    <div className="updateproduct-page-container">
      <div className="updateproduct-card text-center">
        <h2 className="mb-4">Update Product</h2>
        <form onSubmit={handleUpdate}>
          <div className="mb-3 text-start">
            <label htmlFor="name" className="form-label">Product Name</label>
            <input type="text"
              className="form-control"
              id="name"
              name="name"
              value={product.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3 text-start">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea
              className="form-control"
              id="description"
              name="description"
              value={product.description}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3 text-start">
            <label htmlFor="price" className="form-label">Price (₹)</label>
            <input type="number"
              className="form-control"
              id="price"
              name="price"
              value={product.price}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3 text-start">
            <label htmlFor="image" className="form-label">Image URL</label>
            <input type="text"
              className="form-control"
              id="image"
              name="image"
              value={product.image}
              onChange={handleChange}
              required
            />
          </div>
          <div className="d-grid mb-3">
            <button type="submit" className="btn btn-updateproduct btn-lg">Update Product</button>
          </div>
          {message && <p className="text-danger">{message}</p>}
        </form>
      </div>
    </div>
  );
}

