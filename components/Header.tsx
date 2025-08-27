import React from 'react';
import { Icon } from './Icon';
import type { Difficulty, User } from '../types';

interface HeaderProps {
  user: User | null;
  difficulty: Difficulty | null;
  onLogout: () => void;
  onAddCredits: () => void;
}

const COIN_ICON_PATH = "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 16c-3.314 0-6-2.686-6-6s2.686-6 6-6 6 2.686 6 6-2.686 6-6 6zm1-7.586V8h-2v4.586l3.293 3.293 1.414-1.414L13 10.414z";
const LOGOUT_ICON_PATH = "M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M15.75 9l-3.75-3.75M15.75 9h-7.5m7.5 0l-3.75 3.75";
const ADD_ICON_PATH = "M12 4.5v15m7.5-7.5h-15";


export const Header: React.FC<HeaderProps> = ({ user, difficulty, onLogout, onAddCredits }) => {
  return (
    <header className="w-full bg-slate-900/80 backdrop-blur-sm p-4 border-b border-slate-700/50 shadow-lg flex justify-between items-center sticky top-0 z-20">
      <h1 className="text-xl md:text-2xl font-bold text-white tracking-wider flex items-baseline">
        <span className="text-cyan-400">Aviation</span> Master
        {difficulty && <span className="text-base font-medium text-slate-400 ml-3 hidden md:inline-block">({difficulty})</span>}
      </h1>
      <div className="flex items-center gap-4">
        {user && (
            <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                    <div className="font-semibold text-white">{user.username}</div>
                    <div className="flex items-center gap-1 text-yellow-400">
                        <span>{user.skyCredits}</span>
                        <span className="text-xs">SkyCredits</span>
                        <button onClick={onAddCredits} title="Get more SkyCredits" className="ml-1 p-1 rounded-full text-yellow-400 hover:bg-yellow-400/20 transition-colors">
                            <Icon path={ADD_ICON_PATH} className="w-4 h-4" />
                        </button>
                    </div>
                </div>
                <button onClick={onLogout} title="Logout" className="p-2 rounded-full bg-slate-800 border border-slate-700 text-slate-400 hover:bg-red-500/20 hover:text-red-400 hover:border-red-500/30 transition-colors">
                    <Icon path={LOGOUT_ICON_PATH} className="w-5 h-5" />
                </button>
            </div>
        )}
      </div>
    </header>
  );
};