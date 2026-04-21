import React from 'react';
import { useLocation } from 'react-router-dom';
import './AccountScreen.css';

/* Camera SVG icon */
function CameraIcon() {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M9 2 7.17 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3.17L15 2H9Zm3 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"
        fill="#fff"
      />
    </svg>
  );
}

export default function AccountScreen() {
  const location = useLocation();
  const user = location.state?.user || {};

  const displayName  = user.fullName  || 'Marry Doe';
  const displayEmail = user.email     || 'Marry@Gmail.Com';

  return (
    <div className="screen account-screen">
      {/* Top bar */}
      <div className="account-topbar">
        <p className="account-topbar-title">Account Settings</p>
      </div>

      {/* Profile header (white) */}
      <div className="account-profile-section">
        {/* Avatar */}
        <div className="account-avatar-wrapper">
          <div className="avatar-initials">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <button
            id="btn-change-avatar"
            className="avatar-camera-badge"
            aria-label="Change profile photo"
          >
            <CameraIcon />
          </button>
        </div>

        {/* Name & Email */}
        <div className="account-user-info">
          <p className="account-name">{displayName}</p>
          <p className="account-email">{displayEmail}</p>
        </div>
      </div>

      <div className="account-divider" />

      {/* Body */}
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
