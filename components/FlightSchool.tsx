import React from 'react';
import type { User, Course } from '../types';
import { COURSES } from '../constants';
import { Icon } from './Icon';

interface FlightSchoolProps {
  user: User;
  onPurchaseCourse: (course: Course) => void;
  onViewCourse: (course: Course) => void;
  onBack: () => void;
  isPurchasing: boolean;
  onAddCredits: () => void;
}

const BOOK_ICON_PATH = "M2.25 3.75a.75.75 0 01.75-.75h11.25a.75.75 0 010 1.5H3a.75.75 0 01-.75-.75zM2.25 7.5a.75.75 0 01.75-.75h11.25a.75.75 0 010 1.5H3a.75.75 0 01-.75-.75zM2.25 11.25a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5H3a.75.75 0 01-.75-.75zM17.25 3.75a.75.75 0 00-.75.75v13.5a.75.75 0 001.5 0V4.5a.75.75 0 00-.75-.75zM15 19.5a.75.75 0 01.75-.75h.008a.75.75 0 01.75.75v.008a.75.75 0 01-.75.75h-.008a.75.75 0 01-.75-.75v-.008z";
const CHECK_ICON_PATH = "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z";
const COIN_ICON_PATH = "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 16c-3.314 0-6-2.686-6-6s2.686-6 6-6 6 2.686 6 6-2.686 6-6 6zm1-7.586V8h-2v4.586l3.293 3.293 1.414-1.414L13 10.414z";


export const FlightSchool: React.FC<FlightSchoolProps> = ({ user, onPurchaseCourse, onViewCourse, onBack, isPurchasing, onAddCredits }) => {
    return (
        <div className="flex-grow flex flex-col items-center p-4 w-full animate-fade-in">
            <div className="w-full max-w-4xl">
                <div className="text-center mb-10">
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-wider">
                        <span className="text-cyan-400">Flight</span> School
                    </h1>
                    <p className="text-lg text-slate-400 mt-2">Invest in your knowledge and become an Aviation Master.</p>
                </div>
                
                <div className="mb-8 text-center">
                    <button 
                        onClick={onAddCredits}
                        className="bg-yellow-500/80 text-white font-bold py-3 px-6 rounded-lg hover:bg-yellow-500 transition-colors duration-200 text-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-slate-900 inline-flex items-center gap-2"
                    >
                        <Icon path={COIN_ICON_PATH} className="w-6 h-6" />
                        Buy SkyCredits
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {COURSES.map(course => {
                        const hasPurchased = user.purchasedCourses.includes(course.id);
                        const canAfford = user.skyCredits >= course.cost;

                        return (
                            <div key={course.id} className="bg-slate-800/80 border-2 border-slate-700 rounded-lg p-6 flex flex-col justify-between shadow-lg transition-transform hover:scale-[1.02] hover:border-slate-600">
                                <div>
                                    <Icon path={BOOK_ICON_PATH} className="w-12 h-12 text-cyan-400 mb-4" />
                                    <h3 className="text-2xl font-bold text-white mb-2">{course.name}</h3>
                                    <p className="text-slate-400 text-sm mb-4 h-20">{course.description}</p>
                                </div>
                                
                                <div className="mt-auto pt-4 border-t border-slate-700/50">
                                    {hasPurchased ? (
                                        <button 
                                            onClick={() => onViewCourse(course)}
                                            className="w-full flex items-center justify-center gap-2 bg-green-600 text-white font-semibold py-2 px-5 rounded-lg transition-colors hover:bg-green-500"
                                        >
                                           <Icon path={CHECK_ICON_PATH} className="w-5 h-5"/>
                                           View Content
                                        </button>
                                    ) : (
                                        <>
                                            <button 
                                                onClick={() => onPurchaseCourse(course)}
                                                disabled={!canAfford || isPurchasing}
                                                className="w-full flex items-center justify-center gap-2 bg-cyan-600 text-white font-bold py-2 px-5 rounded-lg transition-colors hover:bg-cyan-500 disabled:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                            <Icon path={COIN_ICON_PATH} className="w-5 h-5"/>
                                                Buy for {course.cost}
                                            </button>
                                            {!canAfford && (
                                                <div className="text-center mt-2">
                                                    <p className="text-red-400 text-xs mb-1">Not enough SkyCredits.</p>
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="text-center mt-12">
                     <button onClick={onBack} className="bg-slate-700 text-slate-200 font-bold py-2 px-5 rounded-lg hover:bg-slate-600 transition-colors">
                        Back to Menu
                    </button>
                </div>
            </div>
        </div>
    );
};