'use client';

import React, { useState, useCallback, useMemo } from 'react';
import useIsClient from '@/hooks/useIsClient';

// Function to generate a random captcha string (Alphanumeric)
const generateRandomString = (length: number = 6): string => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

// Helper component to render a random, thin line in the SVG
const RandomLine: React.FC<{ width: number, height: number }> = ({ width, height }) => {
    return (
        <line
            x1={Math.random() * width}
            y1={Math.random() * height}
            x2={Math.random() * width}
            y2={Math.random() * height}
            stroke={`hsl(${Math.random() * 360}, 50%, 50%)`}
            strokeWidth={1 + Math.random()}
            opacity={0.7}
        />
    );
};

// Props interface for the Captcha component
interface CaptchaProps {
  // Verifies the result (isCorrect) to the parent component.
  onVerify: (isVerified: boolean) => void; 
  captchaLength?: number;
}

const captchaStyles: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '15px',
  maxWidth: '400px',
  width: '100%',
};

const CaptchaComponent: React.FC<CaptchaProps> = ({ onVerify, captchaLength = 5 }) => {
  const isClient = useIsClient(); // Hydration control
  
  const [captchaText, setCaptchaText] = useState(() => generateRandomString(captchaLength));
  const [userInput, setUserInput] = useState('');
  const [isAttempted, setIsAttempted] = useState(false);

  // Function to refresh the Captcha text
  const refreshCaptcha = useCallback(() => {
    setCaptchaText(generateRandomString(captchaLength));
    setUserInput('');
    setIsAttempted(false);
    onVerify(false); // Reset verification status in parent
  }, [captchaLength, onVerify]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(event.target.value);
    setIsAttempted(false);
  };

  // Client-side verification logic
  const handleVerify = useCallback(() => {
    // Perform case-insensitive comparison
    const isCorrect = userInput.toLowerCase() === captchaText.toLowerCase();
    
    onVerify(isCorrect); 
    setIsAttempted(true);

    // If incorrect, refresh after a short delay for better UX
    if (!isCorrect) {
        setTimeout(refreshCaptcha, 1500); 
    }
  }, [userInput, captchaText, onVerify, refreshCaptcha]);


  // SVG dimensions
  const SVG_WIDTH = 250;
  const SVG_HEIGHT = 80;

  // Memoized SVG elements (rendered only on the client due to useIsClient and random values)
  const svgElements = useMemo(() => {
    if (!isClient) {
        return null;
    }

    const lines = Array.from({ length: 5 }, (_, i) => 
        <RandomLine key={`line-${i}`} width={SVG_WIDTH} height={SVG_HEIGHT} />
    );

    const textElements = captchaText.split('').map((char, index) => {
      const charWidth = SVG_WIDTH / (captchaLength + 1);
      
      return (
        <text
          key={`char-${index}`}
          x={charWidth * (index + 0.7) + Math.random() * 5 - 2.5}
          y={SVG_HEIGHT / 2 + Math.random() * 20 - 10}
          fontSize="35"
          fill={`hsl(${Math.random() * 360}, 60%, 40%)`}
          fontFamily="monospace"
          // Apply random rotation for obfuscation
          transform={`rotate(${Math.random() * 15 - 7.5}, ${charWidth * (index + 0.7)}, ${SVG_HEIGHT / 2})`}
          style={{ userSelect: 'none' }}
        >
          {char}
        </text>
      );
    });

    return [...lines, ...textElements];
  }, [captchaText, captchaLength, isClient]);


  return (
    <div style={captchaStyles}>
      {/* REQUESTED TITLE */}
      <h3 className="text-xl font-semibold text-gray-700">SharpSoftware Captcha</h3> 
      
      <div className="border-2 border-gray-300 rounded-md bg-white mb-2 flex justify-center items-center">
        {isClient ? (
            <svg width={SVG_WIDTH} height={SVG_HEIGHT} viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}>
              {svgElements}
            </svg>
        ) : (
            <div style={{ width: SVG_WIDTH, height: SVG_HEIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
                Loading...
            </div>
        )}
      </div>
      
      <div className="flex gap-2">
        <input
          type="text"
          value={userInput}
          onChange={handleInputChange}
          placeholder="Enter the text above..."
          className="flex-grow p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
        />
        <button 
          onClick={refreshCaptcha}
          className="p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition disabled:opacity-50"
        >
          🔄 Refresh
        </button>
      </div>

      <button 
        onClick={handleVerify}
        disabled={userInput.length === 0}
        className="p-3 bg-green-500 text-white font-bold rounded-md hover:bg-green-600 transition disabled:opacity-50"
      >
        Verify
      </button>
      
    </div>
  );
};

export default CaptchaComponent;