
import React, { useState, useEffect } from 'react';
import type { AircraftQuizData } from '../types';

interface QuestionDisplayProps {
  quizData: AircraftQuizData;
  onAnswer: (selectedOption: string) => void;
  status: 'ready' | 'answered';
  selectedAnswer: string | null;
}

// Fisher-Yates shuffle algorithm
const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const QuestionDisplay: React.FC<QuestionDisplayProps> = ({ quizData, onAnswer, status, selectedAnswer }) => {
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);

  useEffect(() => {
    const options = [quizData.name, ...quizData.distractors];
    setShuffledOptions(shuffleArray(options));
  }, [quizData]);

  const getButtonClass = (option: string) => {
    if (status === 'answered') {
      if (option === quizData.name) {
        return 'bg-green-500/80 border-green-400 text-white scale-105 shadow-lg'; // Correct answer
      }
      if (option === selectedAnswer) {
        return 'bg-red-500/80 border-red-400 text-white opacity-70'; // Incorrect selected answer
      }
      return 'bg-slate-700/50 border-slate-600 text-slate-400 opacity-50'; // Other options
    }
    // Default/ready state
    return 'bg-slate-800 border-slate-700 hover:bg-cyan-500/20 hover:border-cyan-400 text-slate-200';
  };

  return (
    <div className="w-full mt-6">
      <h2 className="text-xl md:text-2xl text-center text-slate-300 mb-6">Which aircraft is this?</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {shuffledOptions.map((option) => (
          <button
            key={option}
            onClick={() => onAnswer(option)}
            disabled={status === 'answered'}
            className={`p-4 rounded-lg border-2 text-lg font-semibold transition-all duration-300 ease-in-out transform disabled:cursor-not-allowed ${getButtonClass(option)}`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};
