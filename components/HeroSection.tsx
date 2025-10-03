
import React from 'react';

const HeroSection: React.FC<{ onScrollClick: () => void }> = ({ onScrollClick }) => {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center bg-pastel-blue overflow-hidden relative p-4">
            <div className="absolute inset-0 bg-milk-white opacity-80 animate-spin-slow [clip-path:ellipse(80%_60%_at_50%_50%)]"></div>
            <div className="relative z-10 text-center flex flex-col items-center">
                <h1 className="font-display text-4xl md:text-7xl text-gray-700 drop-shadow-lg">
                    Akak… mad ada benda nok kabo 🫣
                </h1>
                <button
                    onClick={onScrollClick}
                    className="mt-12 font-display bg-butter-yellow text-white text-xl px-8 py-4 md:text-2xl md:px-10 md:py-5 rounded-full shadow-lg transition-transform transform hover:scale-105 hover:animate-jiggle focus:outline-none focus:ring-4 focus:ring-yellow-300">
                    Kalu nok tahu tekang sini
                </button>
            </div>
        </section>
    );
};

export default HeroSection;
