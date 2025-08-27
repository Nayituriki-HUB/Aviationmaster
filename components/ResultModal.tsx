
import React from 'react';
import { Icon } from './Icon';

interface ResultModalProps {
  isCorrect: boolean;
  correctAnswer: string;
  onNext: () => void;
}

const CHECK_CIRCLE_PATH = "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z";
const X_CIRCLE_PATH = "M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z";

export const ResultModal: React.FC<ResultModalProps> = ({ isCorrect, correctAnswer, onNext }) => {
  const title = isCorrect ? 'Correct!' : 'Incorrect!';
  const titleColor = isCorrect ? 'text-green-400' : 'text-red-400';
  const iconPath = isCorrect ? CHECK_CIRCLE_PATH : X_CIRCLE_PATH;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-30 animate-fade-in-fast">
      <div className="bg-slate-800 border-2 border-slate-700 rounded-xl p-8 shadow-2xl text-center w-11/12 max-w-md transform transition-all duration-300 ease-out scale-95 animate-pop-in">
        <Icon path={iconPath} className={`w-20 h-20 mx-auto ${titleColor}`} />
        <h2 className={`text-4xl font-bold mt-4 ${titleColor}`}>{title}</h2>
        {!isCorrect && (
          <p className="text-slate-300 mt-4 text-lg">
            The correct answer was: <strong className="text-white">{correctAnswer}</strong>
          </p>
        )}
        <button
          onClick={onNext}
          className="mt-8 w-full bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-cyan-500 transition-colors duration-200 text-xl focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-800"
        >
          Next Question
        </button>
      </div>
    </div>
  );
};
