export interface Rover {
  id: number;
  x: number;
  y: number;
  direction: 'N' | 'E' | 'S' | 'W';
  instructions: string;
}

export interface RoverResult extends Rover {
  finalX: number;
  finalY: number;
  finalDirection: 'N' | 'E' | 'S' | 'W';
  status: 'completed' | 'error';
  error?: string;
}

export interface SimulationData {
  plateauX: number;
  plateauY: number;
  rovers: Rover[];
}

export interface SimulationResponse {
  success: boolean;
  plateauX: number;
  plateauY: number;
  results: RoverResult[];
  output: string;
  simulationId: string;
}

export interface StepResponse {
  success: boolean;
  stepIndex: number;
  instruction: string;
  result: {
    x: number;
    y: number;
    direction: 'N' | 'E' | 'S' | 'W';
  };
  isComplete: boolean;
}
