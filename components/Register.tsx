import React, { useState } from 'react';
import * as authService from '../services/authService';
import type { User } from '../types';

interface RegisterProps {
    onRegisterSuccess: (user: User) => void;
    onNavigateToLogin: () => void;
}

export const Register: React.FC<RegisterProps> = ({ onRegisterSuccess, onNavigateToLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        
        if (password.length < 4) {
            setError("Password must be at least 4 characters long.");
            return;
        }

        setIsLoading(true);

        try {
            const newUser = authService.register(username, password);
            // Automatically log in the user after registration
            const loggedInUser = authService.login(newUser.username, newUser.password);
            onRegisterSuccess(loggedInUser);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto flex-grow flex flex-col justify-center animate-fade-in">
            <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-8 shadow-2xl">
                <h1 className="text-3xl font-bold text-center text-white mb-2">
                    Join the Squadron
                </h1>
                <h2 className="text-center text-slate-400 mb-8">Create your pilot profile.</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="username">
                            Username
                        </label>
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            className="w-full bg-slate-900 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="password">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full bg-slate-900 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                    </div>

                    {error && <p className="text-sm text-red-400 text-center">{error}</p>}

                    <div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-cyan-500 transition-colors duration-200 disabled:bg-slate-600 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Creating Account...' : 'Register'}
                        </button>
                    </div>
                </form>

                <p className="text-center text-slate-400 mt-6 text-sm">
                    Already have an account?{' '}
                    <button onClick={onNavigateToLogin} className="font-semibold text-cyan-400 hover:underline">
                        Login here
                    </button>
                </p>
            </div>
        </div>
    );
};