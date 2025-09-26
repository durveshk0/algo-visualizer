import React from 'react';
import { motion } from 'framer-motion';

interface GraphNode {
  id: string;
  value: number;
  x: number;
  y: number;
  status: 'normal' | 'visited' | 'current' | 'path' | 'start' | 'end';
}

interface GraphEdge {
  from: string;
  to: string;
  weight?: number;
  status: 'normal' | 'visited' | 'current' | 'path';
}

interface GraphVisualizationProps {
  nodes: GraphNode[];
  edges: GraphEdge[];
  currentOperation?: 'dfs' | 'bfs' | 'dijkstra' | 'shortest-path' | null;
  operationValue?: number;
  isAnimating: boolean;
}

const GraphVisualization: React.FC<GraphVisualizationProps> = ({
  nodes,
  edges,
  currentOperation,
  operationValue,
  isAnimating
}) => {
  const getNodeColor = (status: GraphNode['status']) => {
    switch (status) {
      case 'start':
        return 'bg-green-500 text-white border-green-600';
      case 'end':
        return 'bg-red-500 text-white border-red-600';
      case 'current':
        return 'bg-yellow-500 text-yellow-900 border-yellow-600';
      case 'visited':
        return 'bg-blue-500 text-white border-blue-600';
      case 'path':
        return 'bg-purple-500 text-white border-purple-600';
      default:
        return 'bg-gray-200 text-gray-800 border-gray-400';
    }
  };

  const getEdgeColor = (status: GraphEdge['status']) => {
    switch (status) {
      case 'current':
        return 'stroke-yellow-500';
      case 'visited':
        return 'stroke-blue-500';
      case 'path':
        return 'stroke-purple-500';
      default:
        return 'stroke-gray-400';
    }
  };

  return (
    <div className="flex flex-col items-center">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Graph Visualization</h3>
      
      {/* Graph Canvas */}
      <div className="relative w-96 h-96 border-2 border-gray-300 rounded-lg bg-gray-50 overflow-hidden">
        {/* Edges */}
        <svg className="absolute inset-0 w-full h-full">
          {edges.map((edge, index) => {
            const fromNode = nodes.find(n => n.id === edge.from);
            const toNode = nodes.find(n => n.id === edge.to);
            
            if (!fromNode || !toNode) return null;
            
            return (
              <motion.line
                key={index}
                x1={fromNode.x}
                y1={fromNode.y}
                x2={toNode.x}
                y2={toNode.y}
                strokeWidth="2"
                className={getEdgeColor(edge.status)}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              />
            );
          })}
        </svg>
        
        {/* Nodes */}
        {nodes.map((node) => (
          <motion.div
            key={node.id}
            className={`absolute w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold cursor-pointer ${getNodeColor(node.status)}`}
            style={{
              left: node.x - 16,
              top: node.y - 16,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.2 }}
          >
            {node.value}
          </motion.div>
        ))}
        
        {/* Edge Weights */}
        {edges.map((edge, index) => {
          const fromNode = nodes.find(n => n.id === edge.from);
          const toNode = nodes.find(n => n.id === edge.to);
          
          if (!fromNode || !toNode || !edge.weight) return null;
          
          const midX = (fromNode.x + toNode.x) / 2;
          const midY = (fromNode.y + toNode.y) / 2;
          
          return (
            <motion.div
              key={`weight-${index}`}
              className="absolute w-6 h-6 bg-white border border-gray-300 rounded-full flex items-center justify-center text-xs font-bold text-gray-700"
              style={{
                left: midX - 12,
                top: midY - 12,
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
            >
              {edge.weight}
            </motion.div>
          );
        })}
      </div>
      
      {/* Operation Indicator */}
      {currentOperation && (
        <motion.div
          className={`mt-4 p-3 rounded-lg flex items-center gap-2 ${
            currentOperation === 'dfs' 
              ? 'bg-blue-100 text-blue-800 border border-blue-300'
              : currentOperation === 'bfs'
              ? 'bg-green-100 text-green-800 border border-green-300'
              : currentOperation === 'dijkstra'
              ? 'bg-purple-100 text-purple-800 border border-purple-300'
              : 'bg-yellow-100 text-yellow-800 border border-yellow-300'
          }`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {currentOperation === 'dfs' ? (
            <span>Depth-First Search</span>
          ) : currentOperation === 'bfs' ? (
            <span>Breadth-First Search</span>
          ) : currentOperation === 'dijkstra' ? (
            <span>Dijkstra's Algorithm</span>
          ) : (
            <span>Finding Shortest Path</span>
          )}
        </motion.div>
      )}
      
      {/* Graph Info */}
      <div className="mt-4 text-center text-sm text-gray-600">
        <div>Nodes: {nodes.length}</div>
        <div>Edges: {edges.length}</div>
        <div>Density: {edges.length > 0 ? ((edges.length * 2) / (nodes.length * (nodes.length - 1)) * 100).toFixed(1) : 0}%</div>
      </div>
      
      {/* Legend */}
      <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-gray-200 rounded-full border border-gray-400"></div>
          <span>Normal</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-blue-500 rounded-full border border-blue-600"></div>
          <span>Visited</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-yellow-500 rounded-full border border-yellow-600"></div>
          <span>Current</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-purple-500 rounded-full border border-purple-600"></div>
          <span>Path</span>
        </div>
      </div>
    </div>
  );
};

export default GraphVisualization;
