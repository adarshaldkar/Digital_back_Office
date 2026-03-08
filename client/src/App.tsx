import React, { useState } from 'react';
import './App.css';
import GridInput from './components/GridInput';
import GridVisualizer from './components/GridVisualizer';
import OutputDisplay from './components/OutputDisplay';
import { SimulationData, RoverResult } from './types';

function App() {
  const [simulationData, setSimulationData] = useState<SimulationData | null>(null);
  const [results, setResults] = useState<RoverResult[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSimulationComplete = (data: SimulationData, roverResults: RoverResult[]) => {
    setSimulationData(data);
    setResults(roverResults);
    setIsSimulating(false);
    setError(null);
  };

  const handleSimulationError = (errorMessage: string) => {
    setError(errorMessage);
    setIsSimulating(false);
  };

  const handleReset = () => {
    setSimulationData(null);
    setResults([]);
    setError(null);
    setIsSimulating(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <header className="bg-gray-800 shadow-lg border-b border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-400">ISRO Rover Navigation Simulator</h1>
              <p className="text-gray-300 mt-1">Digital Back Office Assignment</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-400">Mission Control</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-900 border border-red-700 rounded-lg">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <span className="text-red-300">{error}</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <GridInput
              onSimulationStart={() => setIsSimulating(true)}
              onSimulationComplete={handleSimulationComplete}
              onSimulationError={handleSimulationError}
              isSimulating={isSimulating}
            />
            
            {results.length > 0 && (
              <OutputDisplay
                results={results}
                onReset={handleReset}
              />
            )}
          </div>

          <div className="space-y-6">
            {simulationData && (
              <GridVisualizer
                plateauX={simulationData.plateauX}
                plateauY={simulationData.plateauY}
                rovers={simulationData.rovers}
                results={results}
              />
            )}
            
            {!simulationData && (
              <div className="bg-gray-800 rounded-lg p-8 border border-gray-700 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-700 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-400 mb-2">No Simulation Data</h3>
                <p className="text-gray-500">Enter rover data and start simulation to see the grid visualization</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-gray-800 border-t border-gray-700 mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm">
              <p>Digital Back Office Ltd. - Backend Developer Assignment</p>
              <p className="mt-1">27 Lucas Avenue, Harrow HA2 9UH (United Kingdom)</p>
            </div>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <a href="http://www.digitalbackoffice.co.uk" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 text-sm">
                www.digitalbackoffice.co.uk
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
