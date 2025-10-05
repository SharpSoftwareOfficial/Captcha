'use client'; 

import React, { useState } from 'react';
import CaptchaComponent from '../components/CaptchaComponent';

const Home: React.FC = () => {
  const [isUserVerified, setIsUserVerified] = useState(false);
  
  // Handles the boolean result from the Captcha component
  const handleCaptchaVerify = (isVerified: boolean) => {
    setIsUserVerified(isVerified);
  };

  return (
    // Tailwind classes for full screen height (min-h-screen) and centering (flex, items-center, justify-center)
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6">
      <div className="flex flex-col items-center space-y-8 p-10 bg-white shadow-xl rounded-lg max-w-md w-full">
        {/* REQUESTED TITLE */}
        <h1 className="text-3xl font-bold text-gray-800">Application Login Page</h1>
        
        <CaptchaComponent 
            onVerify={handleCaptchaVerify} 
            captchaLength={5} 
        />
        
        <hr className="w-full border-t border-gray-300" />
        
        <div className="min-h-[50px] text-lg font-semibold">
          {isUserVerified ? (
            <div className="text-green-600 flex flex-col items-center space-y-3">
              <span>✅ Verified! Welcome to the Robot-Free Zone.</span>
              <button 
                className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Log In
              </button>
            </div>
          ) : (
            <span className="text-orange-500">
              Please solve the Captcha to continue.
            </span>
          )}
        </div>
      </div>
    </main>
  );
};

export default Home;