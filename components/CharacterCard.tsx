
import React, { useState } from 'react';
import { Character } from '../types';
import { Sparkles, Ghost, Trophy } from 'lucide-react';

interface CharacterCardProps {
  char: Character;
  onClick: (char: Character) => void;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ char, onClick }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped(!isFlipped);
  };

  return (
    <div 
      className="perspective-1000 w-full h-[460px] cursor-pointer group active:scale-95 transition-transform"
      onClick={() => onClick(char)}
    >
      <div 
        className={`relative w-full h-full transition-transform duration-700 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}
      >
        {/* Front of Card (Human Intel) */}
        <div className="absolute inset-0 backface-hidden bg-slate-900 border-2 border-slate-800 rounded-[2.5rem] p-6 shadow-2xl flex flex-col justify-between overflow-hidden">
          <div className="absolute -top-10 -right-10 p-10 opacity-5">
            <div className="scale-[5] text-slate-400">{char.icon}</div>
          </div>

          <div className="z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${char.monsterColor} flex items-center justify-center text-white text-2xl shadow-lg border-2 border-white/20`}>
                {char.icon}
              </div>
              <div>
                <h3 className="text-xl font-black text-white leading-tight">{char.name}</h3>
                <p className="text-[10px] text-orange-500 font-black uppercase tracking-widest mt-1">{char.title}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-5 bg-slate-950/80 rounded-[1.5rem] border border-slate-800/50 backdrop-blur-sm">
                <p className="text-sm text-slate-300 italic leading-relaxed font-medium">
                  "{char.fact}"
                </p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] font-black text-slate-500 tracking-widest">
                  <span>DANGER LEVEL</span>
                  <span className="text-orange-500">LV. {char.spicy}</span>
                </div>
                <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="h-full bg-gradient-to-r from-yellow-500 via-orange-500 to-red-600 transition-all duration-1000" 
                    style={{ width: `${(char.spicy / 5) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="z-10 mt-auto pt-6">
            <button 
              onClick={handleFlip}
              className="w-full py-4 bg-orange-600/10 hover:bg-orange-600/20 text-orange-500 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border border-orange-500/20 transition-all flex items-center justify-center gap-2 mb-4"
            >
              <Ghost size={14} className="animate-pulse" /> Reveal Monster
            </button>
            <div className="flex justify-between items-center px-2">
               <span className="text-[9px] text-slate-600 font-black uppercase tracking-tighter">Combat Power</span>
               <span className="text-yellow-500 font-orbitron text-sm font-black">{char.power} PTS</span>
            </div>
          </div>
        </div>

        {/* Back of Card (Monster Form) */}
        <div className={`absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br ${char.monsterColor} border-4 border-white/30 rounded-[2.5rem] p-8 shadow-[0_0_60px_rgba(255,255,255,0.1)] flex flex-col items-center justify-center text-center`}>
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-white/40 blur-3xl rounded-full opacity-40 animate-pulse" />
            <div className="w-40 h-40 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-[7rem] shadow-inner border-4 border-white/30 relative">
              <span className="animate-bounce inline-block">
                {char.monsterEmoji}
              </span>
            </div>
          </div>
          <h4 className="text-2xl font-black text-white font-orbitron mb-2 tracking-tighter uppercase drop-shadow-lg">{char.monsterName}</h4>
          <p className="text-white font-black text-[10px] uppercase tracking-[0.3em] mb-8 opacity-90">
            Form: {char.name} Variant
          </p>
          
          <div className="w-full space-y-3">
            <div className="bg-black/30 backdrop-blur-md py-3 rounded-2xl border border-white/20">
               <span className="text-white text-[10px] font-black tracking-widest uppercase">
                 Class: {char.spicy >= 4 ? 'Legendary Villain' : 'Ultra Hero'}
               </span>
            </div>
            <button 
              onClick={handleFlip}
              className="w-full py-3 text-white font-black text-xs uppercase tracking-[0.2em] border border-white/20 rounded-2xl hover:bg-white/10"
            >
              Back to Human Info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterCard;
