import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AddProduct.css'; // Reuse Signup.css styling

export default function AddProduct() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [message, setMessage] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const product = { name, description, price, image };
      const res = await axios.post('http://localhost:8080/addProduct', product);

      if (res.data === 'Success') {
        setMessage('Product added successfully!');
        navigate('/admin_page'); // Redirect to admin page or product list
      } else {
        setMessage('Failed to add product.');
      }
    } catch (err) {
      console.error(err);
      setMessage('Error while adding product.');
    }
  };

  return (
    <div className="addproduct-page-container">
      <div className="addproduct-card text-center">
        <h2 className="mb-4">Add New Product</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3 text-start">
            <label htmlFor="name" className="form-label">Product Name</label>
            <input type="text"
              className="form-control"
              id="name"
              placeholder="Enter product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="mb-3 text-start">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea
              className="form-control"
              id="description"
              placeholder="Enter product description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <div className="mb-3 text-start">
            <label htmlFor="price" className="form-label">Price (₹)</label>
            <input type="number"
              className="form-control"
              id="price"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>
          <div className="mb-3 text-start">
            <label htmlFor="image" className="form-label">Image URL</label>
            <input type="text"
              className="form-control"
              id="image"
              placeholder="Enter image URL"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              required
            />
          </div>
          <div className="d-grid mb-3">
            <button type="submit" className="btn btn-addproduct btn-lg">Add Product</button>
          </div>
          {message && <p className="text-danger">{message}</p>}
        </form>
      </div>
    </div>
  );
}
