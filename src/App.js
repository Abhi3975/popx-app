import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import LandingScreen from './screens/LandingScreen';
import LoginScreen   from './screens/LoginScreen';
import SignupScreen  from './screens/SignupScreen';
import AccountScreen from './screens/AccountScreen';

export default function App() {
  return (
    <BrowserRouter>
      {/* Mobile phone frame */}
      <div className="app-wrapper">
        <Routes>
          <Route path="/"        element={<LandingScreen />} />
          <Route path="/login"   element={<LoginScreen />}   />
          <Route path="/signup"  element={<SignupScreen />}  />
          <Route path="/account" element={<AccountScreen />} />
          {/* Fallback */}
          <Route path="*"        element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
