class RoverSimulator {
  constructor(plateauX, plateauY) {
    this.plateauX = plateauX;
    this.plateauY = plateauY;
    this.directions = ['N', 'E', 'S', 'W'];
  }

  // Get movement delta based on direction
  getMovementDelta(direction) {
    const deltas = {
      'N': { x: 0, y: 1 },
      'E': { x: 1, y: 0 },
      'S': { x: 0, y: -1 },
      'W': { x: -1, y: 0 }
    };
    return deltas[direction];
  }

  // Turn left (counterclockwise)
  turnLeft(direction) {
    const currentIndex = this.directions.indexOf(direction);
    const newIndex = (currentIndex - 1 + 4) % 4;
    return this.directions[newIndex];
  }

  // Turn right (clockwise)
  turnRight(direction) {
    const currentIndex = this.directions.indexOf(direction);
    const newIndex = (currentIndex + 1) % 4;
    return this.directions[newIndex];
  }

  // Check if position is within plateau bounds
  isValidPosition(x, y) {
    return x >= 0 && x <= this.plateauX && y >= 0 && y <= this.plateauY;
  }

  // Execute single instruction
  executeInstruction(x, y, direction, instruction) {
    let newX = x;
    let newY = y;
    let newDirection = direction;

    switch (instruction) {
      case 'L':
        newDirection = this.turnLeft(direction);
        break;
      case 'R':
        newDirection = this.turnRight(direction);
        break;
      case 'M':
        const delta = this.getMovementDelta(direction);
        newX = x + delta.x;
        newY = y + delta.y;
        
        // Check bounds after movement
        if (!this.isValidPosition(newX, newY)) {
          throw new Error(`Rover cannot move to (${newX}, ${newY}) - outside plateau bounds`);
        }
        break;
      default:
        throw new Error(`Invalid instruction: ${instruction}`);
    }

    return { x: newX, y: newY, direction: newDirection };
  }

  // Simulate complete rover journey
  simulateRover(roverData) {
    const { x, y, direction, instructions } = roverData;
    let currentX = x;
    let currentY = y;
    let currentDirection = direction;

    try {
      for (const instruction of instructions.split('')) {
        const result = this.executeInstruction(currentX, currentY, currentDirection, instruction);
        currentX = result.x;
        currentY = result.y;
        currentDirection = result.direction;
      }

      return {
        finalX: currentX,
        finalY: currentY,
        finalDirection: currentDirection,
        status: 'completed',
        error: null
      };
    } catch (error) {
      return {
        finalX: currentX,
        finalY: currentY,
        finalDirection: currentDirection,
        status: 'error',
        error: error.message
      };
    }
  }

  // Simulate multiple rovers sequentially
  simulateMultipleRovers(plateauX, plateauY, rovers) {
    const simulator = new RoverSimulator(plateauX, plateauY);
    const results = [];

    for (const rover of rovers) {
      const result = simulator.simulateRover(rover);
      results.push({
        ...rover,
        ...result
      });
    }

    return results;
  }

  // Parse input string format
  parseInput(inputText) {
    const lines = inputText.trim().split('\n');
    if (lines.length < 3 || lines.length % 2 === 0) {
      throw new Error('Invalid input format');
    }

    // Parse plateau coordinates
    const [plateauX, plateauY] = lines[0].trim().split(' ').map(Number);
    if (isNaN(plateauX) || isNaN(plateauY)) {
      throw new Error('Invalid plateau coordinates');
    }

    const rovers = [];
    for (let i = 1; i < lines.length; i += 2) {
      // Parse rover position
      const positionLine = lines[i].trim().split(' ');
      if (positionLine.length !== 3) {
        throw new Error(`Invalid rover position format: ${lines[i]}`);
      }
      
      const [x, y, direction] = positionLine;
      const roverX = parseInt(x);
      const roverY = parseInt(y);
      
      if (isNaN(roverX) || isNaN(roverY) || !['N', 'E', 'S', 'W'].includes(direction)) {
        throw new Error(`Invalid rover position: ${lines[i]}`);
      }

      // Parse instructions
      const instructions = lines[i + 1].trim();
      if (!/^[LMR]*$/.test(instructions)) {
        throw new Error(`Invalid instructions: ${lines[i + 1]}`);
      }

      rovers.push({
        id: Math.floor(i / 2) + 1,
        x: roverX,
        y: roverY,
        direction,
        instructions
      });
    }

    return { plateauX, plateauY, rovers };
  }

  // Format output
  formatOutput(results) {
    return results.map(rover => {
      if (rover.status === 'error') {
        return `Rover ${rover.id}: Error - ${rover.error}`;
      }
      return `${rover.finalX} ${rover.finalY} ${rover.finalDirection}`;
    }).join('\n');
  }
}

module.exports = RoverSimulator;
