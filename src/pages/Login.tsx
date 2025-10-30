import React, { useState } from 'react';
import Particles from '../components/Particles';
import './Login.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = ()  => {
    console.log('Login attempted with:', { email, password });
  };

  return (
    <div className="login-page">
      {/* Particles Background */}
      <Particles
        particleColors={['#ffffff', '#ffffff']}
        particleCount={300}
        particleSpread={10}
        speed={0.1}
        particleBaseSize={120}
        moveParticlesOnHover={false}
        alphaParticles={false}
        disableRotation={false}
        className="login-particles"
      />
      
      {/* Login Card */}
      <div className="login-card">
        {/* Left Side - Application Name */}
        <div className="login-left">
          <div className="app-info">
            <div className="app-logo">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                <path d="M12 8L16 12L12 16L8 12L12 8Z" fill="currentColor"/>
              </svg>
            </div>
            <h1 className="app-name">Nexus</h1>
            <p className="app-tagline">Connect. Create. Collaborate.</p>
            <div className="app-features">

            </div>
          </div>
        </div>
        
        {/* Right Side - Login Form */}
        <div className="login-right">
          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-header">
              <h2>Welcome Back</h2>
              <p>Sign in to your account to continue</p>
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="form-input"
              />
            </div>
            
            <div className="form-options">
              <label className="checkbox-label">
                <input type="checkbox" className="checkbox" />
                <span className="checkmark"></span>
                Remember me
              </label>
              <a href="#forgot" className="forgot-link">
                Forgot password?
              </a>
            </div>
            
            <button type="submit" className="login-btn">
              Sign In
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="btn-icon">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            <div className="divider">
              <span>or</span>
            </div>
            
            
            <div className="signup-link">
              Don't have an account? <a href="#signup" className="signup-text">Sign up</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
