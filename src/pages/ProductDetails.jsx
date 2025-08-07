import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CustomerNavbar from '../components/CustomerNavbar';
import axios from 'axios';
import './ProductDetails.css';

export default function ProductDetail({ cartCount, setCartCount }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [message, setMessage] = useState("");
  const username = localStorage.getItem("username");
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:8080/product/${id}`)
      .then(res => {
        setProduct(res.data);
        fetchSimilarProducts(res.data.name);
      })
      .catch(err => console.error("Failed to fetch product:", err));
  }, [id]);

  const fetchSimilarProducts = (name) => {
    const keyword = name.split(" ").find(w => w.length > 3)?.toLowerCase();
    axios.get("http://localhost:8080/getAllProducts")
      .then(res => {
        const filtered = res.data.filter(p =>
          p.id !== parseInt(id) && p.name.toLowerCase().includes(keyword)
        );
        setSimilarProducts(filtered);
      });
  };

  const handleAddToCart = () => {
  const payload = {
    username,
    prod: product,
    quantity: 1
  };

  axios.post("http://localhost:8080/addToCart", payload)
    .then(() => {
      setMessage('Added to cart!');
      setTimeout(() => setMessage(''), 2000);
      fetchCartCount(); // update
    })
    .catch(err => console.error("Add to cart failed:", err));
};

const fetchCartCount = async () => {
  try {
    const res = await axios.get(`http://localhost:8080/viewCart?username=${username}`);
    const uniqueItems = new Set(res.data.map(item => item.productId));
    setCartCount(uniqueItems.size);
  } catch (err) {
    console.error("Error fetching cart count:", err);
  }
};

  if (!product) return <div className="product-detail">Loading...</div>;

  return (
    
    <div className="product-detail-page">
      <CustomerNavbar cartCount={cartCount} />
      <div className="product-main">
        <div className="product-image-with-button">
            <img src={product.image} alt={product.name} onError={e => e.target.src = 'https://via.placeholder.com/200'} />
            <button className="add-to-cart-btn" onClick={handleAddToCart}>
              Add To Cart
            </button>
            {message && <p className="success-message">{message}</p>}
        </div>
        <div className="product-info">
          <h2>{product.name}</h2>
          <p className="product-desc">{product.description}</p>
          <h3 className="product-price">₹{product.price}</h3>

          <div className="offers">
            <h4>Available offers</h4>
            <ul>
              <li><strong>Bank Offer</strong> 5% cashback on Axis Bank Flipkart Debit Card up to ₹750</li>
              <li><strong>Bank Offer</strong> Flat ₹10 Instant Cashback on Paytm UPI Trxns. Min Order ₹500</li>
              <li><strong>Special Price</strong> Get extra 9% off (price inclusive of cashback)</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="similar-products-section">
        <h3>Similar Products</h3>
        <div className="similar-products-scroll">
          {similarProducts.map(prod => (
            <div className="similar-card" key={prod.id} onClick={() => navigate(`/product/${prod.id}`)} style={{ cursor: 'pointer' }}>
              <img src={prod.image} alt={prod.name} onError={e => e.target.src = 'https://via.placeholder.com/120'} />
              <p>{prod.name}</p>
              <p className="price">₹{prod.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
