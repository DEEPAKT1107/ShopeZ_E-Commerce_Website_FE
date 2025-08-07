import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Cart.css';

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  const username = localStorage.getItem("username");

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/viewCart?username=${username}`);
      const items = response.data;
      setCartItems(items);
      calculateTotal(items);
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  const handleQuantityChange = async (index, newQty) => {
    if (newQty < 1) return;

    const updatedItem = { ...cartItems[index], quantity: newQty };
    const updatedCartItems = [...cartItems];
    updatedCartItems[index] = updatedItem;
    setCartItems(updatedCartItems);

    try {
      await axios.post('http://localhost:8080/updateCartItem', {
        username,
        prod: { id: updatedItem.productId },
        quantity: newQty,
      });
      calculateTotal(updatedCartItems);
    } catch (err) {
      console.error("Failed to update cart item:", err);
    }
  };

  const calculateTotal = (items) => {
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    setTotalAmount(total);
  };

  const handleRemove = async (productId) => {
    try {
      const username = localStorage.getItem("username");
      await axios.delete(`http://localhost:8080/removeCartItem`, {
        params: {
          username,
          productId,
        },
      });
      // Refresh cart after removal
      fetchCart();
    } catch (err) {
      console.error("Failed to remove item:", err);
    }
  };

  const handleCheckout = async () => {
    try {
      const keyRes = await axios.post("http://localhost:8080/get-key");
      const razorpayKey = keyRes.data;

      const orderRes = await axios.post("http://localhost:8080/create-order", null, {
        params: { amount: totalAmount },
      });
      const order = orderRes.data;

      const options = {
        key: razorpayKey,
        amount: order.amount,
        currency: "INR",
        name: "Savvy Sales",
        description: "Cart Payment",
        order_id: order.id,
        handler: function (response) {
          window.location.href = `http://localhost:3000/payment-success?orderId=${response.razorpay_order_id}`;
        },
        prefill: {
          name: username,
          email: `${username}@example.com`,
        },
        theme: {
          color: "#4caf50",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Checkout error:", err);
    }
  };


  return (
    <div className="cart-page-container">
      <div className="cart-header">
        <h2>{username}'s Cart</h2>
        <div className="cart-summary">
          <h4>Total: ₹{totalAmount}</h4>
          <button className="btn-checkout" onClick={handleCheckout}>Checkout</button>
        </div>
      </div>

      <div className="cart-container">
        <table className="product-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Price (₹)</th>
              <th>Quantity</th>
              <th>Subtotal (₹)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item, idx) => (
              <tr key={item.productId}>
                <td>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="product-img"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/100';
                    }}
                  />
                </td>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>
                  <input
                    type="number"
                    className="quantity-input"
                    value={item.quantity}
                    onChange={(e) => handleQuantityChange(idx, parseInt(e.target.value))}
                    min="1"
                  />
                </td>
                <td>{item.price * item.quantity}</td>
                <td>
                  <button className="btn btn-danger" onClick={() => handleRemove(item.productId)}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
            {cartItems.length === 0 && (
              <tr>
                <td colSpan="6">Your cart is empty.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
