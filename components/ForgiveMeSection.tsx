
import React, { useState, useRef } from 'react';
import Confetti from './Confetti';

const ForgiveMeSection: React.FC<{ onForgive: () => void }> = ({ onForgive }) => {
    const [showPopup, setShowPopup] = useState(false);
    const [runawayPos, setRunawayPos] = useState({ top: '50%', left: '50%' });
    const containerRef = useRef<HTMLDivElement>(null);

    const handleForgive = () => {
        setShowPopup(true);
        onForgive();
    };

    const handleRunaway = () => {
        if (!containerRef.current) return;
        const container = containerRef.current.getBoundingClientRect();
        const newTop = Math.random() * (container.height - 50);
        const newLeft = Math.random() * (container.width - 200);
        setRunawayPos({ top: `${newTop}px`, left: `${newLeft}px` });
    };

    return (
        <section className="min-h-screen bg-soft-pink flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {showPopup && (
                <>
                    <Confetti />
                    <div className="absolute inset-0 bg-black/30 z-20 flex items-center justify-center">
                        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg text-center mx-4">
                            <h3 className="font-display text-3xl md:text-4xl text-gray-700">Yay, akak dah maafkan mad!</h3>
                        </div>
                    </div>
                </>
            )}

            <h2 className="font-display text-4xl md:text-7xl text-white text-center drop-shadow-lg mb-16">
                Kak, maafkan mad
            </h2>
            <div ref={containerRef} className="relative w-full max-w-md h-48">
                <button
                    onClick={handleForgive}
                    className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 font-display bg-butter-yellow text-white text-lg px-6 py-3 md:text-xl md:px-8 md:py-4 rounded-full shadow-lg transition-transform transform hover:scale-105 hover:animate-jiggle focus:outline-none focus:ring-4 focus:ring-yellow-300">
                    Yes, akak forgive you 😊
                </button>
                <button
                    onClick={handleRunaway}
                    onMouseEnter={handleRunaway}
                    style={{ ...runawayPos, transform: 'translate(-50%, -50%)' }}
                    className="absolute font-display bg-gray-600 text-white text-lg px-6 py-3 md:text-xl md:px-8 md:py-4 rounded-full shadow-lg transition-all duration-300 ease-in-out focus:outline-none">
                    Tak nak maafkan 😡
                </button>
            </div>
        </section>
    );
};

export default ForgiveMeSection;
