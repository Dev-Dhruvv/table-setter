'use client';

import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    window.location.href = '/find-seat';
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FFFBF7] via-[#FDF8F3] to-[#F5EDE4]">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#D4AF37]/20 to-[#C9A227]/10 rounded-2xl mb-4 animate-pulse">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#B8960C]">
            <path d="m12 3 1.5 4.5h4.5l-3.5 2.5L16 15l-4-3-4 3 1.5-5-3.5-2.5h4.5L12 3z"/>
          </svg>
        </div>
        <p className="text-stone-600">Redirecting to find your table...</p>
      </div>
    </div>
  );
}
