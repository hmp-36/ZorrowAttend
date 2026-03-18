import React, { useState, useEffect } from 'react';
import { getHistory, getImageUrl } from '../utils/api';
export default function History({ userId }) {
  const [hist, setHist] = useState([]);
  useEffect(() => {
    getHistory(userId).then(r => {
      const g = r.data.reduce((a, c) => {
        if (!a[c.date]) a[c.date] = { date: c.date, cIn: null, cOut: null };
        c.type === 'check-in' ? a[c.date].cIn = c : a[c.date].cOut = c; return a;
      }, {});
      setHist(Object.values(g).sort((a, b) => new Date(b.date) - new Date(a.date)));
    });
  }, [userId]);
  const fT = s => s ? new Date(s).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-';
  return (
    <div className="glass-panel">
      <h2>History: {userId}</h2>
      <table>
        <thead><tr><th>Date</th><th>Check in</th><th>Check out</th></tr></thead>
        <tbody>
          {hist.map((h, i) => (
            <tr key={i}>
              <td>{h.date}</td>
              <td>{h.cIn && <img src={getImageUrl(h.cIn.imageUrl)} width="40" style={{ borderRadius: '50%' }} />} <br />{fT(h.cIn?.timestamp)}</td>
              <td>{h.cOut && <img src={getImageUrl(h.cOut.imageUrl)} width="40" style={{ borderRadius: '50%' }} />} <br />{fT(h.cOut?.timestamp)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
