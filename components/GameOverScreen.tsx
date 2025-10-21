
import React from 'react';

interface GameOverScreenProps {
  score: number;
  onRestart: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onRestart }) => {
  return (
    <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col justify-center items-center z-30 text-white text-center p-4">
      <h2 className="text-5xl font-bold text-shadow mb-4">Game Over</h2>
      <div className="bg-gray-800 p-6 rounded-lg border-4 border-white mb-8">
        <p className="text-2xl text-shadow mb-2">Score</p>
        <p className="text-6xl font-bold text-yellow-400 text-shadow">{score}</p>
      </div>
      <button
        onClick={onRestart}
        className="px-8 py-4 bg-green-500 text-black font-bold text-2xl border-4 border-black rounded-lg hover:bg-green-600 transition-colors"
      >
        Restart
      </button>
    </div>
  );
};

export default GameOverScreen;
