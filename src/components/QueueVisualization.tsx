import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft } from 'lucide-react';

interface QueueVisualizationProps {
  elements: number[];
  currentOperation?: 'enqueue' | 'dequeue' | null;
  operationValue?: number;
  isAnimating: boolean;
}

const QueueVisualization: React.FC<QueueVisualizationProps> = ({
  elements,
  currentOperation,
  operationValue,
  isAnimating
}) => {
  return (
    <div className="flex flex-col items-center">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Queue Visualization</h3>
      
      {/* Queue Container */}
      <div className="relative w-96 h-20 border-2 border-gray-300 rounded-lg bg-gray-50 flex items-center overflow-hidden">
        <AnimatePresence>
          {elements.map((element, index) => (
            <motion.div
              key={`${element}-${index}`}
              className="w-16 h-12 bg-green-500 text-white flex items-center justify-center font-bold text-sm border border-green-600 mx-1 rounded"
              initial={{ 
                opacity: 0, 
                scale: 0.8,
                x: currentOperation === 'enqueue' ? 50 : -50
              }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                x: 0
              }}
              exit={{ 
                opacity: 0, 
                scale: 0.8,
                x: currentOperation === 'dequeue' ? -50 : 50
              }}
              transition={{ duration: 0.5 }}
            >
              {element}
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* Empty Queue Message */}
        {elements.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-sm">
            Empty Queue
          </div>
        )}
      </div>
      
      {/* Queue Pointers */}
      <div className="mt-4 flex justify-between w-96 text-sm text-gray-600">
        <div className="flex flex-col items-center">
          <div className="w-4 h-4 bg-red-500 rounded-full mb-1"></div>
          <span>Front</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-4 h-4 bg-blue-500 rounded-full mb-1"></div>
          <span>Rear</span>
        </div>
      </div>
      
      {/* Operation Indicator */}
      {currentOperation && (
        <motion.div
          className={`mt-4 p-3 rounded-lg flex items-center gap-2 ${
            currentOperation === 'enqueue' 
              ? 'bg-green-100 text-green-800 border border-green-300' 
              : 'bg-red-100 text-red-800 border border-red-300'
          }`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {currentOperation === 'enqueue' ? (
            <>
              <ArrowRight className="w-4 h-4" />
              <span>Enqueuing {operationValue}</span>
            </>
          ) : (
            <>
              <ArrowLeft className="w-4 h-4" />
              <span>Dequeuing {operationValue}</span>
            </>
          )}
        </motion.div>
      )}
      
      {/* Queue Info */}
      <div className="mt-4 text-center text-sm text-gray-600">
        <div>Size: {elements.length}</div>
        <div>Front: {elements.length > 0 ? elements[0] : 'None'}</div>
        <div>Rear: {elements.length > 0 ? elements[elements.length - 1] : 'None'}</div>
      </div>
    </div>
  );
};

export default QueueVisualization;
