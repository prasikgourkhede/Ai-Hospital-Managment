import React from 'react';
import './Signup.css';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from "axios"

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:3000/auth/register", formData, {withCredentials: true}).then(response=>{
      console.log(response.data);
      navigate("/home")
    })
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <div className="signup-header">
          <h2>Create Profile</h2>
          <p>Setting up your secure health ID</p>
        </div>
        
        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                name="username"  // ✅ ADD THIS
                placeholder="Enter your Name" 
                onChange={handleInputChange} 
                value={formData.username}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              name="email"  // ✅ ADD THIS
              placeholder="email@example.com" 
              onChange={handleInputChange} 
              value={formData.email}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password"  // ✅ ADD THIS
              placeholder="Create strong password" 
              onChange={handleInputChange} 
              value={formData.password}
            />
          </div>

          <button type="submit" className="signup-btn">COMPLETE SETUP</button>

          <p className='signup-footer'>Already have an account? <Link to="/login">Login</Link></p>
        </form>
      </div>
    </div>
  );
};

export default Signup;