import React from 'react';
import { FiShield, FiArrowRight } from 'react-icons/fi';

/**
 * SkillHoverCard — Compact profile summary on hover.
 * Shows top skill and trust level.
 */
export default function SkillHoverCard({ user }) {
    if (!user) return null;

    return (
        <div className="w-80 bg-white border-2 border-gray-50 rounded-[2.5rem] shadow-3xl p-8 font-body animate-in zoom-in-95 duration-300">
             <div className="flex items-center gap-6 mb-8">
                 <div className="w-16 h-16 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-xl">
                      {user.name.charAt(0)}
                 </div>
                 <div>
                     <h4 className="text-lg font-black text-gray-950 uppercase tracking-tighter italic leading-none">{user.name}</h4>
                     <p className="text-[9px] font-black text-violet-600 uppercase tracking-widest mt-1 italic">{user.primaryFacade || 'Elite Contributor'}</p>
                 </div>
             </div>

             <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between p-4 bg-[var(--theme-bg-alt)] rounded-2xl border border-[var(--theme-border)]">
                       <span className="text-[9px] font-black text-[var(--theme-text-muted)] uppercase tracking-widest italic">Top Skill</span>
                       <span className="text-[11px] font-black text-[var(--theme-text)] uppercase italic tracking-tight">{user.topSkill || 'UE5 Engineering'}</span>
                  </div>
             </div>

             <div className="flex items-center gap-3 mb-8">
                  <div className={`px-4 py-2 rounded-xl text-[8px] font-black uppercase tracking-widest italic ${user.isHireable ? 'bg-[var(--color-success-soft)] text-[var(--color-success)]' : 'bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)]'}`}>
                       {user.isHireable ? 'Available' : 'Visible'}
                  </div>
                  <div className="px-4 py-2 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-xl text-[8px] font-black uppercase tracking-widest italic flex items-center gap-2">
                       <FiShield size={10} /> Verified
                  </div>
             </div>

             <button className="w-full py-4 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-[var(--theme-primary)] transition-all flex items-center justify-center gap-2 italic">
                  View Profile <FiArrowRight size={14} />
             </button>
        </div>
    );
}
