import { AlgorithmStep } from '../types';

export const bubbleSort = (array: number[]): AlgorithmStep[] => {
  const steps: AlgorithmStep[] = [];
  const arr = [...array];
  const n = arr.length;
  let stepNumber = 0;

  steps.push({
    array: [...arr],
    comparisons: [],
    swaps: [],
    description: 'Starting Bubble Sort',
    stepNumber: stepNumber++
  });

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({
        array: [...arr],
        comparisons: [j, j + 1],
        swaps: [],
        description: `Comparing elements at positions ${j} and ${j + 1}`,
        stepNumber: stepNumber++
      });

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        steps.push({
          array: [...arr],
          comparisons: [j, j + 1],
          swaps: [j, j + 1],
          description: `Swapping elements at positions ${j} and ${j + 1}`,
          stepNumber: stepNumber++
        });
      }
    }
  }

  steps.push({
    array: [...arr],
    comparisons: [],
    swaps: [],
    description: 'Bubble Sort completed!',
    stepNumber: stepNumber++
  });

  return steps;
};

export const selectionSort = (array: number[]): AlgorithmStep[] => {
  const steps: AlgorithmStep[] = [];
  const arr = [...array];
  const n = arr.length;
  let stepNumber = 0;

  steps.push({
    array: [...arr],
    comparisons: [],
    swaps: [],
    description: 'Starting Selection Sort',
    stepNumber: stepNumber++
  });

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    
    for (let j = i + 1; j < n; j++) {
      steps.push({
        array: [...arr],
        comparisons: [minIndex, j],
        swaps: [],
        description: `Comparing element at position ${j} with current minimum at position ${minIndex}`,
        stepNumber: stepNumber++
      });

      if (arr[j] < arr[minIndex]) {
        minIndex = j;
        steps.push({
          array: [...arr],
          comparisons: [minIndex, j],
          swaps: [],
          description: `New minimum found at position ${j}`,
          stepNumber: stepNumber++
        });
      }
    }

    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
      steps.push({
        array: [...arr],
        comparisons: [i, minIndex],
        swaps: [i, minIndex],
        description: `Swapping element at position ${i} with minimum element at position ${minIndex}`,
        stepNumber: stepNumber++
      });
    }
  }

  steps.push({
    array: [...arr],
    comparisons: [],
    swaps: [],
    description: 'Selection Sort completed!',
    stepNumber: stepNumber++
  });

  return steps;
};

export const insertionSort = (array: number[]): AlgorithmStep[] => {
  const steps: AlgorithmStep[] = [];
  const arr = [...array];
  const n = arr.length;
  let stepNumber = 0;

  steps.push({
    array: [...arr],
    comparisons: [],
    swaps: [],
    description: 'Starting Insertion Sort',
    stepNumber: stepNumber++
  });

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    steps.push({
      array: [...arr],
      comparisons: [i],
      swaps: [],
      description: `Selecting element ${key} at position ${i} to insert`,
      stepNumber: stepNumber++
    });

    while (j >= 0 && arr[j] > key) {
      steps.push({
        array: [...arr],
        comparisons: [j, i],
        swaps: [],
        description: `Comparing ${arr[j]} with ${key}`,
        stepNumber: stepNumber++
      });

      arr[j + 1] = arr[j];
      j--;

      steps.push({
        array: [...arr],
        comparisons: [j + 1, i],
        swaps: [j + 1],
        description: `Shifting element ${arr[j + 1]} to the right`,
        stepNumber: stepNumber++
      });
    }

    arr[j + 1] = key;
    steps.push({
      array: [...arr],
      comparisons: [j + 1],
      swaps: [j + 1],
      description: `Inserting ${key} at position ${j + 1}`,
      stepNumber: stepNumber++
    });
  }

  steps.push({
    array: [...arr],
    comparisons: [],
    swaps: [],
    description: 'Insertion Sort completed!',
    stepNumber: stepNumber++
  });

  return steps;
};

