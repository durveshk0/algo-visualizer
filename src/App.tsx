import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import AlgorithmSelector from './components/AlgorithmSelector';
import Controls from './components/Controls';
import ArrayVisualization from './components/ArrayVisualization';
import DataStructureVisualization from './components/DataStructureVisualization';
import { algorithms } from './data/algorithms';
import { generateRandomArray } from './utils/arrayUtils';
import { bubbleSort, selectionSort, insertionSort, quickSort, mergeSort } from './algorithms/sorting';
import { linearSearch, binarySearch } from './algorithms/searching';
import { AlgorithmInfo, VisualizationState, AlgorithmStep } from './types';

function App() {
  const [state, setState] = useState<VisualizationState>({
    isRunning: false,
    isPaused: false,
    currentStep: 0,
    totalSteps: 0,
    speed: 1,
    array: generateRandomArray(20),
    algorithm: null
  });

  const [steps, setSteps] = useState<AlgorithmStep[]>([]);
  const [searchTarget, setSearchTarget] = useState<number>(50);

  // Debug steps changes
  useEffect(() => {
    console.log('Steps updated:', steps.length);
    console.log('Current steps:', steps);
  }, [steps]);

  // Debug initial state
  useEffect(() => {
    console.log('Initial array:', state.array);
    console.log('Initial state:', state);
  }, []);

  // Generate new array
  const generateNewArray = useCallback(() => {
    const newArray = generateRandomArray(state.array.length);
    console.log('Generated new array:', newArray);
    setState(prev => ({ ...prev, array: newArray, currentStep: 0, totalSteps: 0 }));
    setSteps([]);
  }, [state.array.length]);

  // Change array size
  const handleArraySizeChange = useCallback((size: number) => {
    const newArray = generateRandomArray(size);
    setState(prev => ({ ...prev, array: newArray, currentStep: 0, totalSteps: 0 }));
    setSteps([]);
  }, []);

  // Select algorithm
  const handleAlgorithmSelect = useCallback((algorithm: AlgorithmInfo) => {
    console.log('Algorithm selected:', algorithm.name);
    setState(prev => ({ ...prev, algorithm, currentStep: 0, totalSteps: 0 }));
    setSteps([]);
    
    // Immediately run the algorithm to generate steps
    if (algorithm) {
      let algorithmSteps: AlgorithmStep[] = [];
      
      switch (algorithm.id) {
        case 'bubble-sort':
          console.log('Running bubble sort on array:', state.array);
          algorithmSteps = bubbleSort(state.array);
          break;
        case 'selection-sort':
          console.log('Running selection sort on array:', state.array);
          algorithmSteps = selectionSort(state.array);
          break;
        case 'insertion-sort':
          console.log('Running insertion sort on array:', state.array);
          algorithmSteps = insertionSort(state.array);
          break;
        case 'quick-sort':
          console.log('Running quick sort on array:', state.array);
          algorithmSteps = quickSort(state.array);
          break;
        case 'merge-sort':
          console.log('Running merge sort on array:', state.array);
          algorithmSteps = mergeSort(state.array);
          break;
        case 'linear-search':
          console.log('Running linear search for target:', searchTarget);
          algorithmSteps = linearSearch(state.array, searchTarget);
          break;
        case 'binary-search':
          console.log('Running binary search for target:', searchTarget);
          algorithmSteps = binarySearch(state.array, searchTarget);
          break;
        default:
          return;
      }
      
      console.log('Generated steps:', algorithmSteps.length);
      setSteps(algorithmSteps);
      setState(prev => ({ ...prev, totalSteps: algorithmSteps.length - 1 }));
      
      // Debug the steps
      console.log('First step:', algorithmSteps[0]);
      console.log('Last step:', algorithmSteps[algorithmSteps.length - 1]);
    }
  }, [state.array, searchTarget]);

  // Play animation
  const handlePlay = useCallback(() => {
    // If we're at the end or no steps exist, regenerate steps and start from beginning
    if (state.currentStep >= state.totalSteps || steps.length === 0) {
      // Regenerate steps for the current algorithm
      if (state.algorithm) {
        let algorithmSteps: AlgorithmStep[] = [];
        
        switch (state.algorithm.id) {
          case 'bubble-sort':
            algorithmSteps = bubbleSort(state.array);
            break;
          case 'selection-sort':
            algorithmSteps = selectionSort(state.array);
            break;
          case 'insertion-sort':
            algorithmSteps = insertionSort(state.array);
            break;
          case 'quick-sort':
            algorithmSteps = quickSort(state.array);
            break;
          case 'merge-sort':
            algorithmSteps = mergeSort(state.array);
            break;
          case 'linear-search':
            algorithmSteps = linearSearch(state.array, searchTarget);
            break;
          case 'binary-search':
            algorithmSteps = binarySearch(state.array, searchTarget);
            break;
          default:
            return;
        }
        
        setSteps(algorithmSteps);
        setState(prev => ({ 
          ...prev, 
          currentStep: 0, 
          totalSteps: algorithmSteps.length - 1,
          isRunning: true 
        }));
      }
    } else {
      // Continue from current position
      setState(prev => ({ ...prev, isRunning: true }));
    }
  }, [state.currentStep, state.totalSteps, state.algorithm, state.array, searchTarget, steps.length]);

  // Pause animation
  const handlePause = useCallback(() => {
    setState(prev => ({ ...prev, isRunning: false }));
  }, []);

  // Reset animation
  const handleReset = useCallback(() => {
    setState(prev => ({ 
      ...prev, 
      currentStep: 0, 
      isRunning: false,
      totalSteps: 0 
    }));
    setSteps([]);
  }, []);

  // Step forward
  const handleStepForward = useCallback(() => {
    if (state.currentStep < state.totalSteps) {
      setState(prev => ({ ...prev, currentStep: prev.currentStep + 1 }));
    }
  }, [state.currentStep, state.totalSteps]);

  // Step backward
  const handleStepBackward = useCallback(() => {
    if (state.currentStep > 0) {
      setState(prev => ({ ...prev, currentStep: prev.currentStep - 1 }));
    }
  }, [state.currentStep]);

  // Change speed
  const handleSpeedChange = useCallback((speed: number) => {
    setState(prev => ({ ...prev, speed }));
  }, []);

  // Restart animation from beginning
  const handleRestart = useCallback(() => {
    if (state.algorithm) {
      // Regenerate steps and start from beginning
      let algorithmSteps: AlgorithmStep[] = [];
      
      switch (state.algorithm.id) {
        case 'bubble-sort':
          algorithmSteps = bubbleSort(state.array);
          break;
        case 'selection-sort':
          algorithmSteps = selectionSort(state.array);
          break;
        case 'insertion-sort':
          algorithmSteps = insertionSort(state.array);
          break;
        case 'quick-sort':
          algorithmSteps = quickSort(state.array);
          break;
        case 'merge-sort':
          algorithmSteps = mergeSort(state.array);
          break;
        case 'linear-search':
          algorithmSteps = linearSearch(state.array, searchTarget);
          break;
        case 'binary-search':
          algorithmSteps = binarySearch(state.array, searchTarget);
          break;
        default:
          return;
      }
      
      setSteps(algorithmSteps);
      setState(prev => ({ 
        ...prev, 
        currentStep: 0, 
        totalSteps: algorithmSteps.length - 1,
        isRunning: false 
      }));
    }
  }, [state.algorithm, state.array, searchTarget]);

  // Auto-play effect
  useEffect(() => {
    if (state.isRunning && state.currentStep < state.totalSteps) {
      const timer = setTimeout(() => {
        setState(prev => ({ ...prev, currentStep: prev.currentStep + 1 }));
      }, 1000 / state.speed);

      return () => clearTimeout(timer);
    } else if (state.currentStep >= state.totalSteps && state.isRunning) {
      // Animation completed, stop running
      setState(prev => ({ ...prev, isRunning: false }));
    }
  }, [state.isRunning, state.currentStep, state.totalSteps, state.speed]);

  // Get current step data
  const currentStepData = steps[state.currentStep] || {
    array: state.array,
    comparisons: [],
    swaps: [],
    description: 'Select an algorithm to start',
    stepNumber: 0
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Algorithm Visualizer
          </h1>
          <p className="text-lg text-gray-600">
            Learn algorithms through interactive visualizations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Algorithm Selection */}
          <div className="lg:col-span-1">
            <AlgorithmSelector
              algorithms={algorithms}
              selectedAlgorithm={state.algorithm}
              onAlgorithmSelect={handleAlgorithmSelect}
            />

            {/* Search Target Input for Search Algorithms */}
            {state.algorithm?.category === 'searching' && (
              <div className="card mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Search Target</h3>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={searchTarget}
                    onChange={(e) => setSearchTarget(Number(e.target.value))}
                    className="input-field flex-1"
                    min="1"
                    max="100"
                  />
                  <button
                    onClick={() => setSearchTarget(Math.floor(Math.random() * 100) + 1)}
                    className="btn-secondary px-3"
                  >
                    Random
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Visualization */}
          <div className="lg:col-span-2">
            {/* Controls */}
            <Controls
              onPlay={handlePlay}
              onPause={handlePause}
              onReset={handleReset}
              onStepForward={handleStepForward}
              onStepBackward={handleStepBackward}
              onSpeedChange={handleSpeedChange}
              onGenerateNewArray={generateNewArray}
              onArraySizeChange={handleArraySizeChange}
              onRestart={handleRestart}
              state={state}
            />

            {/* Current Step Description */}
            <div className="card mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Current Step</h3>
              <p className="text-gray-600">{currentStepData.description}</p>
              
              {/* Algorithm Completion Message */}
              {state.currentStep >= state.totalSteps && state.totalSteps > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-3 bg-green-100 text-green-800 rounded-lg border border-green-300"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🎉</span>
                    <span className="font-medium">Algorithm completed!</span>
                  </div>
                  <p className="text-sm mt-1">
                    Click "Restart" to run the algorithm again, or select a different algorithm.
                  </p>
                </motion.div>
              )}
            </div>

            {/* Array Visualization */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                {state.algorithm ? `${state.algorithm.name} Visualization` : 'Array Visualization'}
              </h3>
              <ArrayVisualization
                array={currentStepData.array}
                comparisons={currentStepData.comparisons}
                swaps={currentStepData.swaps}
                currentStep={state.currentStep}
                totalSteps={state.totalSteps}
              />
            </div>

            {/* Data Structure Visualization */}
            <DataStructureVisualization
              algorithm={state.algorithm}
              currentStep={currentStepData}
              isAnimating={state.isRunning}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
