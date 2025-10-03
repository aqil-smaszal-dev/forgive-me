
import React from 'react';

const Confetti: React.FC = () => {
    const confettiPieces = Array.from({ length: 50 }).map((_, i) => {
        const style = {
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
            transform: `rotate(${Math.random() * 360}deg)`,
        };
        const colors = ['bg-butter-yellow', 'bg-soft-pink', 'bg-pastel-blue'];
        const color = colors[i % colors.length];

        return (
            <div
                key={i}
                className={`absolute top-0 w-3 h-3 ${color} animate-confetti-fall`}
                style={style}
            />
        );
    });

    return <div className="absolute inset-0 w-full h-full overflow-hidden z-20">{confettiPieces}</div>;
};

export default Confetti;
