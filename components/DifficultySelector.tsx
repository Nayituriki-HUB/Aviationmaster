import React from 'react';
import type { Difficulty } from '../types';
import { DIFFICULTY_DESCRIPTIONS, DIFFICULTY_REWARDS } from '../constants';
import { Icon } from './Icon';

interface DifficultySelectorProps {
  onSelectDifficulty: (difficulty: Difficulty) => void;
  onNavigateToFlightSchool: () => void;
}

const DIFFICULTY_DATA: { [key in Difficulty]: { iconPath: string; className: string, rewardClassName: string } } = {
    Cadet: {
        iconPath: "M12 11.17l5.16-3.99L12 3 6.84 7.18 12 11.17zM12 21l-8-6.21V7l8 6.21 8-6.21v7.79L12 21z",
        className: "text-cyan-400 hover:border-cyan-400 hover:shadow-cyan-500/10",
        rewardClassName: "bg-cyan-500",
    },
    Pilot: {
        iconPath: "M21.41,9.41l-8.83-8.83C12.21,0.21,11.7,0,11.17,0H4C2.9,0,2,0.9,2,2v7.17c0,0.53,0.21,1.04,0.59,1.41l8.83,8.83c0.78,0.78,2.05,0.78,2.83,0l7.17-7.17C22.2,11.46,22.2,10.19,21.41,9.41z M6.5,7.5C5.67,7.5,5,6.83,5,6S5.67,4.5,6.5,4.5S8,5.17,8,6S7.33,7.5,6.5,7.5z",
        className: "text-yellow-400 hover:border-yellow-400 hover:shadow-yellow-500/10",
        rewardClassName: "bg-yellow-500",
    },
    Ace: {
        iconPath: "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z",
        className: "text-red-400 hover:border-red-400 hover:shadow-red-500/10",
        rewardClassName: "bg-red-500",
    },
};

const SCHOOL_ICON_PATH = "M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5z";


export const DifficultySelector: React.FC<DifficultySelectorProps> = ({ onSelectDifficulty, onNavigateToFlightSchool }) => {
  return (
    <div className="flex-grow flex flex-col items-center justify-center p-4 animate-fade-in w-full">
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-wider mb-4 text-center">
            <span className="text-cyan-400">Aviation</span> Master
        </h1>
        <h2 className="text-xl md:text-2xl text-slate-300 mb-12">Select Your Difficulty</h2>
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {(['Cadet', 'Pilot', 'Ace'] as Difficulty[]).map(level => {
                const data = DIFFICULTY_DATA[level];
                return (
                    <button
                        key={level}
                        onClick={() => onSelectDifficulty(level)}
                        className={`group bg-slate-800/80 border-2 border-slate-700 rounded-lg p-6 text-center transition-all duration-300 ease-in-out hover:bg-slate-800 hover:scale-105 hover:shadow-2xl ${data.className}`}
                    >
                        <div className="relative w-16 h-16 mx-auto mb-4 transition-transform duration-300 group-hover:scale-110">
                           <Icon path={data.iconPath} className="w-16 h-16"/>
                           <span className={`absolute -top-1 -right-1 text-white text-xs font-bold px-2 py-1 rounded-full ${data.rewardClassName}`}>+{DIFFICULTY_REWARDS[level]}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">{level}</h3>
                        <p className="text-slate-400 text-sm h-16">{DIFFICULTY_DESCRIPTIONS[level]}</p>
                    </button>
                )
            })}
        </div>
        <div className="mt-12 w-full max-w-4xl">
            <div className="w-full border-t border-slate-700 my-8"></div>
            <button
                onClick={onNavigateToFlightSchool}
                className="group w-full max-w-lg mx-auto bg-slate-800/80 border-2 border-slate-700 rounded-lg p-6 text-center transition-all duration-300 ease-in-out hover:bg-slate-800 hover:scale-105 hover:shadow-2xl hover:border-cyan-400 text-cyan-400 flex items-center justify-center gap-4"
            >
                <Icon path={SCHOOL_ICON_PATH} className="w-10 h-10 transition-transform duration-300 group-hover:scale-110" />
                <div>
                    <h3 className="text-2xl font-bold text-white mb-1">Flight School</h3>
                    <p className="text-slate-400 text-sm">Enroll in courses to expand your aviation knowledge.</p>
                </div>
            </button>
        </div>
    </div>
  );
};