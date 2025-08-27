import React from 'react';
import { LoadingSpinner } from './LoadingSpinner';

interface AircraftImageProps {
  imageUrl: string | null;
  isLoading: boolean;
  aircraftName: string | null;
  loadingMessage?: string;
}

export const AircraftImage: React.FC<AircraftImageProps> = ({ imageUrl, isLoading, aircraftName, loadingMessage }) => {
  return (
    <div className="w-full aspect-video bg-slate-800 rounded-lg shadow-2xl overflow-hidden flex items-center justify-center border-2 border-slate-700">
      {isLoading && <LoadingSpinner message={loadingMessage || "Generating flight data..."} />}
      {!isLoading && imageUrl && (
        <img
          src={imageUrl}
          alt={aircraftName || 'A mysterious aircraft'}
          className="w-full h-full object-cover transition-opacity duration-500 ease-in-out opacity-0 animate-fade-in"
          style={{ animationFillMode: 'forwards' }}
        />
      )}
      {!isLoading && !imageUrl && (
        <div className="text-slate-500 text-center p-4">
            <p>Image could not be loaded.</p>
            <p>Ready to start a new game.</p>
        </div>
      )}
    </div>
  );
};