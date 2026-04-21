import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingScreen.css';

/* Dot positions from the Adobe XD design (approximate percentages within the hero area) */
const DOTS = [
  { id: 1,  top: '34%', left: '52%' },
  { id: 2,  top: '42%', left: '44%' },
  { id: 3,  top: '51%', left: '50%' },
  { id: 4,  top: '60%', left: '57%' },
  { id: 5,  top: '69%', left: '64%' },
  { id: 6,  top: '28%', left: '29%' },
  { id: 7,  top: '35%', left: '40%' },
  { id: 8,  top: '20%', left: '60%' },
  { id: 12, top: '10%', left: '10%' },
  { id: 13, top: '76%', left: '20%' },
];

export default function LandingScreen() {
  const navigate = useNavigate();

  return (
    <div className="screen landing-screen">
      {/* Hero / Illustration area */}
      <div className="landing-hero">
        <div className="dots-container">
          {DOTS.map((dot) => (
            <span
              key={dot.id}
              className="dot"
              style={{ top: dot.top, left: dot.left }}
            >
              {dot.id}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom content */}
      <div className="landing-content">
        <h1>Welcome to PopX</h1>
        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <div className="landing-buttons">
          <button
            id="btn-create-account"
            className="btn btn-primary"
            onClick={() => navigate('/signup')}
          >
            Create Account
          </button>

          <button
            id="btn-already-registered"
            className="btn btn-secondary"
            onClick={() => navigate('/login')}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}
