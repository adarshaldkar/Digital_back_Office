import React, { useState } from 'react';
import axios from 'axios';
import { SimulationData, RoverResult, SimulationResponse } from '../types';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

interface GridInputProps {
  onSimulationStart: () => void;
  onSimulationComplete: (data: SimulationData, results: RoverResult[]) => void;
  onSimulationError: (error: string) => void;
  isSimulating: boolean;
}

const GridInput: React.FC<GridInputProps> = ({
  onSimulationStart,
  onSimulationComplete,
  onSimulationError,
  isSimulating
}) => {
  const [inputMode, setInputMode] = useState<'text' | 'form'>('text');
  const [inputText, setInputText] = useState(
`5 5
1 2 N
LMLMLMLMM
3 3 E
MMRMMRMRRM`
  );
  const [plateauX, setPlateauX] = useState('5');
  const [plateauY, setPlateauY] = useState('5');
  const [rovers, setRovers] = useState([
    { id: 1, x: '1', y: '2', direction: 'N', instructions: 'LMLMLMLMM' },
    { id: 2, x: '3', y: '3', direction: 'E', instructions: 'MMRMMRMRRM' }
  ]);

  const handleTextSubmit = async () => {
    if (!inputText.trim()) {
      onSimulationError('Please enter input data');
      return;
    }

    onSimulationStart();
    
    try {
      const response = await axios.post<SimulationResponse>(
        `${API_URL}/api/simulate`,
        { inputText }
      );

      const simulationData: SimulationData = {
        plateauX: response.data.plateauX,
        plateauY: response.data.plateauY,
        rovers: response.data.results.map(r => ({
          id: r.id,
          x: r.x,
          y: r.y,
          direction: r.direction,
          instructions: r.instructions
        }))
      };

      onSimulationComplete(simulationData, response.data.results);
    } catch (error: any) {
      onSimulationError(error.response?.data?.error || 'Simulation failed');
    }
  };

  const handleFormSubmit = async () => {
    const px = parseInt(plateauX);
    const py = parseInt(plateauY);
    
    if (isNaN(px) || isNaN(py) || px < 0 || py < 0) {
      onSimulationError('Please enter valid plateau coordinates');
      return;
    }

    try {
      const formattedRovers = rovers.map(rover => {
        const x = parseInt(rover.x);
        const y = parseInt(rover.y);
        
        if (isNaN(x) || isNaN(y) || x < 0 || y < 0 || x > px || y > py) {
          throw new Error(`Invalid position for Rover ${rover.id}`);
        }
        
        if (!['N', 'E', 'S', 'W'].includes(rover.direction)) {
          throw new Error(`Invalid direction for Rover ${rover.id}`);
        }
        
        if (!/^[LMR]*$/.test(rover.instructions)) {
          throw new Error(`Invalid instructions for Rover ${rover.id}`);
        }

        return {
          id: rover.id,
          x,
          y,
          direction: rover.direction as 'N' | 'E' | 'S' | 'W',
          instructions: rover.instructions
        };
      });

      onSimulationStart();

      const response = await axios.post<SimulationResponse>(
        `${API_URL}/api/simulate`,
        { plateauX: px, plateauY: py, rovers: formattedRovers }
      );

      const simulationData: SimulationData = {
        plateauX: response.data.plateauX,
        plateauY: response.data.plateauY,
        rovers: formattedRovers
      };

      onSimulationComplete(simulationData, response.data.results);
    } catch (error: any) {
      onSimulationError(error.response?.data?.error || error.message || 'Simulation failed');
    }
  };

  const addRover = () => {
    const newId = Math.max(...rovers.map(r => r.id)) + 1;
    setRovers([...rovers, {
      id: newId,
      x: '0',
      y: '0',
      direction: 'N',
      instructions: ''
    }]);
  };

  const removeRover = (id: number) => {
    if (rovers.length > 1) {
      setRovers(rovers.filter(r => r.id !== id));
    }
  };

  const updateRover = (id: number, field: string, value: string) => {
    setRovers(rovers.map(rover => 
      rover.id === id ? { ...rover, [field]: value } : rover
    ));
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h2 className="text-xl font-bold text-blue-400 mb-4">Mission Input</h2>
      
      <div className="flex space-x-4 mb-6">
        <button
          onClick={() => setInputMode('text')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            inputMode === 'text'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          Text Input
        </button>
        <button
          onClick={() => setInputMode('form')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            inputMode === 'form'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          Form Input
        </button>
      </div>

      {inputMode === 'text' ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Input Data (Text Format)
            </label>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full h-48 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder={`5 5\n1 2 N\nLMLMLMLMM\n3 3 E\nMMRMMRMRRM`}
              disabled={isSimulating}
            />
            <div className="mt-2 text-xs text-gray-400">
              Format: Plateau coordinates, then rover position and instructions for each rover
            </div>
          </div>
          
          <button
            onClick={handleTextSubmit}
            disabled={isSimulating}
            className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSimulating ? 'Simulating...' : 'Start Simulation'}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="plateauX" className="block text-sm font-medium text-gray-300 mb-2">
                Plateau X
              </label>
              <input
                id="plateauX"
                type="number"
                value={plateauX}
                onChange={(e) => setPlateauX(e.target.value)}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
                disabled={isSimulating}
              />
            </div>
            <div>
              <label htmlFor="plateauY" className="block text-sm font-medium text-gray-300 mb-2">
                Plateau Y
              </label>
              <input
                id="plateauY"
                type="number"
                value={plateauY}
                onChange={(e) => setPlateauY(e.target.value)}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
                disabled={isSimulating}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-gray-300">
                Rovers
              </label>
              <button
                onClick={addRover}
                disabled={isSimulating}
                className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Add Rover
              </button>
            </div>
            
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {rovers.map((rover) => (
                <div key={rover.id} className="bg-gray-700 p-3 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-blue-400">Rover {rover.id}</span>
                    {rovers.length > 1 && (
                      <button
                        onClick={() => removeRover(rover.id)}
                        disabled={isSimulating}
                        className="text-red-400 hover:text-red-300 disabled:opacity-50"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      placeholder="X"
                      title="Rover X coordinate"
                      value={rover.x}
                      onChange={(e) => updateRover(rover.id, 'x', e.target.value)}
                      className="px-2 py-1 bg-gray-600 border border-gray-500 rounded text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                      min="0"
                      max={plateauX}
                      disabled={isSimulating}
                    />
                    <input
                      type="number"
                      placeholder="Y"
                      title="Rover Y coordinate"
                      value={rover.y}
                      onChange={(e) => updateRover(rover.id, 'y', e.target.value)}
                      className="px-2 py-1 bg-gray-600 border border-gray-500 rounded text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                      min="0"
                      max={plateauY}
                      disabled={isSimulating}
                    />
                    <select
                      value={rover.direction}
                      title="Rover direction"
                      onChange={(e) => updateRover(rover.id, 'direction', e.target.value)}
                      className="px-2 py-1 bg-gray-600 border border-gray-500 rounded text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                      disabled={isSimulating}
                    >
                      <option value="N">N (North)</option>
                      <option value="E">E (East)</option>
                      <option value="S">S (South)</option>
                      <option value="W">W (West)</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Instructions (L, M, R)"
                      value={rover.instructions}
                      onChange={(e) => updateRover(rover.id, 'instructions', e.target.value)}
                      className="px-2 py-1 bg-gray-600 border border-gray-500 rounded text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 col-span-2"
                      disabled={isSimulating}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleFormSubmit}
            disabled={isSimulating}
            className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSimulating ? 'Simulating...' : 'Start Simulation'}
          </button>
        </div>
      )}
    </div>
  );
};

export default GridInput;
