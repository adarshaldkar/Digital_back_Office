import React from 'react';
import { Rover, RoverResult } from '../types';

interface GridVisualizerProps {
  plateauX: number;
  plateauY: number;
  rovers: Rover[];
  results: RoverResult[];
}

const GridVisualizer: React.FC<GridVisualizerProps> = ({
  plateauX,
  plateauY,
  rovers,
  results
}) => {
  const getDirectionArrow = (direction: string) => {
    switch (direction) {
      case 'N': return '↑';
      case 'E': return '→';
      case 'S': return '↓';
      case 'W': return '←';
      default: return '?';
    }
  };

  const getRoverColor = (roverId: number) => {
    const colors = [
      'bg-red-500',
      'bg-blue-500',
      'bg-green-500',
      'bg-yellow-500',
      'bg-purple-500',
      'bg-pink-500'
    ];
    return colors[(roverId - 1) % colors.length];
  };

  const getRoverAtPosition = (x: number, y: number) => {
    // Check for final positions first
    const finalRover = results.find(r => r.finalX === x && r.finalY === y);
    if (finalRover) {
      return {
        ...finalRover,
        isFinal: true,
        x: finalRover.finalX,
        y: finalRover.finalY,
        direction: finalRover.finalDirection
      };
    }
    
    // Check for initial positions
    return rovers.find(r => r.x === x && r.y === y);
  };

  // Create grid array (y is displayed from top to bottom)
  const grid = [];
  for (let y = plateauY; y >= 0; y--) {
    const row = [];
    for (let x = 0; x <= plateauX; x++) {
      row.push({ x, y });
    }
    grid.push(row);
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h2 className="text-xl font-bold text-blue-400 mb-4">Grid Visualization</h2>
      
      <div className="mb-4 flex items-center space-x-4 text-sm">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-gray-700 rounded mr-2"></div>
          <span className="text-gray-400">Empty</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
          <span className="text-gray-400">Initial Position</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
          <span className="text-gray-400">Final Position</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          {/* Grid Header */}
          <div className="flex mb-2">
            <div className="w-8 h-8"></div>
            {Array.from({ length: plateauX + 1 }, (_, x) => (
              <div key={x} className="w-12 h-8 flex items-center justify-center text-xs text-gray-400 font-mono">
                {x}
              </div>
            ))}
          </div>

          {/* Grid Rows */}
          {grid.map((row, rowIndex) => (
            <div key={rowIndex} className="flex">
              {/* Y-axis label */}
              <div className="w-8 h-12 flex items-center justify-center text-xs text-gray-400 font-mono">
                {row[0].y}
              </div>
              
              {/* Grid cells */}
              {row.map((cell) => {
                const rover = getRoverAtPosition(cell.x, cell.y);
                const hasRover = !!rover;
                
                return (
                  <div
                    key={`${cell.x}-${cell.y}`}
                    className={`
                      w-12 h-12 border border-gray-600 flex items-center justify-center
                      relative transition-all duration-300
                      ${hasRover ? 'bg-gray-700' : 'bg-gray-900'}
                      ${cell.x === 0 && cell.y === 0 ? 'border-l-2 border-b-2 border-blue-400' : ''}
                      ${cell.x === plateauX && cell.y === plateauY ? 'border-r-2 border-t-2 border-red-400' : ''}
                    `}
                  >
                    {hasRover && (
                      <div className="relative">
                        <div
                          className={`
                            w-8 h-8 rounded-full flex items-center justify-center
                            text-white font-bold text-xs
                            ${rover.isFinal ? getRoverColor(rover.id) : 'bg-blue-500'}
                            ${rover.isFinal ? 'ring-2 ring-green-400' : ''}
                          `}
                        >
                          {rover.id}
                        </div>
                        <div className="absolute -top-1 -right-1 text-xs text-white">
                          {getDirectionArrow(rover.direction)}
                        </div>
                      </div>
                    )}
                    
                    {/* Coordinates tooltip */}
                    <div className="absolute bottom-0 right-0 text-xs text-gray-500 opacity-0 hover:opacity-100 transition-opacity">
                      {cell.x},{cell.y}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Rover Legend */}
      <div className="mt-6 space-y-2">
        <h3 className="text-sm font-semibold text-gray-300 mb-2">Rover Details</h3>
        {rovers.map((rover) => {
          const result = results.find(r => r.id === rover.id);
          const status = result?.status || 'pending';
          
          return (
            <div key={rover.id} className="flex items-center justify-between bg-gray-700 rounded p-2">
              <div className="flex items-center space-x-3">
                <div className={`w-6 h-6 rounded-full ${getRoverColor(rover.id)} flex items-center justify-center text-white text-xs font-bold`}>
                  {rover.id}
                </div>
                <div className="text-sm">
                  <span className="text-gray-300">Rover {rover.id}</span>
                  <span className="text-gray-500 ml-2">
                    ({rover.x}, {rover.y}, {rover.direction}) → ({result?.finalX || rover.x}, {result?.finalY || rover.y}, {result?.finalDirection || rover.direction})
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`text-xs px-2 py-1 rounded ${
                  status === 'completed' ? 'bg-green-600 text-white' : 
                  status === 'error' ? 'bg-red-600 text-white' : 
                  'bg-gray-600 text-gray-300'
                }`}>
                  {status}
                </span>
                <span className="text-xs text-gray-400">
                  {rover.instructions.length} steps
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Grid Info */}
      <div className="mt-4 text-xs text-gray-500 border-t border-gray-700 pt-3">
        <p>Grid Size: {plateauX + 1} × {plateauY + 1} ({(plateauX + 1) * (plateauY + 1)} cells)</p>
        <p className="mt-1">Origin (0,0) is bottom-left. Blue border marks origin, red border marks top-right corner.</p>
      </div>
    </div>
  );
};

export default GridVisualizer;
