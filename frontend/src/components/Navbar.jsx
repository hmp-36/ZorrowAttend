import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
export default function Navbar({ onLogout }) {
  const n = useNavigate();
  return (
    <nav className="navbar glass-panel">
      <div className="brand">ZorrowAttend</div>
      <div className="nav-links">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/history">Log</NavLink>
        <button onClick={() => { onLogout(); n('/'); }}>Sign out</button>
      </div>
    </nav>
  );
}
