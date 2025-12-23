
import React, { useState, useMemo, useEffect } from 'react';
import { Search, SlidersHorizontal, Info, AlertTriangle, ChevronUp, Zap, BrainCircuit, Skull, Sparkles } from 'lucide-react';
import { CHARACTERS } from './constants';
import { Character, SpicinessLevel } from './types';
import CharacterCard from './components/CharacterCard';
import CharacterModal from './components/CharacterModal';

const App: React.FC = () => {
  const [selectedChar, setSelectedChar] = useState<Character | null>(null);
  const [search, setSearch] = useState("");
  const [spicyFilter, setSpicyFilter] = useState<SpicinessLevel>(0);
  const [sortBy, setSortBy] = useState<"name" | "power" | "spicy">("power");
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredAndSortedChars = useMemo(() => {
    let result = CHARACTERS.filter(c => 
      (c.name.toLowerCase().includes(search.toLowerCase()) || 
       c.title.toLowerCase().includes(search.toLowerCase()) ||
       c.fact.toLowerCase().includes(search.toLowerCase())) && 
      (spicyFilter === 0 || c.spicy === spicyFilter)
    );

    result.sort((a, b) => {
      if (sortBy === "power") return b.power - a.power;
      if (sortBy === "spicy") return b.spicy - a.spicy;
      return a.name.localeCompare(b.name);
    });

    return result;
  }, [search, spicyFilter, sortBy]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-orange-500 selection:text-white">
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-5%] left-[-5%] w-[50%] h-[50%] bg-orange-600 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-red-800 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Header - Mobile Friendly */}
      <header className="relative pt-12 pb-8 px-6 border-b border-slate-900 bg-slate-900/50 backdrop-blur-md z-20">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-[9px] font-black uppercase tracking-[0.2em] mb-4">
            <Sparkles size={10} /> Secure Villain Database v2.5
          </div>
          <h1 className="text-4xl sm:text-7xl font-black font-orbitron italic tracking-tighter mb-4 leading-none">
            <span className="text-white">TERAS 247</span>
            <span className="block mt-1 bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">MADNESS</span>
          </h1>
          <p className="text-sm sm:text-xl text-slate-500 max-w-lg font-bold leading-tight">
            AI 빌런 30인의 기밀 데이터 아카이브. <br className="sm:hidden" />
            <span className="text-slate-400 italic">"Cute Monster" 비주얼 변이 탑재</span>
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 relative z-10">
        {/* Mobile Search/Filter Area */}
        <div className="space-y-4 mb-10">
          <div className="relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-orange-500 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="빌런 이름 검색..." 
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-4 pl-14 pr-4 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all font-bold text-base placeholder:text-slate-700 text-white"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            <div className="shrink-0 flex items-center gap-2 bg-slate-900 px-4 py-3 rounded-xl border border-slate-800">
              <SlidersHorizontal size={14} className="text-orange-500" />
              <select 
                className="bg-transparent focus:outline-none font-black text-[10px] text-slate-400 uppercase tracking-widest cursor-pointer"
                onChange={(e) => setSpicyFilter(Number(e.target.value) as SpicinessLevel)}
              >
                <option value="0">All Spiciness</option>
                <option value="1">Mild 맛</option>
                <option value="2">Normal 맛</option>
                <option value="3">Spicy 맛</option>
                <option value="4">Hot 맛</option>
                <option value="5">Nuclear 맛</option>
              </select>
            </div>

            <div className="shrink-0 flex items-center gap-2 bg-slate-900 px-4 py-3 rounded-xl border border-slate-800">
              <Info size={14} className="text-yellow-400" />
              <select 
                className="bg-transparent focus:outline-none font-black text-[10px] text-slate-400 uppercase tracking-widest cursor-pointer"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
              >
                <option value="power">Combat Power</option>
                <option value="spicy">Heat Index</option>
                <option value="name">Alphabetical</option>
              </select>
            </div>
          </div>
        </div>

        {/* Grid Area - Tighter for Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAndSortedChars.length > 0 ? (
            filteredAndSortedChars.map((char, index) => (
              <div key={char.id} className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: `${index * 30}ms` }}>
                <CharacterCard 
                  char={char}
                  onClick={setSelectedChar}
                />
              </div>
            ))
          ) : (
            <div className="col-span-full py-24 text-center">
              <div className="inline-flex p-8 rounded-full bg-slate-900 border border-slate-800 mb-6">
                <Search size={48} className="text-slate-700" />
              </div>
              <h3 className="text-xl font-black text-slate-500 uppercase tracking-widest font-orbitron">No Entity Found</h3>
              <button 
                onClick={() => {setSearch(""); setSpicyFilter(0);}}
                className="mt-6 px-6 py-3 bg-orange-500/10 text-orange-500 rounded-xl font-black text-[10px] uppercase tracking-widest border border-orange-500/20"
              >
                Reset Scanner
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Floating Action Button */}
      {showScrollTop && (
        <button 
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-4 bg-orange-600 text-white rounded-full shadow-2xl shadow-orange-900/40 hover:scale-110 active:scale-95 transition-all"
        >
          <ChevronUp size={24} strokeWidth={3} />
        </button>
      )}

      {/* Modal Overlay */}
      {selectedChar && (
        <CharacterModal 
          char={selectedChar} 
          onClose={() => setSelectedChar(null)} 
        />
      )}

      {/* Simplified Mobile Footer */}
      <footer className="relative mt-24 py-12 px-6 border-t border-slate-900 bg-slate-900/40">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-6 text-center">
          <div>
            <h2 className="text-2xl font-black font-orbitron italic text-white mb-1">TERAS 247</h2>
            <p className="text-slate-600 text-[9px] font-black uppercase tracking-[0.3em]">Legendary Intelligence Division</p>
          </div>
          
          <div className="flex gap-6">
            <Zap className="text-slate-700" size={18} />
            <BrainCircuit className="text-slate-700" size={18} />
            <Skull className="text-slate-700" size={18} />
          </div>

          <p className="text-slate-700 text-[10px] font-bold max-w-xs uppercase tracking-tight">
            Caution: High-exposure to character data may result in 24/7 project servitude.
          </p>
        </div>
      </footer>
      
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default App;
