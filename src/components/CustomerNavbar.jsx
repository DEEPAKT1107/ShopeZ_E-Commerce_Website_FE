import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './CustomerNavbar.css';

export default function CustomerNavbar({ cartCount = 0, onSearch }) {
  const username = localStorage.getItem('username') || 'User';
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/sign_in_page');
  };

  const handleSearchChange = (e) => {
    const query = e.target.value.trim();
    if (onSearch) {
      onSearch(query);
    }
  };

  return (
    <nav className="customer-navbar">
      <div className="navbar-left">
        <Link to="/customer_page" className="logo">ShopeZ</Link>
        {onSearch && (
          <input
            type="text"
            placeholder="Search products..."
            className="search-bar"
            onChange={handleSearchChange}
          />
        )}
      </div>

      <div className="navbar-right">
        <Link to="/view_cart" className="cart-link">
          🛒 Cart <span className="cart-count">{cartCount}</span>
        </Link>

        <div className="profile-dropdown">
          <button className="profile-button" aria-haspopup="true" aria-expanded="false">
            👤 {username} ▾
          </button>
          <div className="dropdown-content">
            {/* <Link to="/orders">Orders</Link> */}
            <button onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </div>
    </nav>
  );
}
