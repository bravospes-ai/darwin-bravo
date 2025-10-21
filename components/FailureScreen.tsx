import React from 'react';

interface FailureScreenProps {
  onRestart: () => void;
}

const FailureScreen: React.FC<FailureScreenProps> = ({ onRestart }) => {
  return (
    <div className="absolute inset-0 bg-red-800 bg-opacity-90 flex flex-col justify-center items-center z-30 text-white text-center p-4">
      <h2 className="text-5xl font-bold text-shadow mb-6 text-red-300">haz fallado</h2>
      <button
        onClick={onRestart}
        className="px-8 py-4 bg-yellow-500 text-black font-bold text-2xl border-4 border-black rounded-lg hover:bg-yellow-600 transition-colors"
      >
        Try Again
      </button>
    </div>
  );
};

export default FailureScreen;