import { User, AlertCircle, LayoutGrid, Users } from 'lucide-react';

export default function ResultCard({ result, error }) {
  if (!result && !error) {
    return null;
  }

  if (error) {
    return (
      <div className="mt-6 rounded-2xl bg-stone-50 border border-stone-100 p-6 animate-fade-in">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-stone-100 rounded-full flex items-center justify-center flex-shrink-0">
            <AlertCircle size={20} className="text-stone-500" strokeWidth={1.5} />
          </div>
          <div>
            <h3 className="text-sm font-medium text-stone-700 mb-1">
              Sorry, we couldn't find your name
            </h3>
            <p className="text-xs text-stone-500 leading-relaxed">
              Please try entering your full name as it appears on your invitation
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-2xl bg-gradient-to-b from-cream-50 via-white to-cream-50/50 border border-cream-200 p-8 animate-fade-in">
      {/* Top Image */}
      <div className="mb-8">
        <img 
          src="/result-top.jpeg" 
          alt="Welcome" 
          className="w-full h-auto rounded-2xl shadow-lg"
        />
      </div>
      
      {/* Welcome Section */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-champagne-400/10 rounded-full mb-4">
          <User size={26} className="text-champagne-600" strokeWidth={1.5} />
        </div>
        
        <h3 className="font-serif text-2xl md:text-3xl text-stone-800 mb-2">
          Welcome, {result.name}
        </h3>
        <p className="text-stone-500 text-sm italic">
          We're delighted to have you with us
        </p>
      </div>
      
      {/* Elegant Divider */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-cream-300 to-transparent"></div>
        <div className="w-1.5 h-1.5 rounded-full bg-champagne-400/40"></div>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-cream-300 to-transparent"></div>
      </div>
      
      {/* Table Section */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <LayoutGrid size={16} className="text-champagne-500" strokeWidth={1.5} />
          <span className="text-xs text-stone-500 uppercase tracking-[0.15em]">Your Table</span>
        </div>
        
        <p className="text-stone-600 text-sm mb-5">
          Your table has been reserved for you
        </p>
        
        {/* Table Number - The Focus */}
        <div className="inline-block">
          <div className="bg-white rounded-2xl px-12 py-8 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.1)] border border-cream-200">
            <span className="text-xs text-stone-400 uppercase tracking-wider block mb-1">Table</span>
            <span className="font-serif text-6xl md:text-7xl text-stone-800 leading-none">
              {result.table}
            </span>
          </div>
        </div>
        
        {/* Soft Note */}
        <p className="text-stone-400 text-xs mt-6">
          Please proceed at your convenience
        </p>
        
        {/* Table Members Section */}
        {result.tableMembers && result.tableMembers.length > 1 && (
          <div className="mt-8 pt-6 border-t border-cream-200">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users size={16} className="text-champagne-500" strokeWidth={1.5} />
              <span className="text-xs text-stone-500 uppercase tracking-[0.15em]">
                {result.reservedTable || 'Your Table Members'}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-2 max-w-sm mx-auto">
              {result.tableMembers.map((member, index) => (
                <div
                  key={index}
                  className={`text-sm px-3 py-2 rounded-lg ${
                    member.name === result.name
                      ? 'bg-champagne-100 text-champagne-700 font-medium'
                      : 'bg-cream-50 text-stone-600'
                  }`}
                >
                  {member.name}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
