import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SignupScreen.css';

function SignupScreen() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [company, setCompany] = useState('');
  const [isAgency, setIsAgency] = useState('yes');

  const handleSubmit = (e) => {
    e.preventDefault();
    // pass name and email to account screen
    navigate('/account', {
      state: { name: fullName, email: email }
    });
  };

  return (
    <div className="signup-wrapper">
      <h1>Create your<br />PopX account</h1>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Full Name<span className="req">*</span></label>
          <input
            type="text"
            placeholder="Marry Doe"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label>Phone number<span className="req">*</span></label>
          <input
            type="tel"
            placeholder="Marry Doe"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label>Email address<span className="req">*</span></label>
          <input
            type="email"
            placeholder="Marry Doe"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label>Password<span className="req">*</span></label>
          <input
            type="password"
            placeholder="Marry Doe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label>Company name</label>
          <input
            type="text"
            placeholder="Marry Doe"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>

        <p className="agency-label">Are you an Agency?<span className="req">*</span></p>
        <div className="radio-row">
          <label>
            <input
              type="radio"
              name="agency"
              value="yes"
              checked={isAgency === 'yes'}
              onChange={() => setIsAgency('yes')}
            />
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="agency"
              value="no"
              checked={isAgency === 'no'}
              onChange={() => setIsAgency('no')}
            />
            No
          </label>
        </div>

        <div className="signup-btn-wrapper">
          <button type="submit" className="btn-primary">
            Create Account
          </button>
        </div>
      </form>
    </div>
  );
}

export default SignupScreen;
