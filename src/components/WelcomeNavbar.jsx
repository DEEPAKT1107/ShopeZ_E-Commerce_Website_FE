import React from 'react';
import { Link } from 'react-router-dom';
import './WelcomeNavbar.css';

export default function WelcomeNavbar() {
  return (
    <nav className="welcome-navbar">
      <div className="welcome-navbar-left">
        <Link to="/" className="logo">ShopeZ</Link>
      </div>

      <div className="welcome-navbar-right">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About Us</Link>
        <Link to="/contact" className="nav-link">Contact Us</Link>
        <Link to="/sign_in_page" className="nav-link login-button">LogIn</Link>
      </div>
    </nav>
  );
}
