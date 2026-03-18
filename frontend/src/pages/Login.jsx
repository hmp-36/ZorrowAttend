import React, { useState } from 'react';
export default function Login({ onLogin }) {
  const [u, setU] = useState('');
  return (
    <div className="login-container">
      <div className="login-box glass-panel">
        <h2 className="brand" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>ZorrowAttend</h2>
        <form onSubmit={e => { e.preventDefault(); if (u.trim()) onLogin(u.trim()); }}>
          <input type="text" className="form-input" placeholder="User ID" value={u} onChange={e => setU(e.target.value)} required style={{ marginBottom: '1rem' }} />
          <button className="btn btn-primary" style={{ width: '100%' }}>Sign in</button>
        </form>
      </div>
    </div>
  );
}
