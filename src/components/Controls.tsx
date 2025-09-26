import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, SkipBack, SkipForward, Shuffle } from 'lucide-react';
import { ControlProps } from '../types';

const Controls: React.FC<ControlProps> = ({
  onPlay,
  onPause,
  onReset,
  onRestart,
  onStepForward,
  onStepBackward,
  onSpeedChange,
  onGenerateNewArray,
  onArraySizeChange,
  state
}) => {
  const speedOptions = [0.25, 0.5, 1, 2, 4, 8];

  return (
    <div className="card mb-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Main Controls */}
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={state.isRunning ? onPause : onPlay}
            className={`btn-primary flex items-center gap-2 ${state.isRunning ? 'bg-yellow-600 hover:bg-yellow-700' : ''}`}
            disabled={state.totalSteps === 0}
          >
            {state.isRunning ? <Pause size={16} /> : <Play size={16} />}
            {state.isRunning ? 'Pause' : 'Play'}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onReset}
            className="btn-secondary flex items-center gap-2"
          >
            <RotateCcw size={16} />
            Reset
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRestart}
            className="btn-secondary flex items-center gap-2"
            disabled={state.totalSteps === 0}
          >
            <RotateCcw size={16} />
            Restart
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStepBackward}
            className="btn-secondary flex items-center gap-2"
            disabled={state.currentStep <= 0}
          >
            <SkipBack size={16} />
            Step Back
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStepForward}
            className="btn-secondary flex items-center gap-2"
            disabled={state.currentStep >= state.totalSteps || state.totalSteps === 0}
          >
            <SkipForward size={16} />
            Step Forward
          </motion.button>
        </div>

        {/* Speed Control */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">Speed:</span>
          <div className="flex gap-1">
            {speedOptions.map((speed) => (
              <motion.button
                key={speed}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSpeedChange(speed)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  state.speed === speed
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {speed}x
              </motion.button>
            ))}
          </div>
        </div>

        {/* Array Controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700">Size:</span>
            <select
              onChange={(e) => onArraySizeChange(Number(e.target.value))}
              className="input-field w-20 py-1 text-sm"
              defaultValue="20"
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="15">15</option>
              <option value="20">20</option>
              <option value="30">30</option>
              <option value="50">50</option>
            </select>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onGenerateNewArray}
            className="btn-secondary flex items-center gap-2"
          >
            <Shuffle size={16} />
            New Array
          </motion.button>
        </div>
      </div>

      {/* Progress Info */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Current Step: {state.currentStep}</span>
          <span>Total Steps: {state.totalSteps}</span>
          <span>Speed: {state.speed}x</span>
          <span>Array Size: {state.array.length}</span>
        </div>
      </div>
    </div>
  );
};

export default Controls;
