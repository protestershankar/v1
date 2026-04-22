import React from 'react';
import { FiTarget, FiZap, FiCheckCircle } from 'react-icons/fi';

const Section2_Focus = ({ profileData, isOwner, onEdit }) => {
  const openToOptions = [
    { key: 'open_to_jobs', label: 'Network_Jobs', icon: FiTarget },
    { key: 'open_to_collabs', label: 'Sync_Collabs', icon: FiZap },
    { key: 'open_to_commissions', label: 'Domain_Comms', icon: FiCheckCircle },
  ];

  return (
    <div className="bg-[var(--theme-card)]/50 backdrop-blur-2xl rounded-[3rem] border-2 border-[var(--theme-border)] p-10 hover:border-[var(--theme-primary)]/40 transition-all shadow-sm group">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-6 bg-[var(--theme-primary)] rounded-full" />
          <h3 className="text-xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">Focus_Matrix.ptr</h3>
        </div>
        {isOwner && (
          <button onClick={onEdit} className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-primary)] hover:underline italic">EXTEND_LOGS</button>
        )}
      </div>

      <div className="space-y-10">
        {/* Active Roles */}
        <div className="space-y-4">
          <label className="text-[9px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] opacity-40 italic block px-2">ACTIVE_OPERATIONS</label>
          <div className="flex flex-wrap gap-3">
             {profileData?.active_roles?.map((role, i) => (
                <div key={i} className="px-5 py-2.5 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl text-[10px] font-black uppercase tracking-widest text-[var(--theme-text)] italic group-hover:border-[var(--theme-primary)]/20 transition-all">
                  {role}
                </div>
             ))}
             {(!profileData?.active_roles || profileData.active_roles.length === 0) && (
               <span className="text-[10px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] italic px-2">INITIALIZING_FIELD...</span>
             )}
          </div>
        </div>

        {/* Current Work Focus */}
        <div className="space-y-4">
          <label className="text-[9px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] opacity-40 italic block px-2">CORE_TRAJECTORY</label>
          <p className="text-lg font-black text-[var(--theme-text)] italic opacity-80 leading-relaxed px-2">
            {profileData?.current_focus || "Actively optimizing domain expertise and seeking high-impact platform synchronization."}
          </p>
        </div>

        {/* Availability Toggles (Read-only for public, visual for owner) */}
        <div className="pt-6 border-t-2 border-dashed border-[var(--theme-border)]/50 grid grid-cols-1 md:grid-cols-3 gap-6">
           {openToOptions.map((opt) => (
             <div 
               key={opt.key}
               className={`flex items-center justify-between p-5 rounded-2.5xl border-2 transition-all ${
                 profileData?.[opt.key] 
                   ? 'bg-[var(--theme-primary)]/5 border-[var(--theme-primary)]/30' 
                   : 'bg-[var(--theme-bg-alt)] opacity-40 border-transparent'
               }`}
             >
                <div className="flex items-center gap-3">
                   <opt.icon size={14} className={profileData?.[opt.key] ? 'text-[var(--theme-primary)]' : ''} />
                   <span className="text-[10px] font-black uppercase tracking-widest text-[var(--theme-text)] italic">{opt.label}</span>
                </div>
                {profileData?.[opt.key] && (
                   <div className="w-1.5 h-1.5 rounded-full bg-[var(--status-success)] animate-pulse" />
                )}
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Section2_Focus;
