import React, { useState, useEffect, useRef } from 'react';
import { checkIn, checkOut } from '../utils/api';
const SLAT = 9.9312;
const SLNG = 76.2673;

// const SLAT = 10.0190;
// const SLNG = 76.3694;
const dt = (l1, n1, l2, n2) => {
  const r = Math.PI / 180, a = Math.pow(Math.sin((l2 - l1) * r / 2), 2) + Math.cos(l1 * r) * Math.cos(l2 * r) * Math.pow(Math.sin((n2 - n1) * r / 2), 2);
  return 6371e3 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};
export default function Dashboard({ userId }) {
  const [loc, setLoc] = useState(null), [dist, setDist] = useState(null), [msg, setMsg] = useState(''), [cam, setCam] = useState(false);
  const vRef = useRef(null), cRef = useRef(null), sRef = useRef(null);
  useEffect(() => {
    const w = navigator.geolocation.watchPosition(p => {
      setLoc({ lat: p.coords.latitude, lng: p.coords.longitude });
      setDist(dt(p.coords.latitude, p.coords.longitude, SLAT, SLNG));
    });
    return () => { navigator.geolocation.clearWatch(w); sRef.current?.getTracks().forEach(t => t.stop()); };
  }, []);
  const toggleCam = async () => {
    if (cam) { sRef.current?.getTracks().forEach(t => t.stop()); setCam(false); }
    else try { const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } }); vRef.current.srcObject = sRef.current = s; setCam(true); }
    catch { setMsg('Camera err'); }
  };
  const mark = async (type) => {
    if (!loc) return setMsg('Please wait for GPS location or allow location access.');
    if (dist > 100) return setMsg('You must be within 100 meters of the shop.');
    if (!cam) return setMsg('Please start the camera and allow camera access.');
    const c = cRef.current, v = vRef.current;
    c.width = v.videoWidth; c.height = v.videoHeight;
    c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
    c.toBlob(async b => {
      const fd = new FormData();
      fd.append('user_id', userId); fd.append('latitude', loc.lat); fd.append('longitude', loc.lng); fd.append('image', new File([b], 's.jpg'));
      try { setMsg((await (type === 'in' ? checkIn : checkOut)(fd)).message); toggleCam(); } catch (e) { setMsg(e.response?.data?.error || 'Err'); }
    }, 'image/jpeg');
  };
  return (
    <div className="dashboard-grid">
      <div className="glass-panel">
        <h2>Attendance</h2>
        {msg && <div className="error-message">{msg}</div>}
        <div className="camera-container"><video ref={vRef} autoPlay muted playsInline hidden={!cam} style={{ width: '100%', aspectRatio: '4/3' }} /><canvas ref={cRef} hidden /></div>
        <button className="btn btn-primary" onClick={toggleCam} style={{ marginBottom: '1rem', width: '100%' }}>{cam ? '🛑 Stop' : '📸 Start'} Camera</button>
        <div style={{ display: 'flex', gap: '1rem' }}><button className="btn btn-success" style={{ flex: 1 }} onClick={() => mark('in')}>Check in</button><button className="btn btn-danger" style={{ flex: 1 }} onClick={() => mark('out')}>Check out</button></div>
      </div>
      <div className="glass-panel">
        <h2>Displacement : {dist ? parseInt(dist) + 'm' : '--m'}</h2>
        {loc && <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          Your GPS: {loc.lat.toFixed(4)}, {loc.lng.toFixed(4)} <br />
          Shop GPS: {SLAT}, {SLNG}
        </p>}
        <iframe src={`https://maps.google.com/maps?q=${SLAT},${SLNG}&z=16&output=embed`} width="100%" height="250" style={{ border: 0, borderRadius: '8px' }} />
      </div>
    </div>
  );
}
