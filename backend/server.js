const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/attendance', require('./routes/attendance'));

app.get('/api', (req, res) => {
  res.json({ message: 'ok' });
});

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://<username>:<password>@cluster0.mongodb.net/attendanceDb?retryWrites=true&w=majority';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('DB connected'))
  .catch(err => console.error(err));

app.listen(process.env.PORT || 3000, () => console.log('Server running'));
