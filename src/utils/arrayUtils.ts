export const generateRandomArray = (size: number, min: number = 1, max: number = 100): number[] => {
  return Array.from({ length: size }, () => Math.floor(Math.random() * (max - min + 1)) + min);
};

export const generateSortedArray = (size: number, min: number = 1, max: number = 100): number[] => {
  return generateRandomArray(size, min, max).sort((a, b) => a - b);
};

export const generateReverseSortedArray = (size: number, min: number = 1, max: number = 100): number[] => {
  return generateRandomArray(size, min, max).sort((a, b) => b - a);
};

export const generateNearlySortedArray = (size: number, min: number = 1, max: number = 100, swapCount: number = 5): number[] => {
  const sorted = generateSortedArray(size, min, max);
  for (let i = 0; i < swapCount; i++) {
    const idx1 = Math.floor(Math.random() * size);
    const idx2 = Math.floor(Math.random() * size);
    [sorted[idx1], sorted[idx2]] = [sorted[idx2], sorted[idx1]];
  }
  return sorted;
};

export const generateArrayWithDuplicates = (size: number, min: number = 1, max: number = 50): number[] => {
  const range = max - min + 1;
  if (size > range * 2) {
    // If size is much larger than range, we'll have many duplicates
    return Array.from({ length: size }, () => Math.floor(Math.random() * range) + min);
  }
  return generateRandomArray(size, min, max);
};

export const swap = (array: number[], i: number, j: number): number[] => {
  const newArray = [...array];
  [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  return newArray;
};

export const isSorted = (array: number[]): boolean => {
  for (let i = 1; i < array.length; i++) {
    if (array[i] < array[i - 1]) return false;
  }
  return true;
};

export const getArrayStats = (array: number[]) => {
  const min = Math.min(...array);
  const max = Math.max(...array);
  const sum = array.reduce((acc, val) => acc + val, 0);
  const avg = sum / array.length;
  const sorted = [...array].sort((a, b) => a - b);
  const median = sorted.length % 2 === 0 
    ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
    : sorted[Math.floor(sorted.length / 2)];

  return { min, max, sum, avg, median };
};
