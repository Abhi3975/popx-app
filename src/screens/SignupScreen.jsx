import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SignupScreen.css';

export default function SignupScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  });

  const handle = (field) => (e) =>
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/account', { state: { user: formData } });
  };

  return (
    <div className="screen signup-screen">
      <div className="auth-screen">
        <h1>Create your<br />PopX account</h1>

        <form id="signup-form" onSubmit={handleSubmit} noValidate>
          {/* Full Name */}
          <div className="form-group">
            <label htmlFor="signup-fullname" className="required">Full Name</label>
            <input
              id="signup-fullname"
              type="text"
              placeholder="Marry Doe"
              value={formData.fullName}
              onChange={handle('fullName')}
              required
            />
          </div>

          {/* Phone */}
          <div className="form-group">
            <label htmlFor="signup-phone" className="required">Phone number</label>
            <input
              id="signup-phone"
              type="tel"
              placeholder="Marry Doe"
              value={formData.phone}
              onChange={handle('phone')}
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="signup-email" className="required">Email address</label>
            <input
              id="signup-email"
              type="email"
              placeholder="Marry Doe"
              value={formData.email}
              onChange={handle('email')}
              required
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="signup-password" className="required">Password</label>
            <input
              id="signup-password"
              type="password"
              placeholder="Marry Doe"
              value={formData.password}
              onChange={handle('password')}
              required
            />
          </div>

          {/* Company */}
          <div className="form-group">
            <label htmlFor="signup-company">Company name</label>
            <input
              id="signup-company"
              type="text"
              placeholder="Marry Doe"
              value={formData.company}
              onChange={handle('company')}
            />
          </div>

          {/* Agency radio */}
          <div className="agency-group">
            <p className="agency-label">Are you an Agency?<span className="required-star">*</span></p>
            <div className="radio-group">
              <label className="radio-option" htmlFor="radio-yes">
                <input
                  id="radio-yes"
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={handle('isAgency')}
                />
                Yes
              </label>
              <label className="radio-option" htmlFor="radio-no">
                <input
                  id="radio-no"
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={handle('isAgency')}
                />
                No
              </label>
            </div>
          </div>
        </form>

        <div className="auth-actions">
          <button
            id="btn-create-account-submit"
            type="submit"
            form="signup-form"
            className="btn btn-primary"
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}
