import React from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from "axios"

const Login = () => {
  const [formData, setFormData] = useState({
    username:'',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      console.log("Sending login data:", formData); // Debug log
      
      const response = await axios.post(
        "http://localhost:3000/auth/login", 
        formData, 
        { withCredentials: true }
      );
      
      console.log("Login successful:", response.data);
      
      // Store token if needed
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }
      
      navigate("/home");
    } catch (err) {
      console.error("Login error:", err);
      console.error("Error response:", err.response?.data);
      
      // Handle specific error messages
      if (err.response?.status === 400) {
        setError(err.response?.data?.message || "Invalid email or password format");
      } else if (err.response?.status === 401) {
        setError("Invalid email or password");
      } else {
        setError("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Login to access your AI health dashboard</p>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <form className="auth-form" onSubmit={handleSubmit}>
          
        <div className="form-group">
            <label>Enter Username </label>
            <input 
              type="username" 
              name="username"  // ✅ Added name attribute
              placeholder="name@example.com" 
              value={formData.username}  // ✅ Added value binding
              onChange={handleInputChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email"  // ✅ Added name attribute
              placeholder="name@example.com" 
              value={formData.email}  // ✅ Added value binding
              onChange={handleInputChange} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password"  // ✅ Added name attribute
              placeholder="••••••••" 
              value={formData.password}  // ✅ Added value binding
              onChange={handleInputChange} 
              required 
            />
          </div>
          <div className="forgot-password">
            <a href="#">Forgot password?</a>
          </div>
          <button 
            type="submit" 
            className="auth-btn"
            disabled={loading}
          >
            {loading ? 'LOGGING IN...' : 'LOGIN'}
          </button>
        </form>
        <p className="auth-footer">
          Don't have an account? <a href="/signup">Sign Up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;