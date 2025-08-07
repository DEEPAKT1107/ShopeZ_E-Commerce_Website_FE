import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminNavbar from '../components/AdminNavbar';
import axios from 'axios';
import './Admin.css';

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const navigate = useNavigate();

  const username = localStorage.getItem("username") || "Admin";

  useEffect(() => {
    axios.get("http://localhost:8080/getAllProducts")
      .then(res => {
        setProducts(res.data);
        setFilteredProducts(res.data);
      })
      .catch(err => console.error("Error fetching products:", err));
  }, []);

  const handleSearch = (query) => {
    const lowerQuery = query.toLowerCase();
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(lowerQuery)
    );
    setFilteredProducts(filtered);
  };

  const handleDelete = (id) => {
    axios.get(`http://localhost:8080/deleteProduct?id=${id}`)
      .then(() => {
        const updated = products.filter(p => p.id !== id);
        setProducts(updated);
        setFilteredProducts(updated);
        setSelectedProduct(null);
      })
      .catch(err => console.error("Delete error:", err));
  };

  return (
    <div className="admin-page-container">
      <AdminNavbar username={username} onSearch={handleSearch} />

      <div className="admin-container">
        {filteredProducts.map(prod => (
          <div
            className="admin-product-card"
            key={prod.id}
            onClick={() => setSelectedProduct(prod)}
          >
            <img
              src={prod.image}
              alt={prod.name}
              onError={(e) => (e.target.src = "https://via.placeholder.com/150")}
              className="admin-product-img"
            />
            <h3 className="admin-product-title">{prod.name}</h3>
            <p className="admin-product-price">₹{prod.price}</p>
          </div>
        ))}
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className='modal-header'>
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="modal-image"
                onError={(e) => (e.target.src = "https://via.placeholder.com/150")}
              />
              <h2>{selectedProduct.name}</h2>
              <p className="modal-price">₹{selectedProduct.price}</p>
            </div>
            <p className="modal-desc">{selectedProduct.description}</p>
            <button
              className="modal-btn update"
              onClick={() => navigate(`/updateProduct?id=${selectedProduct.id}`)}
            >
              Update
            </button>
            <button
              className="modal-btn delete"
              onClick={() => handleDelete(selectedProduct.id)}
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
