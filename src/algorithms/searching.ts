import { AlgorithmStep } from '../types';

export const linearSearch = (array: number[], target: number): AlgorithmStep[] => {
  const steps: AlgorithmStep[] = [];
  let stepNumber = 0;

  steps.push({
    array: [...array],
    comparisons: [],
    swaps: [],
    description: `Starting Linear Search for target: ${target}`,
    stepNumber: stepNumber++
  });

  for (let i = 0; i < array.length; i++) {
    steps.push({
      array: [...array],
      comparisons: [i],
      swaps: [],
      description: `Checking element at position ${i}: ${array[i]}`,
      stepNumber: stepNumber++
    });

    if (array[i] === target) {
      steps.push({
        array: [...array],
        comparisons: [i],
        swaps: [],
        description: `Target ${target} found at position ${i}!`,
        stepNumber: stepNumber++
      });
      return steps;
    }
  }

  steps.push({
    array: [...array],
    comparisons: [],
    swaps: [],
    description: `Target ${target} not found in the array`,
    stepNumber: stepNumber++
  });

  return steps;
};

export const binarySearch = (array: number[], target: number): AlgorithmStep[] => {
  const steps: AlgorithmStep[] = [];
  let stepNumber = 0;

  // Check if array is sorted
  const isSorted = array.every((val, i) => i === 0 || val >= array[i - 1]);
  if (!isSorted) {
    steps.push({
      array: [...array],
      comparisons: [],
      swaps: [],
      description: 'Warning: Binary Search requires a sorted array. Sorting first...',
      stepNumber: stepNumber++
    });
    array.sort((a, b) => a - b);
    steps.push({
      array: [...array],
      comparisons: [],
      swaps: [],
      description: 'Array sorted for Binary Search',
      stepNumber: stepNumber++
    });
  }

  steps.push({
    array: [...array],
    comparisons: [],
    swaps: [],
    description: `Starting Binary Search for target: ${target}`,
    stepNumber: stepNumber++
  });

  let left = 0;
  let right = array.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    steps.push({
      array: [...array],
      comparisons: [mid],
      swaps: [],
      description: `Checking middle element at position ${mid}: ${array[mid]}`,
      stepNumber: stepNumber++
    });

    if (array[mid] === target) {
      steps.push({
        array: [...array],
        comparisons: [mid],
        swaps: [],
        description: `Target ${target} found at position ${mid}!`,
        stepNumber: stepNumber++
      });
      return steps;
    } else if (array[mid] < target) {
      steps.push({
        array: [...array],
        comparisons: [mid],
        swaps: [],
        description: `Target ${target} is greater than ${array[mid]}, searching right half`,
        stepNumber: stepNumber++
      });
      left = mid + 1;
    } else {
      steps.push({
        array: [...array],
        comparisons: [mid],
        swaps: [],
        description: `Target ${target} is less than ${array[mid]}, searching left half`,
        stepNumber: stepNumber++
      });
      right = mid - 1;
    }
  }

  steps.push({
    array: [...array],
    comparisons: [],
    swaps: [],
    description: `Target ${target} not found in the array`,
    stepNumber: stepNumber++
  });

  return steps;
};
