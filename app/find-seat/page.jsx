'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import SearchBox from '@/components/SearchBox';
import LoadingScreen from '@/components/LoadingScreen';

export default function FindSeatPage() {
  const [showLoading, setShowLoading] = useState(true);

  const handleLoadingComplete = () => {
    setShowLoading(false);
  };

  if (showLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  return (
    <main className="min-h-screen relative flex items-center justify-center p-4 md:p-8">
      {/* Luxury cream gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFFBF7] via-[#FDF8F3] to-[#F5EDE4]"></div>
      
      {/* Soft champagne glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#D4AF37]/10 to-transparent rounded-full blur-3xl animate-gentle-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#E8DDD4]/30 to-transparent rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="relative w-full max-w-md">
        {/* Elegant card */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-[0_8px_40px_-12px_rgba(0,0,0,0.06)] border border-[#EBE0D4]/50 p-8 md:p-12">
          
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#D4AF37]/20 to-[#C9A227]/10 rounded-2xl mb-5">
              <Sparkles size={22} className="text-[#B8960C]" strokeWidth={1.5} />
            </div>
            <p className="text-xs font-medium text-stone-500 tracking-[0.3em] uppercase mb-3">Welcome</p>
            <h1 className="font-serif text-3xl md:text-4xl text-stone-800 mb-3">
              We're glad you're here
            </h1>
            <p className="text-stone-500 text-sm leading-relaxed">
              Please enter your name to find your table
            </p>
          </div>

          {/* Search Component */}
          <SearchBox />
        </div>

        {/* Footer */}
        <div className="mt-10 text-center">
          <p className="text-xs text-stone-400">
            With love, the hosts
          </p>
        </div>
      </div>
    </main>
  );
}
