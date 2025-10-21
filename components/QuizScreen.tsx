import React from 'react';
import { QuizQuestion } from '../types';

interface QuizScreenProps {
  score: number;
  question: QuizQuestion;
  onAnswer: (answer: string) => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ score, question, onAnswer }) => {
  return (
    <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col justify-center items-center z-30 text-white text-center p-4">
      <div className="bg-gray-800 p-6 rounded-lg border-4 border-white mb-8">
        <p className="text-2xl text-shadow mb-2">Final Score</p>
        <p className="text-6xl font-bold text-yellow-400 text-shadow">{score}</p>
      </div>
      <div className="bg-gray-800 p-6 rounded-lg border-4 border-white w-full max-w-md">
        <h3 className="text-2xl text-shadow mb-6">{question.question}</h3>
        <div className="grid grid-cols-2 gap-4">
          {question.answers.map((answer, index) => (
            <button
              key={index}
              onClick={() => onAnswer(answer)}
              className="px-4 py-3 bg-blue-500 text-white font-bold text-lg border-2 border-black rounded-lg hover:bg-blue-600 transition-colors"
            >
              {answer}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuizScreen;