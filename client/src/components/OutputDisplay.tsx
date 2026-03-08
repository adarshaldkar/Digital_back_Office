import React from 'react';
import { RoverResult } from '../types';

interface OutputDisplayProps {
  results: RoverResult[];
  onReset: () => void;
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ results, onReset }) => {
  const formatOutput = (results: RoverResult[]) => {
    return results.map(rover => {
      if (rover.status === 'error') {
        return `Rover ${rover.id}: Error - ${rover.error}`;
      }
      return `${rover.finalX} ${rover.finalY} ${rover.finalDirection}`;
    }).join('\n');
  };

  const getSuccessCount = () => {
    return results.filter(r => r.status === 'completed').length;
  };

  const getErrorCount = () => {
    return results.filter(r => r.status === 'error').length;
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-blue-400">Mission Results</h2>
        <button
          onClick={onReset}
          className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
        >
          New Mission
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-gray-700 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-blue-400">{results.length}</div>
          <div className="text-sm text-gray-400">Total Rovers</div>
        </div>
        <div className="bg-gray-700 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-green-400">{getSuccessCount()}</div>
          <div className="text-sm text-gray-400">Successful</div>
        </div>
        <div className="bg-gray-700 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-red-400">{getErrorCount()}</div>
          <div className="text-sm text-gray-400">Errors</div>
        </div>
      </div>

      {/* Output Text */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-300 mb-2">Output Format</h3>
        <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm">
          <pre className="text-green-400 whitespace-pre-wrap">
            {formatOutput(results)}
          </pre>
        </div>
      </div>

      {/* Detailed Results */}
      <div>
        <h3 className="text-sm font-semibold text-gray-300 mb-3">Detailed Results</h3>
        <div className="space-y-3">
          {results.map((rover) => (
            <div
              key={rover.id}
              className={`bg-gray-700 rounded-lg p-4 border-l-4 ${
                rover.status === 'completed'
                  ? 'border-green-500'
                  : 'border-red-500'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-semibold text-white">Rover {rover.id}</h4>
                  <div className="text-sm text-gray-400 mt-1">
                    Initial: ({rover.x}, {rover.y}, {rover.direction})
                  </div>
                  <div className="text-sm text-gray-400">
                    Final: ({rover.finalX}, {rover.finalY}, {rover.finalDirection})
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-block px-2 py-1 text-xs rounded-full font-medium ${
                      rover.status === 'completed'
                        ? 'bg-green-600 text-white'
                        : 'bg-red-600 text-white'
                    }`}
                  >
                    {rover.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-gray-400 mb-1">Instructions:</div>
                  <div className="font-mono text-white bg-gray-800 rounded px-2 py-1">
                    {rover.instructions}
                  </div>
                </div>
                <div>
                  <div className="text-gray-400 mb-1">Steps Executed:</div>
                  <div className="text-white">
                    {rover.instructions.length} / {rover.instructions.length}
                  </div>
                </div>
              </div>

              {rover.error && (
                <div className="mt-3 p-2 bg-red-900 bg-opacity-50 rounded text-sm text-red-300">
                  <strong>Error:</strong> {rover.error}
                </div>
              )}

              {/* Movement Summary */}
              <div className="mt-3 text-xs text-gray-400">
                <div className="flex justify-between">
                  <span>Movement: ({rover.finalX - rover.x}, {rover.finalY - rover.y})</span>
                  <span>Direction Change: {rover.direction !== rover.finalDirection ? 'Yes' : 'No'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Export Options */}
      <div className="mt-6 pt-4 border-t border-gray-700">
        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-400">
            Mission completed successfully
          </div>
          <div className="space-x-2">
            <button
              onClick={() => navigator.clipboard.writeText(formatOutput(results))}
              className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
            >
              Copy Output
            </button>
            <button
              onClick={() => {
                const blob = new Blob([formatOutput(results)], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'rover-results.txt';
                a.click();
                URL.revokeObjectURL(url);
              }}
              className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
            >
              Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutputDisplay;
