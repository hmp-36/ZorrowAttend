const mongoose = require('mongoose');
module.exports = mongoose.model('Attendance', new mongoose.Schema({
  userId: { type: String, required: true },
  type: { type: String, enum: ['check-in', 'check-out'], required: true },
  timestamp: { type: Date, default: Date.now },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  distance: { type: Number, required: true },
  imageUrl: { type: String, required: true },
  date: { type: String, required: true }
}, { timestamps: true }));
