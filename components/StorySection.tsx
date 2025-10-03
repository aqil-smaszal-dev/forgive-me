import React, { useState, useEffect, useRef } from 'react';

const useOnScreen = <T extends Element,>(ref: React.RefObject<T>, rootMargin: string = '0px'): boolean => {
    const [isIntersecting, setIntersecting] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIntersecting(true);
                }
            },
            {
                rootMargin,
            }
        );
        if (ref.current) {
            observer.observe(ref.current);
        }
        return () => {
            if(ref.current) {
                // eslint-disable-next-line react-hooks/exhaustive-deps
                observer.unobserve(ref.current);
            }
        };
    }, [ref, rootMargin]);

    return isIntersecting;
};

const Typewriter: React.FC<{ text: string; start: boolean, className?: string, onComplete?: () => void }> = ({ text, start, className, onComplete }) => {
    const [displayedText, setDisplayedText] = useState('');
    
    useEffect(() => {
        if (start) {
            let i = 0;
            const interval = setInterval(() => {
                setDisplayedText(text.substring(0, i + 1));
                i++;
                if (i > text.length) {
                    clearInterval(interval);
                    onComplete?.();
                }
            }, 100);
            return () => clearInterval(interval);
        }
    }, [start, text, onComplete]);

    return <p className={`font-display overflow-hidden whitespace-nowrap ${className}`}>{displayedText}</p>;
};


const StorySection: React.FC<{ onNextClick: () => void }> = ({ onNextClick }) => {
    const ref1 = useRef<HTMLDivElement>(null);
    const ref2 = useRef<HTMLDivElement>(null);
    const ref3 = useRef<HTMLDivElement>(null);

    const onScreen1 = useOnScreen(ref1, '-200px');
    const onScreen2 = useOnScreen(ref2, '-200px');
    const onScreen3 = useOnScreen(ref3, '-200px');

    const [lastTextComplete, setLastTextComplete] = useState(false);
    const [bgColor, setBgColor] = useState('bg-milk-white');

    useEffect(() => {
        if(onScreen3) setBgColor('bg-soft-pink');
        else if(onScreen2) setBgColor('bg-butter-yellow');
        else if(onScreen1) setBgColor('bg-milk-white');
    }, [onScreen1, onScreen2, onScreen3]);
    
    return (
        <section className={`transition-colors duration-1000 ${bgColor}`}>
            <div ref={ref1} className="min-h-screen flex items-center justify-center p-6 text-center">
                <Typewriter text="Whipping cream akak…" start={onScreen1} className="text-3xl md:text-7xl text-gray-600" />
            </div>
            <div ref={ref2} className="min-h-screen flex items-center justify-center p-6 text-center">
                <Typewriter text="Mad TER tukarkan jadi butter 🧈" start={onScreen2} className="text-3xl md:text-7xl text-white" />
            </div>
            <div ref={ref3} className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
                 <Typewriter text="Mad mitok maaf 🙏" start={onScreen3} className="text-3xl md:text-7xl text-white" onComplete={() => setLastTextComplete(true)} />
                 {lastTextComplete && (
                     <button
                        onClick={onNextClick}
                        className="mt-12 font-display bg-white text-gray-700 text-xl px-8 py-4 md:text-2xl md:px-10 md:py-5 rounded-full shadow-lg transition-transform transform hover:scale-105 hover:animate-jiggle focus:outline-none focus:ring-4 focus:ring-pink-200 animate-fadeIn">
                         Seterusnya
                     </button>
                 )}
            </div>
        </section>
    );
};

export default StorySection;