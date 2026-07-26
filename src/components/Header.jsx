// src/components/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom'; // Agar React Router use kar rahi hain

const Header = () => {
  return (
    <header style={{ background: '#333', color: '#fff', padding: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>My Tracker App</h1>
        <nav>
          <ul style={{ listStyle: 'none', display: 'flex', gap: '15px', margin: 0 }}>
            <li><Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Home</Link></li>
            <li><Link to="/profile" style={{ color: '#fff', textDecoration: 'none' }}>Profile</Link></li>
            <li><Link to="/about" style={{ color: '#fff', textDecoration: 'none' }}>About</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;