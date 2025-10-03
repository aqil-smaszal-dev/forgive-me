import React, { useState, useEffect, useRef, useCallback, useLayoutEffect } from 'react';
import Confetti from './Confetti';

interface Drop {
    id: number;
    x: number;
    y: number;
}

const BOWL_WIDTH = 100;
const DROP_WIDTH = 20;
const WIN_SCORE = 10;

const GameSection: React.FC<{ onGameWin: () => void }> = ({ onGameWin }) => {
    const [score, setScore] = useState(0);
    const [bowlX, setBowlX] = useState(0);
    const [drops, setDrops] = useState<Drop[]>([]);
    const [gameOver, setGameOver] = useState(false);
    const [gameStarted, setGameStarted] = useState(false);
    const gameAreaRef = useRef<HTMLDivElement>(null);
    // FIX: Initialize useRef with null. `useRef<number>()` is invalid as it requires an initial value when a specific type is provided.
    const animationFrameId = useRef<number | null>(null);
    const [gameDimensions, setGameDimensions] = useState({ width: 0, height: 0 });

    // Ref for the target position to enable smooth movement
    const targetBowlXRef = useRef(0);

    useLayoutEffect(() => {
        const updateDimensions = () => {
            if (gameAreaRef.current) {
                const { width, height } = gameAreaRef.current.getBoundingClientRect();
                setGameDimensions({ width, height });
                const initialX = width / 2 - BOWL_WIDTH / 2;
                setBowlX(initialX);
                targetBowlXRef.current = initialX; // Initialize target position
            }
        };

        if (gameStarted) {
            updateDimensions();
            window.addEventListener('resize', updateDimensions);
        }
        
        return () => window.removeEventListener('resize', updateDimensions);
    }, [gameStarted]);

    const handleMove = (clientX: number) => {
        if (gameOver || !gameAreaRef.current) return;
        const rect = gameAreaRef.current.getBoundingClientRect();
        const newX = clientX - rect.left - BOWL_WIDTH / 2;
        // Update the target position ref instead of setting state directly
        targetBowlXRef.current = Math.max(0, Math.min(newX, gameDimensions.width - BOWL_WIDTH));
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        handleMove(e.clientX);
    };

    const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
        if (e.touches.length > 0) {
            handleMove(e.touches[0].clientX);
        }
    };

    const gameLoop = useCallback(() => {
        if (gameOver || gameDimensions.width === 0) return;

        // Smoothly move the bowl towards the target position
        const smoothingFactor = 0.1;
        const distance = targetBowlXRef.current - bowlX;
        const newBowlX = bowlX + distance * smoothingFactor;
        setBowlX(newBowlX);

        setDrops(prevDrops => {
            const newDrops = prevDrops
                .map(drop => ({ ...drop, y: drop.y + 5 }))
                .filter(drop => {
                    // Use the new, interpolated bowl position for collision detection
                    const caught = drop.y > gameDimensions.height - 50 && drop.y < gameDimensions.height - 30 && drop.x > newBowlX && drop.x < newBowlX + BOWL_WIDTH;
                    if (caught) {
                        setScore(s => s + 1);
                        return false;
                    }
                    return drop.y < gameDimensions.height;
                });

            if (Math.random() < 0.05) {
                newDrops.push({
                    id: Date.now(),
                    x: Math.random() * (gameDimensions.width - DROP_WIDTH),
                    y: -20,
                });
            }
            return newDrops;
        });

        animationFrameId.current = requestAnimationFrame(gameLoop);
    }, [bowlX, gameOver, gameDimensions]);

    useEffect(() => {
        if (gameStarted && !gameOver) {
            animationFrameId.current = requestAnimationFrame(gameLoop);
        }
        return () => {
            if(animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
        };
    }, [gameLoop, gameStarted, gameOver]);

    useEffect(() => {
        if (score >= WIN_SCORE) {
            setGameOver(true);
            setTimeout(onGameWin, 2000);
        }
    }, [score, onGameWin]);

    return (
        <section className="min-h-screen bg-pastel-blue flex flex-col items-center justify-center py-12 px-4">
             <h2 className="font-display text-3xl md:text-6xl text-white mb-4 text-center">Help me fix the cream!</h2>
             <p className="text-white text-lg md:text-xl mb-6 text-center">Catch {WIN_SCORE} milk drops!</p>
             <div className="w-full max-w-lg">
                {!gameStarted ? (
                    <div className="relative bg-gray-200 rounded-lg shadow-2xl overflow-hidden w-full aspect-[5/6] flex items-center justify-center">
                         <button
                            onClick={() => setGameStarted(true)}
                            className="font-display bg-butter-yellow text-white text-xl px-8 py-4 md:text-2xl md:px-10 md:py-5 rounded-full shadow-lg transition-transform transform hover:scale-105 hover:animate-jiggle focus:outline-none focus:ring-4 focus:ring-yellow-300 z-10">
                            Play
                        </button>
                    </div>
                ) : (
                    <div 
                        ref={gameAreaRef} 
                        onMouseMove={handleMouseMove}
                        onTouchMove={handleTouchMove}
                        className="relative bg-gray-200 rounded-lg shadow-2xl overflow-hidden w-full aspect-[5/6]"
                    >
                        {gameDimensions.width > 0 && (
                            <>
                                {gameOver ? (
                                    <div className="w-full h-full flex flex-col items-center justify-center">
                                        <Confetti />
                                        <h3 className="font-display text-2xl md:text-4xl text-gray-700 z-10 text-center p-4">Yay! Whipping cream kembali!</h3>
                                    </div>
                                ) : (
                                    <>
                                        {drops.map(drop => (
                                            <div key={drop.id} className="absolute w-5 h-5 bg-white rounded-full" style={{ left: drop.x, top: drop.y, clipPath: 'ellipse(50% 60% at 50% 50%)' }} />
                                        ))}

                                        {/* Bowl SVG */}
                                        <svg className="absolute" style={{ left: bowlX, bottom: 10, width: `${BOWL_WIDTH}px` }}>
                                            <path d="M 0 20 Q 50 50 100 20 L 90 0 L 10 0 Z" fill="#FFD166" />
                                        </svg>

                                        <div className="absolute top-4 right-4 font-display text-xl md:text-2xl text-gray-600 bg-white/70 px-4 py-2 rounded-lg">Score: {score}</div>
                                    </>
                                )}
                            </>
                        )}
                    </div>
                )}
             </div>
        </section>
    );
};

export default GameSection;