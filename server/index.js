const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

// MongoDB connection (optional - app works without it)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/rover-navigation';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.warn('MongoDB not available - running without database persistence:', err.message));

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'ISRO Rover Navigation Simulator API',
    version: '1.0.0',
    endpoints: {
      simulate: 'POST /api/simulate',
      step: 'POST /api/step',
      rovers: 'GET /api/rovers'
    }
  });
});

// Import routes
const roverRoutes = require('./routes/rovers');
app.use('/api', roverRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Rover Navigation API running on port ${PORT}`);
});
