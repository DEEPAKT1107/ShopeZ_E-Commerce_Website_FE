import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CustomerNavbar from '../components/CustomerNavbar';
import axios from 'axios';
import './Customer.css';

export default function Customer({ cartCount, setCartCount }) {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const navigate = useNavigate();

  const username = localStorage.getItem("username");

  useEffect(() => {
    axios.get("http://localhost:8080/getAllProducts")
      .then(res => {
        setProducts(res.data);
        setFilteredProducts(res.data);
      })
      .catch(err => console.error("Error fetching products:", err));

    fetchCartCount();
  }, []);

  const fetchCartCount = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/viewCart?username=${username}`);
      const uniqueItems = new Set(res.data.map(item => item.productId));
      setCartCount(uniqueItems.size);
    } catch (err) {
      console.error("Error fetching cart count:", err);
    }
  };

  const handleSearch = (query) => {
    const lowerQuery = query.toLowerCase();
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(lowerQuery)
    );
    setFilteredProducts(filtered);
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className="customer-page-container">
      <CustomerNavbar cartCount={cartCount} onSearch={handleSearch} />

      <div className="customer-container">
        {filteredProducts.map(prod => (
          <div
            className="product-card"
            key={prod.id}
            onClick={() => handleProductClick(prod.id)}
          >
            <img
              src={prod.image}
              alt={prod.name}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/120';
              }}
              className="product-card-img"
            />
            <h3 className="product-card-title">{prod.name}</h3>
            <p className="product-card-price">₹{prod.price}</p>
          </div>
        ))}
        {filteredProducts.length === 0 && (
          <p style={{ gridColumn: '1 / -1', textAlign: 'center' }}>No products found.</p>
        )}
      </div>
    </div>
  );
}