export const quickSort = (array: number[]): AlgorithmStep[] => {
  const steps: AlgorithmStep[] = [];
  let stepNumber = 0;

  const partition = (arr: number[], low: number, high: number): number => {
    const pivot = arr[high];
    let i = low - 1;

    steps.push({
      array: [...arr],
      comparisons: [high],
      swaps: [],
      description: `Selecting pivot: ${pivot} at position ${high}`,
      stepNumber: stepNumber++
    });

    for (let j = low; j < high; j++) {
      steps.push({
        array: [...arr],
        comparisons: [j, high],
        swaps: [],
        description: `Comparing element ${arr[j]} with pivot ${pivot}`,
        stepNumber: stepNumber++
      });

      if (arr[j] <= pivot) {
        i++;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          steps.push({
            array: [...arr],
            comparisons: [i, j],
            swaps: [i, j],
            description: `Swapping elements at positions ${i} and ${j}`,
            stepNumber: stepNumber++
          });
        }
      }
    }

    if (i + 1 !== high) {
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      steps.push({
        array: [...arr],
        comparisons: [i + 1, high],
        swaps: [i + 1, high],
        description: `Placing pivot ${pivot} at its final position ${i + 1}`,
        stepNumber: stepNumber++
      });
    }

    return i + 1;
  };

  const quickSortHelper = (arr: number[], low: number, high: number) => {
    if (low < high) {
      const pivotIndex = partition(arr, low, high);
      quickSortHelper(arr, low, pivotIndex - 1);
      quickSortHelper(arr, pivotIndex + 1, high);
    }
  };

  steps.push({
    array: [...array],
    comparisons: [],
    swaps: [],
    description: 'Starting Quick Sort',
    stepNumber: stepNumber++
  });

  quickSortHelper([...array], 0, array.length - 1);

  steps.push({
    array: [...array],
    comparisons: [],
    swaps: [],
    description: 'Quick Sort completed!',
    stepNumber: stepNumber++
  });

  return steps;
};

export const mergeSort = (array: number[]): AlgorithmStep[] => {
  const steps: AlgorithmStep[] = [];
  let stepNumber = 0;

  const merge = (left: number[], right: number[], startIndex: number): number[] => {
    const result: number[] = [];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
      steps.push({
        array: [...array],
        comparisons: [startIndex + i, startIndex + left.length + j],
        swaps: [],
        description: `Comparing ${left[i]} from left subarray with ${right[j]} from right subarray`,
        stepNumber: stepNumber++
      });

      if (left[i] <= right[j]) {
        result.push(left[i]);
        i++;
      } else {
        result.push(right[j]);
        j++;
      }
    }

    while (i < left.length) {
      result.push(left[i]);
      i++;
    }

    while (j < right.length) {
      result.push(right[j]);
      j++;
    }

    return result;
  };

  const mergeSortHelper = (arr: number[], startIndex: number = 0): number[] => {
    if (arr.length <= 1) {
      return arr;
    }

    const mid = Math.floor(arr.length / 2);
    const left = arr.slice(0, mid);
    const right = arr.slice(mid);

    steps.push({
      array: [...array],
      comparisons: [],
      swaps: [],
      description: `Dividing array into left [${left.join(', ')}] and right [${right.join(', ')}] subarrays`,
      stepNumber: stepNumber++
    });

    const sortedLeft = mergeSortHelper(left, startIndex);
    const sortedRight = mergeSortHelper(right, startIndex + mid);

    const merged = merge(sortedLeft, sortedRight, startIndex);

    // Update the original array with merged result
    for (let i = 0; i < merged.length; i++) {
      array[startIndex + i] = merged[i];
    }

    steps.push({
      array: [...array],
      comparisons: [],
      swaps: [],
      description: `Merged subarrays: [${merged.join(', ')}]`,
      stepNumber: stepNumber++
    });

    return merged;
  };

  steps.push({
    array: [...array],
    comparisons: [],
    swaps: [],
    description: 'Starting Merge Sort',
    stepNumber: stepNumber++
  });

  mergeSortHelper([...array]);

  steps.push({
    array: [...array],
    comparisons: [],
    swaps: [],
    description: 'Merge Sort completed!',
    stepNumber: stepNumber++
  });

  return steps;
};
