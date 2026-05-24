'use client';

import { useState, useEffect } from 'react';
import { Search, Loader2 } from 'lucide-react';
import ResultCard from './ResultCard';

export default function SearchBox() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Warm up server cache in background when page loads
  useEffect(() => {
    fetch('/api/search?warmup=1').catch(() => {});
  }, []);

  const handleSearch = async () => {
    if (!query.trim()) {
      setResult(null);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(
        `/api/search?name=${encodeURIComponent(query)}`
      );
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Something went wrong');
      } else {
        setResult(data);
      }
    } catch (err) {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="w-full">
      {/* Input with icon */}
      <div className="relative group">
        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-stone-400 group-focus-within:text-[#C9A227] transition-colors duration-300">
          <Search size={20} strokeWidth={1.5} />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter your full name"
          className="w-full pl-14 pr-5 py-5 text-base bg-[#FFFBF7]
                     border border-[#EBE0D4] rounded-2xl
                     focus:outline-none focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/10
                     transition-all duration-300
                     placeholder:text-stone-400"
          autoComplete="off"
        />
      </div>

      {/* Elegant button */}
      <button
        onClick={handleSearch}
        disabled={loading || !query.trim()}
        className="mt-5 w-full py-4 px-8 bg-stone-800
                   text-white font-medium text-sm tracking-wide rounded-2xl
                   shadow-lg shadow-stone-800/15
                   hover:bg-stone-700 hover:shadow-xl hover:shadow-stone-800/20
                   active:scale-[0.98]
                   disabled:opacity-40 disabled:cursor-not-allowed
                   transition-all duration-300 ease-out"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 size={18} className="animate-spin" />
            Searching...
          </span>
        ) : (
          <span>Find My Table</span>
        )}
      </button>

      {/* Result */}
      <div className="mt-6">
        <ResultCard result={result} error={error} />
      </div>
    </div>
  );
}
