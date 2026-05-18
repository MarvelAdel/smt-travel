const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Initialize App
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Main Health Check / API Landing Page
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to SMT Travel (San Mena Travel) Premium API Server!',
    version: '1.0.0',
    ai_status: 'Kolo Tamam AI Ready',
    local_time: new Date().toISOString()
  });
});

// Import Routes
const authRoutes = require('./routes/authRoutes');
const tripRoutes = require('./routes/tripRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/trips', tripRoutes);
app.use('/api/bookings', bookingRoutes);

// 404 Route Fallback
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: 'API route not found' });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Global Exception Captured:", err.stack);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

// Port configuration
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 SMT Travel API Server running smoothly on port ${PORT}...`);
  console.log(`✨ Kolo Tamam AI connector listening...`);
});
