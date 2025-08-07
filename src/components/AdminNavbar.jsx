import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AdminNavbar.css';

export default function AdminNavbar({ onSearch }) {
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
    <nav className="admin-navbar">
      <div className="navbar-left">
        <Link to="/admin_page" className="logo">ShopeZ</Link>
        <input
          type="text"
          placeholder="Search products..."
          className="search-bar"
          onChange={handleSearchChange}
        />
      </div>

      <div className="navbar-right">
        <Link to="/addProduct" className="add-product-link">
          📦 Add Product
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
