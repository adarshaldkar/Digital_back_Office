const mongoose = require('mongoose');

const roverSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true
  },
  x: {
    type: Number,
    required: true,
    min: 0
  },
  y: {
    type: Number,
    required: true,
    min: 0
  },
  direction: {
    type: String,
    required: true,
    enum: ['N', 'E', 'S', 'W']
  },
  instructions: {
    type: String,
    required: true
  },
  finalX: {
    type: Number,
    min: 0
  },
  finalY: {
    type: Number,
    min: 0
  },
  finalDirection: {
    type: String,
    enum: ['N', 'E', 'S', 'W']
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'error'],
    default: 'pending'
  },
  error: {
    type: String
  }
}, {
  timestamps: true
});

const simulationSchema = new mongoose.Schema({
  plateauX: {
    type: Number,
    required: true,
    min: 0
  },
  plateauY: {
    type: Number,
    required: true,
    min: 0
  },
  rovers: [roverSchema],
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'error'],
    default: 'pending'
  },
  startTime: {
    type: Date,
    default: Date.now
  },
  endTime: Date
}, {
  timestamps: true
});

const Simulation = mongoose.model('Simulation', simulationSchema);
const Rover = mongoose.model('Rover', roverSchema);

module.exports = { Simulation, Rover };
