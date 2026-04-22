import React from 'react';
import { FiCpu, FiLayers, FiSettings, FiPlus } from 'react-icons/fi';

const ProficiencyBar = ({ level }) => {
  const levels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
  const index = levels.indexOf(level) + 1;
  const percentage = (index / 4) * 100;
  
  return (
    <div className="w-full space-y-1.5 mt-2">
      <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] opacity-40 italic">
        <span>LVL_{index}</span>
        <span>{level}</span>
      </div>
      <div className="h-1 bg-[var(--theme-bg-alt)] rounded-full overflow-hidden p-0.5 border border-[var(--theme-border)]/50">
        <div 
          className="h-full bg-[var(--theme-primary)] rounded-full shadow-[0_0_8px_rgba(var(--theme-primary-rgb),0.5)] transition-all duration-1000"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

const Section4_Tools = ({ profileData, isOwner }) => {
  const tools = profileData?.tools || [];

  return (
    <div className="bg-[var(--theme-text)] rounded-[3rem] p-10 text-[var(--theme-bg)] border-2 border-white/5 shadow-2xl shadow-black/20 group relative overflow-hidden">
      <div className="flex items-center justify-between mb-10 border-b border-white/10 pb-6 opacity-30">
        <div className="flex items-center gap-4">
          <FiLayers size={18} />
          <h3 className="text-[11px] font-black uppercase tracking-[0.5em] italic leading-none">Tool_Stack.cfg</h3>
        </div>
        {isOwner && (
          <button className="text-[10px] font-black uppercase tracking-[0.4em] hover:text-[var(--theme-primary)] hover:underline italic">ADD_TOOL</button>
        )}
      </div>

      <div className="space-y-8 relative z-10">
        {tools.map((tool, i) => (
          <div key={i} className="space-y-2 group/tool">
             <div className="flex items-center justify-between">
                <span className="text-sm font-black uppercase tracking-tighter italic text-white group-hover/tool:text-[var(--theme-primary)] transition-colors">
                  {tool.name}
                </span>
                <FiSettings size={12} className="opacity-20 group-hover/tool:rotate-90 transition-transform" />
             </div>
             <ProficiencyBar level={tool.proficiency} />
          </div>
        ))}
        {tools.length === 0 && (
          <div className="py-12 text-center opacity-20">
             <p className="text-[9px] font-black uppercase tracking-[0.5em] italic">No active toolsets indexed</p>
          </div>
        )}
        {isOwner && (
          <button className="w-full py-4 bg-white/5 border-2 border-dashed border-white/10 rounded-2xl flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/40 transition-all italic mt-4">
             <FiPlus size={14} /> REGISTER_MODULE
          </button>
        )}
      </div>

      <FiCpu size={180} className="absolute bottom-[-50px] left-[-70px] opacity-[0.03] text-white rotate-12 transition-transform duration-[10s] group-hover:rotate-45 pointer-events-none" />
    </div>
  );
};

export default Section4_Tools;
