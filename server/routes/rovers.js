const express = require('express');
const router = express.Router();
const RoverSimulator = require('../services/RoverSimulator');
const { Simulation } = require('../models/Rover');

// POST /api/simulate - Run complete simulation
router.post('/simulate', async (req, res) => {
  try {
    const { inputText, plateauX, plateauY, rovers } = req.body;

    let simulationData;
    
    // Parse input text if provided
    if (inputText) {
      const simulator = new RoverSimulator();
      simulationData = simulator.parseInput(inputText);
    } else if (plateauX !== undefined && plateauY !== undefined && rovers) {
      simulationData = { plateauX, plateauY, rovers };
    } else {
      return res.status(400).json({ 
        error: 'Either inputText or plateauX, plateauY, and rovers must be provided' 
      });
    }

    // Validate plateau bounds
    if (simulationData.plateauX < 0 || simulationData.plateauY < 0) {
      return res.status(400).json({ 
        error: 'Plateau coordinates must be non-negative' 
      });
    }

    // Validate initial rover positions
    for (const rover of simulationData.rovers) {
      if (rover.x < 0 || rover.x > simulationData.plateauX || 
          rover.y < 0 || rover.y > simulationData.plateauY) {
        return res.status(400).json({ 
          error: `Rover ${rover.id} initial position (${rover.x}, ${rover.y}) is outside plateau bounds` 
        });
      }
    }

    // Run simulation
    const simulator = new RoverSimulator(simulationData.plateauX, simulationData.plateauY);
    const results = simulator.simulateMultipleRovers(
      simulationData.plateauX, 
      simulationData.plateauY, 
      simulationData.rovers
    );

    // Try to save to database (non-blocking)
    let simulationId = null;
    try {
      const simulation = new Simulation({
        plateauX: simulationData.plateauX,
        plateauY: simulationData.plateauY,
        rovers: results,
        status: 'completed',
        endTime: new Date()
      });
      await simulation.save();
      simulationId = simulation._id;
    } catch (dbError) {
      console.warn('Could not save to database:', dbError.message);
    }

    // Format output
    const output = simulator.formatOutput(results);
    
    res.json({
      success: true,
      plateauX: simulationData.plateauX,
      plateauY: simulationData.plateauY,
      results,
      output,
      simulationId
    });

  } catch (error) {
    console.error('Simulation error:', error);
    res.status(400).json({ 
      error: error.message || 'Simulation failed' 
    });
  }
});

// POST /api/step - Execute single step for debugging
router.post('/step', async (req, res) => {
  try {
    const { plateauX, plateauY, rover, stepIndex } = req.body;

    if (plateauX === undefined || plateauY === undefined || !rover) {
      return res.status(400).json({ 
        error: 'plateauX, plateauY, and rover are required' 
      });
    }

    const simulator = new RoverSimulator(plateauX, plateauY);
    const instruction = rover.instructions[stepIndex];
    
    if (!instruction) {
      return res.status(400).json({ 
        error: 'Invalid step index' 
      });
    }

    const result = simulator.executeInstruction(
      rover.x !== undefined ? rover.x : rover.finalX, 
      rover.y !== undefined ? rover.y : rover.finalY, 
      rover.direction || rover.finalDirection, 
      instruction
    );

    res.json({
      success: true,
      stepIndex,
      instruction,
      result,
      isComplete: stepIndex === rover.instructions.length - 1
    });

  } catch (error) {
    console.error('Step error:', error);
    res.status(400).json({ 
      error: error.message || 'Step execution failed' 
    });
  }
});

// GET /api/simulations - Get all simulations
router.get('/simulations', async (req, res) => {
  try {
    const simulations = await Simulation.find()
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({
      success: true,
      simulations
    });

  } catch (error) {
    console.error('Get simulations error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve simulations (database may be unavailable)' 
    });
  }
});

// GET /api/simulations/:id - Get specific simulation
router.get('/simulations/:id', async (req, res) => {
  try {
    const simulation = await Simulation.findById(req.params.id);
    
    if (!simulation) {
      return res.status(404).json({ 
        error: 'Simulation not found' 
      });
    }

    res.json({
      success: true,
      simulation
    });

  } catch (error) {
    console.error('Get simulation error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve simulation' 
    });
  }
});

// POST /api/parse - Parse input text (validation only)
router.post('/parse', async (req, res) => {
  try {
    const { inputText } = req.body;

    if (!inputText) {
      return res.status(400).json({ 
        error: 'inputText is required' 
      });
    }

    const simulator = new RoverSimulator();
    const parsedData = simulator.parseInput(inputText);

    res.json({
      success: true,
      parsedData
    });

  } catch (error) {
    console.error('Parse error:', error);
    res.status(400).json({ 
      error: error.message || 'Input parsing failed' 
    });
  }
});

module.exports = router;
