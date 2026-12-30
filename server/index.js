require('dotenv').config();
const path = require('path');
const express = require('express');
const connectDB = require('./config/db');

const { MONGODB_URI, JWT_SECRET, PORT = 5000 } = process.env;
if (!MONGODB_URI || !JWT_SECRET) throw new Error('Set MONGODB_URI and JWT_SECRET in server/.env');

const app = express();
// AI handlers read the raw body themselves, so they come before express.json()
app.use('/api', require('./routes/aiRoutes'));
app.use(express.json({ limit: '64kb' }));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/me', require('./routes/userRoutes'));
app.use('/api/resumes', require('./routes/resumeRoutes'));
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api', require('./middleware/errorHandler'));

const dist = path.join(__dirname, '../client/dist');
app.use(express.static(dist));
app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));

connectDB().then(() => app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`)));
