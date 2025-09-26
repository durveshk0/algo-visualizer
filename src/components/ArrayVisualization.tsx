import React from 'react';
import { motion } from 'framer-motion';
import { ArrayElement } from '../types';

interface ArrayVisualizationProps {
  array: number[];
  comparisons: number[];
  swaps: number[];
  currentStep: number;
  totalSteps: number;
}

const ArrayVisualization: React.FC<ArrayVisualizationProps> = ({
  array,
  comparisons,
  swaps,
  currentStep,
  totalSteps
}) => {
  const getElementStatus = (index: number): ArrayElement['status'] => {
    if (swaps.includes(index)) return 'swapping';
    if (comparisons.includes(index)) return 'comparing';
    return 'normal';
  };

  const getElementColor = (status: ArrayElement['status']) => {
    switch (status) {
      case 'comparing':
        return 'bg-yellow-400 text-yellow-900';
      case 'swapping':
        return 'bg-red-400 text-red-900';
      case 'sorted':
        return 'bg-green-400 text-green-900';
      case 'pivot':
        return 'bg-purple-400 text-purple-900';
      case 'current':
        return 'bg-blue-400 text-blue-900';
      default:
        return 'bg-gray-200 text-gray-700';
    }
  };

  const maxValue = Math.max(...array);
  const minValue = Math.min(...array);
  const range = maxValue - minValue;

  return (
    <div className="w-full">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Step {currentStep} of {totalSteps}</span>
          <span>{Math.round((currentStep / totalSteps) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-primary-500 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Array Visualization */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {array.map((value, index) => {
          const status = getElementStatus(index);
          const height = range > 0 ? ((value - minValue) / range) * 200 + 40 : 40;
          
          return (
            <motion.div
              key={index}
              className={`relative flex flex-col items-center justify-end min-w-[40px] rounded-lg shadow-md transition-all duration-300 ${getElementColor(status)}`}
              style={{ height: `${height}px` }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-xs font-bold mb-1">{value}</div>
              <div className="text-xs text-gray-600">{index}</div>
              
              {/* Status indicator */}
              {status !== 'normal' && (
                <motion.div
                  className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-white border-2 border-current"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.2 }}
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Array as Bars */}
      <div className="flex flex-wrap justify-center gap-1 mb-6">
        {array.map((value, index) => {
          const status = getElementStatus(index);
          const height = range > 0 ? ((value - minValue) / range) * 150 + 20 : 20;
          
          return (
            <motion.div
              key={index}
              className={`relative min-w-[30px] rounded-t-lg shadow-sm transition-all duration-300 ${getElementColor(status)}`}
              style={{ height: `${height}px` }}
              initial={{ height: 0 }}
              animate={{ height: `${height}px` }}
              transition={{ duration: 0.5, delay: index * 0.02 }}
            >
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-600">
                {value}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-200 rounded"></div>
          <span>Normal</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-400 rounded"></div>
          <span>Comparing</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-400 rounded"></div>
          <span>Swapping</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-400 rounded"></div>
          <span>Sorted</span>
        </div>
      </div>
    </div>
  );
};

export default ArrayVisualization;
