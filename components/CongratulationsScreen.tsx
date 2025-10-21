import React from 'react';

interface CongratulationsScreenProps {
  onRestart: () => void;
}

const CongratulationsScreen: React.FC<CongratulationsScreenProps> = ({ onRestart }) => {
  return (
    <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col justify-center items-center z-30 text-white text-center p-4">
      <h2 className="text-4xl font-bold text-green-400 text-shadow mb-6">Congratulations, you earned a badge</h2>
      <button
        onClick={onRestart}
        className="px-8 py-4 bg-green-500 text-black font-bold text-2xl border-4 border-black rounded-lg hover:bg-green-600 transition-colors"
      >
        Play Again
      </button>
    </div>
  );
};

export default CongratulationsScreen;