import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlgorithmInfo } from '../types';

interface AlgorithmSelectorProps {
  algorithms: AlgorithmInfo[];
  selectedAlgorithm: AlgorithmInfo | null;
  onAlgorithmSelect: (algorithm: AlgorithmInfo) => void;
}

const AlgorithmSelector: React.FC<AlgorithmSelectorProps> = ({
  algorithms,
  selectedAlgorithm,
  onAlgorithmSelect
}) => {
  const [expandedCategory, setExpandedCategory] = useState<string>('sorting');

  const categories = {
    sorting: algorithms.filter(alg => alg.category === 'sorting'),
    searching: algorithms.filter(alg => alg.category === 'searching'),
    graph: algorithms.filter(alg => alg.category === 'graph')
  };

  return (
    <div className="card mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Select Algorithm</h2>
      
      <div className="space-y-4">
        {Object.entries(categories).map(([categoryKey, categoryAlgorithms]) => (
          <div key={categoryKey} className="border border-gray-200 rounded-lg">
            <button
              onClick={() => setExpandedCategory(expandedCategory === categoryKey ? '' : categoryKey)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50"
            >
              <h3 className="font-semibold text-gray-800 capitalize">{categoryKey} Algorithms</h3>
              <span className="text-gray-500">{expandedCategory === categoryKey ? '▼' : '▶'}</span>
            </button>

            {expandedCategory === categoryKey && (
              <div className="p-4 pt-0 space-y-3">
                {categoryAlgorithms.map((algorithm) => (
                  <div
                    key={algorithm.id}
                    className={`p-3 rounded-lg border ${
                      selectedAlgorithm?.id === algorithm.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-800">{algorithm.name}</h4>
                        <p className="text-sm text-gray-600 mt-1">{algorithm.description}</p>
                        <div className="flex gap-4 mt-2 text-xs text-gray-500">
                          <span>Best: {algorithm.timeComplexity.best}</span>
                          <span>Worst: {algorithm.timeComplexity.worst}</span>
                        </div>
                      </div>
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onAlgorithmSelect(algorithm)}
                        className={`btn-primary ${
                          selectedAlgorithm?.id === algorithm.id ? 'bg-green-600' : ''
                        }`}
                      >
                        {selectedAlgorithm?.id === algorithm.id ? 'Selected' : 'Select'}
                      </motion.button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlgorithmSelector;
