import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center z-30 text-white text-center">
      <h1 className="text-6xl font-bold text-shadow mb-4">English day flyping</h1>
      <p className="text-lg text-shadow mb-8">Tap or Press Space to Fly</p>
      <button
        onClick={onStart}
        className="px-8 py-4 bg-yellow-400 text-black font-bold text-2xl border-4 border-black rounded-lg hover:bg-yellow-500 transition-colors"
      >
        Start
      </button>
    </div>
  );
};

export default StartScreen;