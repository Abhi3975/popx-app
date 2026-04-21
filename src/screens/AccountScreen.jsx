import React from 'react';
import { useLocation } from 'react-router-dom';
import './AccountScreen.css';

function AccountScreen() {
  const location = useLocation();

  // get the user data passed from signup or use defaults
  const name = location.state?.name || 'Marry Doe';
  const email = location.state?.email || 'Marry@Gmail.Com';
  const initial = name.charAt(0).toUpperCase();

  return (
    <div className="account-wrapper">
      <div className="account-top">
        <p className="account-title">Account Settings</p>
      </div>

      <div className="profile-row">
        <div className="avatar-box">
          <div className="avatar-circle">{initial}</div>
          <div className="camera-btn">
            <img src="https://img.icons8.com/ios-glyphs/20/ffffff/camera.png" alt="camera" width="12" />
          </div>
        </div>

        <div className="user-info">
          <p className="user-name">{name}</p>
          <p className="user-email">{email}</p>
        </div>
      </div>

      <div className="divider" />

      <div className="account-body">
        <p>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>
      </div>
    </div>
  );
}

export default AccountScreen;
