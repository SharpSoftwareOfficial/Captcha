'use client'; // Client-side state kullandığımız için bu direktif şart!

import React, { useState } from 'react';
import CaptchaComponent from '@/components/CaptchaComponent';

// Next.js ile Tailwind CSS kullanarak Flex ortalaması yapıyoruz.
const Home: React.FC = () => {
  const [isUserVerified, setIsUserVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Bu sefer doğrulama işlemini backend'e yönlendireceğiz.
  const handleCaptchaVerify = async (userInput: string, captchaKey: string) => {
    setLoading(true);
    
    // ✨ Yeni: Doğrulama isteğini API Route'a gönderiyoruz!
    try {
      const response = await fetch('/api/verify-captcha', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userInput, captchaKey }),
      });

      const data = await response.json();
      
      setIsUserVerified(data.success);
      console.log(`Backend Doğrulama Sonucu: ${data.success}`);
      
    } catch (error) {
      console.error('Doğrulama hatası:', error);
      setIsUserVerified(false);
    } finally {
        setLoading(false);
    }
  };

  return (
    // Flexbox ve Tailwind ile tam ortalama
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6">
      <div className="flex flex-col items-center space-y-8 p-10 bg-white shadow-xl rounded-lg max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-800">Uygulama Giriş Sayfası</h1>
        
        {/* Captcha bileşenini çağırıyoruz ve ona yeni doğrulama fonksiyonumuzu veriyoruz */}
        <CaptchaComponent onVerify={handleCaptchaVerify} captchaLength={5} loading={loading} />
        
        <hr className="w-full border-t border-gray-300" />
        
        <div className="min-h-[50px] text-lg font-semibold">
          {isUserVerified ? (
            <div className="text-green-600 flex flex-col items-center space-y-3">
              <span>✅ Doğrulandı! Robotsuz Bölgeye Hoş Geldiniz.</span>
              <button 
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                disabled={loading}
              >
                Giriş Yap
              </button>
            </div>
          ) : (
            <span className="text-orange-500">
              {loading ? 'Doğrulanıyor...' : 'Lütfen devam etmek için Captcha\'yı çözün.'}
            </span>
          )}
        </div>
      </div>
    </main>
  );
};

export default Home;