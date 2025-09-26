import React from 'react';
import { motion } from 'framer-motion';

interface TreeNode {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
  isHighlighted?: boolean;
  isVisited?: boolean;
  isCurrent?: boolean;
}

interface TreeVisualizationProps {
  root: TreeNode | null;
  currentOperation?: 'insert' | 'delete' | 'search' | 'traverse' | null;
  operationValue?: number;
  isAnimating: boolean;
}

const TreeNodeComponent: React.FC<{
  node: TreeNode;
  level: number;
  position: number;
  onNodeClick?: (node: TreeNode) => void;
}> = ({ node, level, position, onNodeClick }) => {
  const nodeClass = `w-12 h-12 rounded-full border-2 flex items-center justify-center text-xs font-bold ${
    node.isCurrent
      ? 'bg-yellow-400 text-yellow-900 border-yellow-600'
      : node.isVisited
      ? 'bg-green-400 text-green-900 border-green-600'
      : node.isHighlighted
      ? 'bg-blue-400 text-white border-blue-600'
      : 'bg-gray-200 text-gray-800 border-gray-400'
  }`;

  return (
    <div className="flex flex-col items-center">
      <motion.div
        className={nodeClass}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: level * 0.1 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => onNodeClick?.(node)}
      >
        {node.value}
      </motion.div>
      
      {/* Children */}
      <div className="flex gap-8 mt-4">
        {node.left && (
          <div className="flex flex-col items-center">
            <div className="w-px h-4 bg-gray-400"></div>
            <TreeNodeComponent
              node={node.left}
              level={level + 1}
              position={position - 1}
              onNodeClick={onNodeClick}
            />
          </div>
        )}
        {node.right && (
          <div className="flex flex-col items-center">
            <div className="w-px h-4 bg-gray-400"></div>
            <TreeNodeComponent
              node={node.right}
              level={level + 1}
              position={position + 1}
              onNodeClick={onNodeClick}
            />
          </div>
        )}
      </div>
    </div>
  );
};

const TreeVisualization: React.FC<TreeVisualizationProps> = ({
  root,
  currentOperation,
  operationValue,
  isAnimating
}) => {
  if (!root) {
    return (
      <div className="flex flex-col items-center">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Tree Visualization</h3>
        <div className="text-gray-400 text-center">
          <div className="text-2xl mb-2">🌳</div>
          <div>Empty Tree</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Binary Tree Visualization</h3>
      
      {/* Tree Display */}
      <div className="overflow-x-auto">
        <TreeNodeComponent
          node={root}
          level={0}
          position={0}
        />
      </div>
      
      {/* Operation Indicator */}
      {currentOperation && (
        <motion.div
          className={`mt-6 p-3 rounded-lg flex items-center gap-2 ${
            currentOperation === 'insert' 
              ? 'bg-green-100 text-green-800 border border-green-300'
              : currentOperation === 'delete'
              ? 'bg-red-100 text-red-800 border border-red-300'
              : currentOperation === 'search'
              ? 'bg-yellow-100 text-yellow-800 border border-yellow-300'
              : 'bg-blue-100 text-blue-800 border border-blue-300'
          }`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {currentOperation === 'insert' ? (
            <span>Inserting {operationValue}</span>
          ) : currentOperation === 'delete' ? (
            <span>Deleting {operationValue}</span>
          ) : currentOperation === 'search' ? (
            <span>Searching for {operationValue}</span>
          ) : (
            <span>Traversing tree</span>
          )}
        </motion.div>
      )}
      
      {/* Tree Info */}
      <div className="mt-4 text-center text-sm text-gray-600">
        <div>Height: {getTreeHeight(root)}</div>
        <div>Nodes: {countNodes(root)}</div>
        <div>Root: {root.value}</div>
      </div>
    </div>
  );
};

// Helper functions
const getTreeHeight = (node: TreeNode | null): number => {
  if (!node) return 0;
  return 1 + Math.max(getTreeHeight(node.left), getTreeHeight(node.right));
};

const countNodes = (node: TreeNode | null): number => {
  if (!node) return 0;
  return 1 + countNodes(node.left) + countNodes(node.right);
};

export default TreeVisualization;
