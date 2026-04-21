import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginScreen.css';

function LoginScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // navigate to account page after login
    navigate('/account');
  };

  const isFilled = email !== '' && password !== '';

  return (
    <div className="login-wrapper">
      <h1>Signin to your<br />PopX account</h1>
      <p className="subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

      <form onSubmit={handleLogin}>
        <div className="input-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="login-btn-wrapper">
          <button
            type="submit"
            className={isFilled ? 'btn-primary' : 'btn-inactive'}
            disabled={!isFilled}
          >
            Login
          </button>
        </div>
      </form>
    </div>
  );
}

export default LoginScreen;
