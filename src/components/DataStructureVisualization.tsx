import React from 'react';
import { motion } from 'framer-motion';
import StackVisualization from './StackVisualization';
import QueueVisualization from './QueueVisualization';
import LinkedListVisualization from './LinkedListVisualization';
import TreeVisualization from './TreeVisualization';
import GraphVisualization from './GraphVisualization';
import { AlgorithmInfo } from '../types';

interface DataStructureVisualizationProps {
  algorithm: AlgorithmInfo | null;
  currentStep: any;
  isAnimating: boolean;
}

const DataStructureVisualization: React.FC<DataStructureVisualizationProps> = ({
  algorithm,
  currentStep,
  isAnimating
}) => {
  if (!algorithm) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Data Structure Visualization</h3>
        <div className="text-center text-gray-500 py-8">
          <div className="text-4xl mb-4">📊</div>
          <p>Select an algorithm to see its data structure visualization</p>
        </div>
      </div>
    );
  }

  // Generate sample data for different data structures
  const generateStackData = () => {
    const elements = [5, 2, 8, 1, 9, 3];
    return {
      elements: elements.slice(0, Math.min(6, elements.length)),
      currentOperation: isAnimating ? ('push' as const) : null,
      operationValue: 7,
      isAnimating
    };
  };

  const generateQueueData = () => {
    const elements = [3, 7, 1, 4, 9, 2];
    return {
      elements: elements.slice(0, Math.min(6, elements.length)),
      currentOperation: isAnimating ? ('enqueue' as const) : null,
      operationValue: 6,
      isAnimating
    };
  };

  const generateLinkedListData = () => {
    const baseNodes = [3, 7, 1, 4, 9, 2].map((value, index) => ({
      value,
      next: index < 5 ? index + 1 : null,
      isHighlighted: false,
      isNew: false,
      isDeleted: false
    }));

    // Highlight specific node during animation by creating new objects
    if (isAnimating) {
      const animatedNodes = baseNodes.map((node, index) => 
        index === 2 ? { ...node, isHighlighted: true } : node
      );
      return {
        nodes: animatedNodes,
        currentOperation: 'search' as const,
        operationValue: 1,
        operationIndex: 2,
        isAnimating
      };
    }

    return {
      nodes: baseNodes,
      currentOperation: null,
      operationValue: 1,
      operationIndex: 2,
      isAnimating
    };
  };

  const generateTreeData = () => {
    const createNode = (value: number, left: any = null, right: any = null) => ({
      value,
      left,
      right,
      isHighlighted: false,
      isVisited: false,
      isCurrent: false
    });

    const root = createNode(5,
      createNode(3, createNode(1), createNode(4)),
      createNode(8, createNode(7), createNode(9))
    );

    // Highlight current node during animation by creating a new object
    if (isAnimating) {
      const animatedRoot = { ...root, isCurrent: true };
      return {
        root: animatedRoot,
        currentOperation: 'traverse' as const,
        operationValue: 7,
        isAnimating
      };
    }

    return {
      root,
      currentOperation: null,
      operationValue: 7,
      isAnimating
    };
  };

  const generateGraphData = () => {
    const nodes = [
      { id: 'A', value: 1, x: 50, y: 50, status: 'normal' as const },
      { id: 'B', value: 2, x: 150, y: 50, status: 'normal' as const },
      { id: 'C', value: 3, x: 250, y: 50, status: 'normal' as const },
      { id: 'D', value: 4, x: 50, y: 150, status: 'normal' as const },
      { id: 'E', value: 5, x: 150, y: 150, status: 'normal' as const },
      { id: 'F', value: 6, x: 250, y: 150, status: 'normal' as const }
    ];

    const edges = [
      { from: 'A', to: 'B', weight: 4, status: 'normal' as const },
      { from: 'A', to: 'D', weight: 2, status: 'normal' as const },
      { from: 'B', to: 'C', weight: 3, status: 'normal' as const },
      { from: 'B', to: 'E', weight: 5, status: 'normal' as const },
      { from: 'C', to: 'F', weight: 1, status: 'normal' as const },
      { from: 'D', to: 'E', weight: 6, status: 'normal' as const },
      { from: 'E', to: 'F', weight: 2, status: 'normal' as const }
    ];

    // Highlight current operation during animation by creating new objects
    if (isAnimating) {
      const animatedNodes = nodes.map((node, index) => 
        index === 0 ? { ...node, status: 'current' as const } : node
      );
      const animatedEdges = edges.map((edge, index) => 
        index === 0 ? { ...edge, status: 'current' as const } : edge
      );
      
      return {
        nodes: animatedNodes,
        edges: animatedEdges,
        currentOperation: 'dfs' as const,
        operationValue: 1,
        isAnimating
      };
    }

    return {
      nodes,
      edges,
      currentOperation: null,
      operationValue: 1,
      isAnimating
    };
  };

  // Determine which visualization to show based on algorithm
  const getVisualization = () => {
    const category = algorithm.category;
    const name = algorithm.name.toLowerCase();

    if (category === 'sorting') {
      if (name.includes('quick') || name.includes('merge')) {
        // These algorithms can be visualized with trees
        return <TreeVisualization {...generateTreeData()} />;
      }
      // Other sorting algorithms use arrays (already shown)
      return null;
    }

    if (category === 'searching') {
      if (name.includes('binary')) {
        // Binary search uses a tree-like structure
        return <TreeVisualization {...generateTreeData()} />;
      }
      // Linear search uses arrays (already shown)
      return null;
    }

    if (category === 'graph') {
      if (name.includes('dfs') || name.includes('depth')) {
        return <GraphVisualization {...generateGraphData()} />;
      }
      if (name.includes('bfs') || name.includes('breadth')) {
        return <GraphVisualization {...generateGraphData()} />;
      }
      if (name.includes('dijkstra')) {
        return <GraphVisualization {...generateGraphData()} />;
      }
    }

    // Default data structure visualizations for educational purposes
    if (name.includes('stack') || name.includes('push') || name.includes('pop')) {
      return <StackVisualization {...generateStackData()} />;
    }

    if (name.includes('queue') || name.includes('enqueue') || name.includes('dequeue')) {
      return <QueueVisualization {...generateQueueData()} />;
    }

    if (name.includes('linked') || name.includes('list')) {
      return <LinkedListVisualization {...generateLinkedListData()} />;
    }

    return null;
  };

  const visualization = getVisualization();

  if (!visualization) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Data Structure Visualization</h3>
        <div className="text-center text-gray-500 py-8">
          <div className="text-4xl mb-4">📊</div>
          <p>This algorithm primarily uses arrays</p>
          <p className="text-sm mt-2">Array visualization is shown above</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {visualization}
    </motion.div>
  );
};

export default DataStructureVisualization;
