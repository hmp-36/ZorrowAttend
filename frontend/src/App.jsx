import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Navbar from './components/Navbar';
import './App.css';
export default function App() {
  const [u, setU] = useState(localStorage.getItem('userId') || '');
  const l = id => { localStorage.setItem('userId', id); setU(id); };
  const o = () => { localStorage.removeItem('userId'); setU(''); };
  return (
    <Router><div className="app-container">
      {u && <Navbar onLogout={o} />}
      <Routes>
        <Route path="/" element={!u ? <Login onLogin={l} /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={u ? <Dashboard userId={u} /> : <Navigate to="/" />} />
        <Route path="/history" element={u ? <History userId={u} /> : <Navigate to="/" />} />
      </Routes>
    </div></Router>
  );
}
