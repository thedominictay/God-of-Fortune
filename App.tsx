
import React, { useState } from 'react';
import Roulette from './components/Roulette';

const App: React.FC = () => {
    const [rotation, setRotation] = useState(0);
    const [isSpinning, setIsSpinning] = useState(false);
    const [resultNumber, setResultNumber] = useState<number | null>(null);

    const numberOfSegments = 49;

    const handleSpin = () => {
        if (isSpinning) return;

        setIsSpinning(true);
        setResultNumber(null);

        const winningNumber = Math.floor(Math.random() * numberOfSegments) + 1;
        const degreesPerSegment = 360 / numberOfSegments;
        
        // Angle for the arrow to point at. A positive angle spins the arrow clockwise.
        const stopAngle = (winningNumber - 1) * degreesPerSegment;
        
        // Add multiple full rotations for the spinning effect.
        const fullSpins = 8;

        // Calculate the new total rotation for the arrow.
        // We use the previous rotation value to make subsequent spins continuous.
        // `rotation - (rotation % 360)` resets to the nearest full-circle start.
        const newRotation = (rotation - (rotation % 360)) + (360 * fullSpins) + stopAngle;

        setRotation(newRotation);

        // After 5 seconds (matching the CSS transition), update the state.
        setTimeout(() => {
            setIsSpinning(false);
            setResultNumber(winningNumber);
        }, 5000);
    };

    return (
        <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4 overflow-hidden">
            <div className="text-center mb-8">
                <h1 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2 font-serif tracking-wider" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                    Fortune Roulette
                </h1>
                <p className="text-gray-400">Click the button and test your luck!</p>
            </div>
            
            <div className="relative flex items-center justify-center w-full max-w-sm md:max-w-md">
                <Roulette rotation={rotation} numberOfSegments={numberOfSegments} />
            </div>

            <div className="mt-8 h-24 flex flex-col items-center justify-center">
                {resultNumber !== null && !isSpinning && (
                    <div className="text-center">
                        <p className="text-lg text-gray-300">The winning number is:</p>
                        <p className="text-6xl font-bold text-green-400 animate-pulse">{resultNumber}</p>
                    </div>
                )}
            </div>

            <button
                onClick={handleSpin}
                disabled={isSpinning}
                className="bg-yellow-500 text-red-800 font-bold text-2xl py-4 px-12 rounded-full shadow-lg 
                           transition-all duration-300 transform hover:scale-105 hover:bg-yellow-400 
                           disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed disabled:scale-100"
            >
                {isSpinning ? 'Spinning...' : 'Huat Ah!'}
            </button>
        </div>
    );
};

export default App;
