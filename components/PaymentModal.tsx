import React, { useState } from 'react';
import { Icon } from './Icon';
import { SKY_CREDIT_PACKAGES } from '../constants';
import type { SkyCreditPackage } from '../types';
import { PurchaseConfirmationModal } from './PurchaseConfirmationModal';

interface PaymentModalProps {
  onClose: () => void;
  onPurchase: (credits: number) => void;
}

const CLOSE_ICON_PATH = "M6.28 6.28a.75.75 0 00-1.06 1.06L10.94 12l-5.72 5.72a.75.75 0 101.06 1.06L12 13.06l5.72 5.72a.75.75 0 101.06-1.06L13.06 12l5.72-5.72a.75.75 0 00-1.06-1.06L12 10.94 6.28 6.28z";
const CREDIT_CARD_ICON_PATH = "M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z";

export const PaymentModal: React.FC<PaymentModalProps> = ({ onClose, onPurchase }) => {
    const [selectedPackage, setSelectedPackage] = useState<SkyCreditPackage>(SKY_CREDIT_PACKAGES[1]);
    const [cardName, setCardName] = useState('');
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvc, setCvc] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);

    const isFormValid = cardName && cardNumber.length === 19 && expiry.length === 5 && cvc.length === 3;

    const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\D/g, '');
        const formattedValue = value.match(/.{1,4}/g)?.join(' ') ?? '';
        setCardNumber(formattedValue.slice(0, 19));
    };

    const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\D/g, '');
        let formattedValue = value;
        if (value.length > 2) {
            formattedValue = `${value.slice(0, 2)}/${value.slice(2)}`;
        }
        setExpiry(formattedValue.slice(0, 5));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!isFormValid || isProcessing) return;
        setShowConfirmation(true);
    };

    const handleConfirmPurchase = () => {
        setIsProcessing(true);
        setTimeout(() => {
            onPurchase(selectedPackage.credits);
            setIsProcessing(false);
            onClose(); // This will unmount the component and the confirmation modal
        }, 1500);
    };

    return (
        <>
            <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 animate-fade-in-fast">
                <div className="bg-slate-900 border-2 border-slate-700 rounded-xl shadow-2xl w-11/12 max-w-lg flex flex-col transform transition-all duration-300 ease-out scale-95 animate-pop-in">
                    <header className="flex items-center justify-between p-4 border-b border-slate-700">
                        <h2 className="text-2xl font-bold text-cyan-400">Buy SkyCredits</h2>
                        <button onClick={onClose} className="p-2 rounded-full text-slate-400 hover:bg-slate-700 transition-colors">
                            <Icon path={CLOSE_ICON_PATH} className="w-6 h-6" />
                        </button>
                    </header>
                    <main className="p-6 overflow-y-auto">
                        <p className="text-slate-400 mb-6 text-center">Select a package to top up your account.</p>

                        <div className="grid grid-cols-3 gap-4 mb-8">
                            {SKY_CREDIT_PACKAGES.map(pkg => (
                                <button
                                    key={pkg.credits}
                                    onClick={() => setSelectedPackage(pkg)}
                                    className={`relative p-4 border-2 rounded-lg text-center transition-all ${selectedPackage.credits === pkg.credits ? 'border-cyan-400 bg-cyan-900/30' : 'border-slate-700 bg-slate-800 hover:border-slate-500'}`}
                                >
                                    {pkg.bestValue && <span className="absolute -top-3 right-0 bg-yellow-500 text-black text-xs font-bold px-2 py-0.5 rounded-full">BEST VALUE</span>}
                                    <p className="text-2xl font-bold text-white">{pkg.credits}</p>
                                    <p className="text-sm text-yellow-400">SkyCredits</p>
                                    <p className="text-lg font-semibold text-slate-300 mt-2">${pkg.price.toFixed(2)}</p>
                                </button>
                            ))}
                        </div>
                        
                        <p className="text-center text-sm text-slate-500 mb-4">
                            This is a simulated payment form. <strong className="text-slate-400">Do not enter real credit card details.</strong>
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1" htmlFor="cardName">
                                    Cardholder Name
                                </label>
                                <input id="cardName" type="text" value={cardName} onChange={e => setCardName(e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1" htmlFor="cardNumber">
                                    Card Number
                                </label>
                                <div className="relative">
                                    <input id="cardNumber" type="text" value={cardNumber} onChange={handleCardNumberChange} placeholder="0000 0000 0000 0000" className="w-full bg-slate-800 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 pl-10" />
                                    <Icon path={CREDIT_CARD_ICON_PATH} className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-slate-300 mb-1" htmlFor="expiry">
                                        Expiry Date
                                    </label>
                                    <input id="expiry" type="text" value={expiry} onChange={handleExpiryChange} placeholder="MM/YY" className="w-full bg-slate-800 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-slate-300 mb-1" htmlFor="cvc">
                                        CVC
                                    </label>
                                    <input id="cvc" type="text" value={cvc} onChange={e => setCvc(e.target.value.replace(/\D/g, '').slice(0, 3))} placeholder="123" className="w-full bg-slate-800 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
                                </div>
                            </div>
                            {/* This is a hidden submit button to allow submitting the form by pressing Enter */}
                            <button type="submit" className="hidden" />
                        </form>
                    </main>
                    <footer className="p-4 border-t border-slate-700">
                        <button
                            onClick={handleSubmit}
                            disabled={!isFormValid || isProcessing}
                            className="w-full bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-cyan-500 transition-colors duration-200 disabled:bg-slate-600 disabled:cursor-not-allowed"
                        >
                            {isProcessing ? 'Processing...' : `Pay $${selectedPackage.price.toFixed(2)}`}
                        </button>
                    </footer>
                </div>
            </div>
            {showConfirmation && (
                <PurchaseConfirmationModal
                    pkg={selectedPackage}
                    onConfirm={handleConfirmPurchase}
                    onCancel={() => setShowConfirmation(false)}
                    isProcessing={isProcessing}
                />
            )}
        </>
    );
};