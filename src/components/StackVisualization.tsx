import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowUp } from 'lucide-react';

interface StackVisualizationProps {
  elements: number[];
  currentOperation?: 'push' | 'pop' | null;
  operationValue?: number;
  isAnimating: boolean;
}

const StackVisualization: React.FC<StackVisualizationProps> = ({
  elements,
  currentOperation,
  operationValue,
  isAnimating
}) => {
  return (
    <div className="flex flex-col items-center">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Stack Visualization</h3>
      
      {/* Stack Container */}
      <div className="relative w-32 h-64 border-2 border-gray-300 rounded-lg bg-gray-50 flex flex-col-reverse overflow-hidden">
        <AnimatePresence>
          {elements.map((element, index) => (
            <motion.div
              key={`${element}-${index}`}
              className="w-full h-8 bg-blue-500 text-white flex items-center justify-center font-bold text-sm border border-blue-600"
              initial={{ 
                opacity: 0, 
                scale: 0.8,
                y: currentOperation === 'push' ? -20 : 0
              }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                y: 0
              }}
              exit={{ 
                opacity: 0, 
                scale: 0.8,
                y: currentOperation === 'pop' ? 20 : 0
              }}
              transition={{ duration: 0.5 }}
            >
              {element}
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* Empty Stack Message */}
        {elements.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-sm">
            Empty Stack
          </div>
        )}
      </div>
      
      {/* Stack Pointer */}
      <div className="mt-2 text-sm text-gray-600">
        Top: {elements.length > 0 ? elements[elements.length - 1] : 'None'}
      </div>
      
      {/* Operation Indicator */}
      {currentOperation && (
        <motion.div
          className={`mt-4 p-3 rounded-lg flex items-center gap-2 ${
            currentOperation === 'push' 
              ? 'bg-green-100 text-green-800 border border-green-300' 
              : 'bg-red-100 text-red-800 border border-red-300'
          }`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {currentOperation === 'push' ? (
            <>
              <ArrowDown className="w-4 h-4" />
              <span>Pushing {operationValue}</span>
            </>
          ) : (
            <>
              <ArrowUp className="w-4 h-4" />
              <span>Popping {operationValue}</span>
            </>
          )}
        </motion.div>
      )}
      
      {/* Stack Info */}
      <div className="mt-4 text-center text-sm text-gray-600">
        <div>Size: {elements.length}</div>
        <div>Capacity: 8</div>
      </div>
    </div>
  );
};

export default StackVisualization;
