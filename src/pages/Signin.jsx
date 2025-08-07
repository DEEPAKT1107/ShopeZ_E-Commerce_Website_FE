import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Signin.css';

export default function Signin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:8080/signIn", {
        username,
        password,
      });

      localStorage.setItem("username", username);
      const role = res.data;

      if (role === "admin") {
        navigate("/admin_page"); // go to admin dashboard
      } else if (role === "customer") {
        navigate("/customer_page"); // go to customer dashboard
      } else {
        setMessage("Invalid username or password");
      }
    } catch (err) {
      console.error(err);
      setMessage("Login failed. Please try again.");
    }
  };

  return (
    <div className="signin-page-container">
      <div className="login-card text-center">
        <h2 className="mb-4">Welcome Back</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3 text-start">
            <label htmlFor="username" className="form-label">Username</label>
            <input type="text" 
                  className="form-control" 
                  id="username" 
                  placeholder="enter your name"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)} 
                  required 
            />
          </div>
          <div className="mb-3 text-start">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" 
                  className="form-control" 
                  id="password" 
                  placeholder="enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)} 
                  required
            />
          </div>
          <div className="d-grid mb-3">
            <button type="submit" className="btn btn-primary btn-lg">Sign In</button>
          </div>
          {message && <p className="text-danger">{message}</p>}
          <div className="login-footer">
            Don't have an account?
            <Link to="/sign_up_page" className="text-decoration-none"> Sign Up</Link>
          </div>
        </form>
      </div>
    </div>
  )
}
