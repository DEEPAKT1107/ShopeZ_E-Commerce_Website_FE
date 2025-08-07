import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import Lottie from 'lottie-react';
import successAnimation from '../assets/success.json'; // Adjust path as needed
import './PaymentSuccess.css';

export default function PaymentSuccess() {
  const query = new URLSearchParams(useLocation().search);
  const orderId = query.get("orderId");

  return (
    <div className="success-page-container">
      <div className="success-content">
        <Lottie 
          animationData={successAnimation} 
          loop={true} 
          className="success-animation"
        />
        <h2 className="success-title">Payment Successful</h2>
        <p className="success-message">Your payment was processed successfully! ✅</p>
        <p className="success-order-id"><strong>Order ID:</strong> {orderId}</p>
        <p className="success-thanks">Thank you for shopping with <span className="brand-name">ShopeZ</span>!</p>
        <Link to="/customer_page" className="success-btn">Continue Shopping</Link>
      </div>
    </div>
  );
}
