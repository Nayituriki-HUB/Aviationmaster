
import React from 'react';

interface LoadingSpinnerProps {
    size?: string;
    message?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = 'h-12 w-12', message }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
        <div
        className={`${size} animate-spin rounded-full border-4 border-slate-500 border-t-cyan-400`}
        role="status"
        >
        <span className="sr-only">Loading...</span>
        </div>
        {message && <p className="text-cyan-300 text-lg animate-pulse">{message}</p>}
    </div>
  );
};
