import React, { useRef, useState, useEffect } from 'react';
import HeroSection from './components/HeroSection';
import StorySection from './components/StorySection';
import GameSection from './components/GameSection';
import ForgiveMeSection from './components/ForgiveMeSection';
import EndingSection from './components/EndingSection';
import Footer from './components/Footer';

const App: React.FC = () => {
    const storyRef = useRef<HTMLDivElement>(null);
    const gameRef = useRef<HTMLDivElement>(null);
    const forgiveRef = useRef<HTMLDivElement>(null);
    const endRef = useRef<HTMLDivElement>(null);

    const [isForgiven, setIsForgiven] = useState(false);

    const scrollTo = (ref: React.RefObject<HTMLDivElement>) => {
        ref.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleForgive = () => {
        setIsForgiven(true);
        setTimeout(() => {
            scrollTo(endRef);
        }, 2500); // Allow time to see the confetti and message
    };
    
    return (
        <div className="bg-milk-white font-sans text-gray-800">
            <HeroSection onScrollClick={() => scrollTo(storyRef)} />
            <div ref={storyRef}>
                <StorySection onNextClick={() => scrollTo(gameRef)} />
            </div>
            <div ref={gameRef}>
                <GameSection onGameWin={() => scrollTo(forgiveRef)}/>
            </div>
            <div ref={forgiveRef}>
                <ForgiveMeSection onForgive={handleForgive} />
            </div>
            <div ref={endRef}>
                <EndingSection isForgiven={isForgiven} />
            </div>
            <Footer />
        </div>
    );
};

export default App;