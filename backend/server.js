const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');
const memberRoutes = require('./routes/memberRoutes');
const equipmentRoutes = require('./routes/equipmentRoutes');
const trainerRoutes = require('./routes/trainerRoutes');
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');
const { protect } = require('./middleware/authMiddleware');
const errorHandler = require('./middleware/errorHandler');

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Enable CORS for all origins
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// HTTP request logging in development mode
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Public auth routes (no JWT required)
app.use('/api/auth', authRoutes);

// Protect all other /api routes with JWT middleware
app.use('/api', protect);

// Protected resource routes
app.use('/api/members', memberRoutes);
app.use('/api/equipment', equipmentRoutes);
app.use('/api/trainers', trainerRoutes);
app.use('/api/users', userRoutes);

// 404 handler for unknown routes
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    data: null,
    message: 'Route not found',
  });
});

// Central error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Starts the Express server on the configured port
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

