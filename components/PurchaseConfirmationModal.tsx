import React from 'react';
import { Icon } from './Icon';
import type { SkyCreditPackage } from '../types';

interface PurchaseConfirmationModalProps {
  pkg: SkyCreditPackage;
  onConfirm: () => void;
  onCancel: () => void;
  isProcessing: boolean;
}

const COIN_ICON_PATH = "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 16c-3.314 0-6-2.686-6-6s2.686-6 6-6 6 2.686 6 6-2.686 6-6 6zm1-7.586V8h-2v4.586l3.293 3.293 1.414-1.414L13 10.414z";

export const PurchaseConfirmationModal: React.FC<PurchaseConfirmationModalProps> = ({ pkg, onConfirm, onCancel, isProcessing }) => {
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-60 animate-fade-in-fast">
      <div className="bg-slate-800 border-2 border-slate-700 rounded-xl p-8 shadow-2xl text-center w-11/12 max-w-md transform transition-all duration-300 ease-out scale-95 animate-pop-in">
        <Icon path={COIN_ICON_PATH} className="w-20 h-20 mx-auto text-yellow-400" />
        <h2 className="text-3xl font-bold mt-4 text-white">Confirm Purchase</h2>
        <p className="text-slate-300 mt-4 text-lg">
          You are about to purchase <strong className="text-yellow-400">{pkg.credits} SkyCredits</strong> for <strong className="text-white">${pkg.price.toFixed(2)}</strong>.
        </p>
        <p className="text-slate-400 mt-1 text-sm">
          Do you want to proceed?
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={onCancel}
            disabled={isProcessing}
            className="w-1/2 bg-slate-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-slate-500 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-800 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isProcessing}
            className="w-1/2 bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-cyan-500 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-800 disabled:bg-slate-600 disabled:cursor-not-allowed"
          >
            {isProcessing ? 'Processing...' : 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  );
};