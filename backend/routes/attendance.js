const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Attendance = require('../models/Attendance');
const upload = multer({ dest: path.join(__dirname, '../uploads/') });
const SLAT = 9.9312;
const SLNG = 76.2673;

// const SLAT = 10.0190;
// const SLNG = 76.3694;

const calcDist = (lat1, lon1, lat2, lon2) => {
  const R = 6371e3, r = Math.PI / 180;
  const a = Math.pow(Math.sin((lat2 - lat1) * r / 2), 2) + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.pow(Math.sin((lon2 - lon1) * r / 2), 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const handle = async (req, res, type) => {
  try {
    const { user_id, latitude: lat, longitude: lng } = req.body;
    const dist = calcDist(parseFloat(lat), parseFloat(lng), SLAT, SLNG);
    if (dist > 100) return res.status(400).json({ error: 'Too far' });
    const date = new Date().toISOString().split('T')[0];
    if (type === 'check-out' && !(await Attendance.findOne({ userId: user_id, date, type: 'check-in' }))) return res.status(400).json({ error: 'Check-in first' });
    if (await Attendance.findOne({ userId: user_id, date, type })) return res.status(400).json({ error: `Done today` });
    const rec = await new Attendance({ userId: user_id, type, latitude: lat, longitude: lng, distance: dist, imageUrl: req.file ? `/uploads/${req.file.filename}` : '', date }).save();
    res.json({ message: 'Success', data: rec });
  } catch (err) { res.status(500).json({ error: 'Error' }); }
};

router.post('/checkin', upload.single('image'), (req, res) => handle(req, res, 'check-in'));
router.post('/checkout', upload.single('image'), (req, res) => handle(req, res, 'check-out'));
router.get('/user/:id', async (req, res) => res.json({ data: await Attendance.find({ userId: req.params.id }).sort({ timestamp: -1 }) }));

module.exports = router;
