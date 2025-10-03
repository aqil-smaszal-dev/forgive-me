
import React from 'react';

const ButterIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 100 60" className={className} xmlns="http://www.w3.org/2000/svg">
        <path d="M5 15 H95 V50 H5 Z" fill="#FFD166" stroke="#E5A000" strokeWidth="2" />
        <path d="M10 10 H60 V20 H10 Z" fill="#FFF7D6" stroke="#E5A000" strokeWidth="1" />
    </svg>
);

const CreamIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <path d="M20 90 H80 L90 50 Q50 10 10 50 Z" fill="#FFFFFF" stroke="#A8DADC" strokeWidth="2" />
        <path d="M25 80 Q50 60 75 80" stroke="#A8DADC" strokeWidth="2" fill="none" />
        <path d="M30 70 Q50 50 70 70" stroke="#A8DADC" strokeWidth="2" fill="none" />
    </svg>
);


const EndingSection: React.FC<{ isForgiven: boolean }> = ({ isForgiven }) => {
    return (
        <section className="min-h-screen bg-pastel-blue flex flex-col items-center justify-center p-4">
            <div className="relative w-48 h-48 md:w-64 md:h-64 mb-8">
                <div className={`absolute inset-0 transition-opacity duration-1000 ${isForgiven ? 'opacity-0' : 'opacity-100'}`}>
                    <ButterIcon className="w-full h-full" />
                </div>
                <div className={`absolute inset-0 transition-opacity duration-1000 ${isForgiven ? 'opacity-100' : 'opacity-0'}`}>
                    <CreamIcon className="w-full h-full" />
                </div>
            </div>
            <h2 className="font-display text-4xl md:text-6xl text-white text-center drop-shadow-lg">
                {isForgiven 
                    ? "Terima kasih akak! Next time, I’ll be careful 🧁" 
                    : "Saya akan tunggu kakak maafkan saya..."
                }
            </h2>
        </section>
    );
};

export default EndingSection;
