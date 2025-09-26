export interface AlgorithmStep {
  array: number[];
  comparisons: number[];
  swaps: number[];
  description: string;
  stepNumber: number;
}

export interface AlgorithmInfo {
  id: string;
  name: string;
  category: 'sorting' | 'searching' | 'graph' | 'dataStructure' | 'dynamicProgramming';
  description: string;
  timeComplexity: {
    best: string;
    average: string;
    worst: string;
  };
  spaceComplexity: string;
  pseudocode: string[];
  explanation: string;
}

export interface VisualizationState {
  isRunning: boolean;
  isPaused: boolean;
  currentStep: number;
  totalSteps: number;
  speed: number;
  array: number[];
  algorithm: AlgorithmInfo | null;
}

export interface ControlProps {
  onPlay: () => void;
  onPause: () => void;
  onReset: () => void;
  onRestart: () => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  onSpeedChange: (speed: number) => void;
  onGenerateNewArray: () => void;
  onArraySizeChange: (size: number) => void;
  state: VisualizationState;
}

export interface ArrayElement {
  value: number;
  status: 'normal' | 'comparing' | 'swapping' | 'sorted' | 'pivot' | 'current';
  index: number;
}

export interface GraphNode {
  id: string;
  value: number;
  x: number;
  y: number;
  status: 'normal' | 'visited' | 'current' | 'path';
}

export interface GraphEdge {
  from: string;
  to: string;
  weight?: number;
  status: 'normal' | 'visited' | 'current' | 'path';
}

export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}
