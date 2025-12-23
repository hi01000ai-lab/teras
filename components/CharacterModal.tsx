
import React from 'react';
import { FileText, BrainCircuit, X, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { Character } from '../types';

interface CharacterModalProps {
  char: Character;
  onClose: () => void;
}

const CharacterModal: React.FC<CharacterModalProps> = ({ char, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-950 animate-in fade-in duration-300 overflow-hidden" onClick={onClose}>
      {/* Mobile Top Header */}
      <div className="flex items-center justify-between p-5 bg-slate-900 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${char.monsterColor} flex items-center justify-center text-white text-2xl shadow-lg border border-white/20`}>
            {char.icon}
          </div>
          <div>
            <h2 className="text-lg font-black text-white font-orbitron leading-none">{char.name}</h2>
            <p className="text-[10px] text-orange-400 font-black uppercase tracking-[0.2em] mt-1.5">{char.title}</p>
          </div>
        </div>
        <button 
          onClick={onClose} 
          className="p-3 bg-slate-800 rounded-full text-white/70 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      <div className="flex-grow overflow-y-auto" onClick={e => e.stopPropagation()}>
        {/* Monster Visual Section */}
        <div className={`relative aspect-square bg-gradient-to-br ${char.monsterColor} flex items-center justify-center overflow-hidden`}>
          <div className="absolute inset-0 bg-black/20" />
          
          <div className="relative group">
            <div className="absolute inset-0 bg-white/30 blur-[60px] rounded-full animate-pulse" />
            <div className="w-56 h-56 rounded-full border-8 border-white/20 flex items-center justify-center bg-white/10 backdrop-blur-xl relative shadow-[0_0_80px_rgba(255,255,255,0.2)]">
              <div className="text-[8rem] transform hover:scale-110 transition-transform duration-500 drop-shadow-2xl animate-bounce">
                {char.monsterEmoji}
              </div>
            </div>
          </div>
          
          {/* Label Overlay */}
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end pointer-events-none">
            <div className="bg-black/60 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20">
              <span className="text-[10px] font-black text-orange-400 uppercase tracking-widest block mb-1">Entity: {char.monsterName}</span>
              <span className="text-white text-xs font-black flex items-center gap-2">
                <Sparkles size={14} className="text-yellow-400" /> MONSTER VARIANT ACTIVE
              </span>
            </div>
            <div className="bg-black/60 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20">
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Combat Power</span>
               <span className="text-yellow-400 text-lg font-black font-orbitron">{char.power}</span>
            </div>
          </div>
        </div>

        {/* Intelligence Section */}
        <div className="p-8 space-y-10 bg-slate-950 pb-40">
          <section className="space-y-4">
             <div className="flex items-center gap-2 text-slate-500">
               <FileText size={18} />
               <h4 className="text-[11px] font-black uppercase tracking-[0.3em]">Villain Fact</h4>
             </div>
             <p className="text-slate-100 text-xl leading-relaxed font-bold italic border-l-4 border-orange-500 pl-6 py-2">
               "{char.fact}"
             </p>
          </section>

          {/* Analysis Cards */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-red-500">
              <BrainCircuit size={22} />
              <h4 className="text-sm font-black uppercase font-orbitron tracking-tight">Intelligence Report</h4>
            </div>

            <div className="space-y-5">
              <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-[2rem] shadow-lg">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 block">Monster Threat Level</span>
                <p className="text-slate-200 text-base leading-relaxed font-medium">{char.analysis.threatAssessment}</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-[2rem] shadow-lg">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 block">Hidden Weakness</span>
                <p className="text-slate-200 text-base leading-relaxed font-medium">{char.analysis.hiddenWeakness}</p>
              </div>
              <div className="bg-orange-600/10 border border-orange-500/20 p-6 rounded-[2rem] shadow-[0_0_30px_rgba(249,115,22,0.05)]">
                <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-3 block">Survival Protocol</span>
                <p className="text-orange-400 font-black text-lg leading-relaxed">{char.analysis.recommendedCounter}</p>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-slate-900 p-6 rounded-3xl flex flex-col items-center border border-slate-800">
                <Zap size={20} className="text-yellow-400 mb-2" />
                <span className="text-[9px] font-black text-slate-500 uppercase">Special Move</span>
                <span className="text-white font-bold text-center mt-1 leading-tight text-sm">{char.skill}</span>
             </div>
             <div className="bg-slate-900 p-6 rounded-3xl flex flex-col items-center border border-slate-800">
                <ShieldCheck size={20} className="text-blue-400 mb-2" />
                <span className="text-[9px] font-black text-slate-500 uppercase">Class</span>
                <span className="text-white font-bold mt-1 text-sm">{char.spicy >= 4 ? 'OMEGA VILLA' : 'ULTRA HERO'}</span>
             </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-8 bg-slate-950/90 backdrop-blur-xl border-t border-slate-900 flex gap-4 z-10">
        <button 
          onClick={onClose}
          className="flex-1 bg-slate-100 hover:bg-white text-slate-950 font-black py-5 rounded-[1.5rem] transition-all font-orbitron text-sm uppercase tracking-widest shadow-[0_10px_40px_rgba(255,255,255,0.1)] active:scale-95"
        >
          CLOSE ARCHIVE
        </button>
      </div>
    </div>
  );
};

export default CharacterModal;
