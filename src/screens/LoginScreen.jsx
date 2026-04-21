import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginScreen.css';

export default function LoginScreen() {
  const navigate = useNavigate();
  const [email, setEmail]     = useState('');
  const [password, setPassword] = useState('');

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  const handleLogin = (e) => {
    e.preventDefault();
    if (isFormValid) {
      navigate('/account');
    }
  };

  return (
    <div className="screen login-screen">
      <div className="auth-screen">
        <h1>Signin to your<br />PopX account</h1>
        <p className="subtitle">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <form id="login-form" onSubmit={handleLogin} noValidate>
          {/* Email */}
          <div className="form-group">
            <label htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
        </form>

        <div className="auth-actions">
          <button
            id="btn-login"
            type="submit"
            form="login-form"
            className={`btn ${isFormValid ? 'btn-primary' : 'btn-login-inactive'}`}
            disabled={!isFormValid}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
