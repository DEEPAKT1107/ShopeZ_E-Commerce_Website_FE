import React, { useState } from 'react'
import axios from "axios";
import { Link, useNavigate } from 'react-router-dom';
import './Signup.css';

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:8080/signUp", {
        username,
        password,
        role,
        email, 
        dob, 
        gender
      });

      if (res.data === "Success") {
        setMessage("Signup successful!");
        navigate("/sign_in_page");
      } else {
        setMessage("Username already exists.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Signup failed. Please try again.");
    }
  };

  return (
    <div className="signup-page-container">
      <div className="signup-card text-center">
        <h2 className="mb-4">Welcome!</h2>
        <form form onSubmit = {handleSubmit}>
          <div className="mb-3 text-start">
            <label htmlFor="username" className="form-label">Username</label>
            <input type="text" 
                  className="form-control" 
                  id="username" 
                  placeholder="enter your name"   
                  value = {username}
                  onChange = {(e) => setUsername(e.target.value)}
                  required
            />
          </div>
          <div className="mb-3 text-start">
            <label htmlFor="email" className="form-label">Email</label>
            <input type="email" 
                  className="form-control" 
                  id="email" 
                  placeholder="enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
          <div className="mb-3 text-start">
            <label htmlFor="dob" className="form-label">Date of Birth (DOB)</label>
            <input type="date" 
                  className="form-control" 
                  id="dob"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  required 
            />
          </div>
          <div className="mb-3 text-start">
            <label htmlFor="gender" className="form-label">Gender</label>
            <select className="form-control" 
                    id="gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)} 
                    required
            >
              <option value="">select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="mb-4 text-start">
            <label htmlFor="role" className="form-label">Role</label>
            <select className="form-control" 
                    id="role" 
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    required
            >
              <option value="">select role</option>
              <option value="customer">customer</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div className="d-grid mb-3">
            <button type="submit" className="btn btn-primary btn-lg">Sign Up</button>
          </div>
          {message && <p className="text-danger">{message}</p>}
          <div className="login-footer">
            Already have an account?
            <Link to="/sign_in_page" className="text-decoration-none"> Sign In </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
