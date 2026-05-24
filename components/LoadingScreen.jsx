'use client';

import { useState, useEffect } from 'react';
import { Sparkles, X } from 'lucide-react';

export default function LoadingScreen({ onComplete }) {
  const [showContent, setShowContent] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Show loading photo immediately
    setShowContent(true);
    
    // After 6.5 seconds, show modal
    const modalTimer = setTimeout(() => {
      setShowModal(true);
    }, 6500);

    return () => clearTimeout(modalTimer);
  }, []);

  const handleFindTable = () => {
    setFadeOut(true);
    setTimeout(() => {
      onComplete();
    }, 500);
  };

  return (
    <div className={`fixed inset-0 z-50 bg-gradient-to-br from-[#FFFBF7] via-[#FDF8F3] to-[#F5EDE4] transition-opacity duration-500 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
      {/* Loading Photo */}
      <div className={`flex items-center justify-center min-h-screen transition-all duration-1500 ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <div className="relative max-w-4xl mx-auto px-4">
          {/* Beautiful photo container with elegant frame */}
          <div className="relative">
            {/* Elegant frame with gradient border */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 via-[#C9A227]/15 to-[#B8960C]/10 rounded-3xl blur-xl"></div>
            <div className="relative bg-white rounded-3xl shadow-[0_25px_80px_-12px_rgba(0,0,0,0.15)] p-2">
              {/* Photo display */}
              <div className="relative overflow-hidden rounded-2xl">
                <img 
                  src="/loading-photo.jpeg" 
                  alt="Welcome" 
                  className="w-full h-auto max-h-[70vh] object-cover"
                />
                {/* Elegant overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                
                {/* Subtle shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-50 animate-shimmer"></div>
              </div>
            </div>
            
            {/* Decorative corner elements */}
            <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-[#D4AF37]/40 rounded-tl-lg"></div>
            <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-[#D4AF37]/40 rounded-tr-lg"></div>
            <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-[#D4AF37]/40 rounded-bl-lg"></div>
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-[#D4AF37]/40 rounded-br-lg"></div>
          </div>
          
          {/* Subtle loading indicator */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2">
              <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse animation-delay-200"></div>
              <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse animation-delay-400"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className={`fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4 transition-all duration-500 ${showModal ? 'opacity-100' : 'opacity-0'}`}>
          <div className={`bg-white/95 backdrop-blur-sm rounded-3xl shadow-[0_20px_60px_-12px_rgba(0,0,0,0.15)] border border-[#EBE0D4]/50 p-8 max-w-md w-full transition-all duration-500 ${showModal ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'}`}>
            {/* Close button */}
            <button
              onClick={handleFindTable}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-cream-100 flex items-center justify-center hover:bg-cream-200 transition-colors"
            >
              <X size={16} className="text-stone-500" strokeWidth={1.5} />
            </button>

            {/* Modal content */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#D4AF37]/20 to-[#C9A227]/10 rounded-2xl mb-6">
                <Sparkles size={32} className="text-[#B8960C]" strokeWidth={1.5} />
              </div>
              
              <h2 className="font-serif text-3xl text-stone-800 mb-3">Welcome</h2>
              <p className="text-stone-600 mb-8">Find your table for tonight's celebration</p>
              
              <button
                onClick={handleFindTable}
                className="w-full py-4 px-8 bg-stone-800 text-white font-medium text-sm tracking-wide rounded-2xl shadow-lg shadow-stone-800/20 hover:bg-stone-700 hover:shadow-xl hover:shadow-stone-800/25 active:scale-[0.98] transition-all duration-300 ease-out"
              >
                Find Your Table
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animation-delay-200 {
          animation-delay: 200ms;
        }
        .animation-delay-400 {
          animation-delay: 400ms;
        }
        .animate-shimmer {
          animation: shimmer 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
