import React from 'react';

const Navbar = ({ onNavigate }) => {
  return (
    <nav className="navbar">
      <div className="logo" onClick={() => onNavigate('landing')}>
        Portfolio<span>Maker</span>
      </div>
      <ul className="nav-links">
        <li onClick={() => onNavigate('landing')}>Home</li>
        <li onClick={() => onNavigate('about')}>About</li>
        <li onClick={() => onNavigate('contact')}>Contact Us</li>
      </ul>
      <button className="nav-login-btn" onClick={() => onNavigate('auth')}>
        Sign In
      </button>
    </nav>
  );
};

export default Navbar;