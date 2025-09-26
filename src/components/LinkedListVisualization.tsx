import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Plus, Minus } from 'lucide-react';

interface LinkedListNode {
  value: number;
  next: number | null;
  isHighlighted?: boolean;
  isNew?: boolean;
  isDeleted?: boolean;
}

interface LinkedListVisualizationProps {
  nodes: LinkedListNode[];
  currentOperation?: 'insert' | 'delete' | 'search' | null;
  operationValue?: number;
  operationIndex?: number;
  isAnimating: boolean;
}

const LinkedListVisualization: React.FC<LinkedListVisualizationProps> = ({
  nodes,
  currentOperation,
  operationValue,
  operationIndex,
  isAnimating
}) => {
  return (
    <div className="flex flex-col items-center">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Linked List Visualization</h3>
      
      {/* Linked List Display */}
      <div className="flex items-center gap-2 mb-6">
        {nodes.map((node, index) => (
          <React.Fragment key={index}>
            <motion.div
              className={`w-16 h-16 rounded-lg border-2 flex flex-col items-center justify-center text-sm font-bold ${
                node.isHighlighted 
                  ? 'bg-yellow-400 text-yellow-900 border-yellow-600' 
                  : node.isNew
                  ? 'bg-green-400 text-green-900 border-green-600'
                  : node.isDeleted
                  ? 'bg-red-400 text-red-900 border-red-600'
                  : 'bg-blue-400 text-white border-blue-600'
              }`}
              initial={{ 
                opacity: 0, 
                scale: 0.8,
                x: node.isNew ? 50 : node.isDeleted ? -50 : 0
              }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                x: 0
              }}
              exit={{ 
                opacity: 0, 
                scale: 0.8,
                x: node.isDeleted ? -50 : 50
              }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-xs text-center">
                <div className="font-bold">{node.value}</div>
                <div className="text-xs opacity-75">Node {index}</div>
              </div>
            </motion.div>
            
            {/* Arrow to next node */}
            {index < nodes.length - 1 && (
              <motion.div
                className="flex items-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <ArrowRight className="w-6 h-6 text-gray-400" />
                {node.next !== null && (
                  <div className="text-xs text-gray-500 ml-1">→</div>
                )}
              </motion.div>
            )}
          </React.Fragment>
        ))}
        
        {/* Null pointer */}
        <motion.div
          className="text-gray-400 text-sm font-mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          NULL
        </motion.div>
      </div>
      
      {/* Operation Indicator */}
      {currentOperation && (
        <motion.div
          className={`p-3 rounded-lg flex items-center gap-2 ${
            currentOperation === 'insert' 
              ? 'bg-green-100 text-green-800 border border-green-300'
              : currentOperation === 'delete'
              ? 'bg-red-100 text-red-800 border border-red-300'
              : 'bg-yellow-100 text-yellow-800 border border-yellow-300'
          }`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {currentOperation === 'insert' ? (
            <>
              <Plus className="w-4 h-4" />
              <span>Inserting {operationValue} at position {operationIndex}</span>
            </>
          ) : currentOperation === 'delete' ? (
            <>
              <Minus className="w-4 h-4" />
              <span>Deleting node at position {operationIndex}</span>
            </>
          ) : (
            <>
              <span>Searching for {operationValue}</span>
            </>
          )}
        </motion.div>
      )}
      
      {/* Linked List Info */}
      <div className="mt-4 text-center text-sm text-gray-600">
        <div>Length: {nodes.length}</div>
        <div>Head: {nodes.length > 0 ? nodes[0].value : 'None'}</div>
        <div>Tail: {nodes.length > 0 ? nodes[nodes.length - 1].value : 'None'}</div>
      </div>
    </div>
  );
};

export default LinkedListVisualization;
