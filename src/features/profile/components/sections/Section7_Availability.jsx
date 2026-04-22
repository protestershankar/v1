import React from 'react';
import { FiClock, FiGlobe, FiUsers, FiDollarSign, FiEdit2 } from 'react-icons/fi';

const AvailabilityItem = ({ icon: Icon, label, value, color }) => (
  <div className="flex items-center gap-6 p-6 bg-[var(--theme-bg-alt)]/60 rounded-[2rem] border-2 border-transparent hover:border-[var(--theme-border)] transition-all group/item shadow-inner">
     <div className="w-10 h-10 rounded-2xl bg-[var(--theme-card)] border-2 border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-text-muted)] group-hover/item:scale-110 group-hover/item:rotate-6 transition-all shadow-sm" style={{ color: color || 'var(--theme-primary)' }}>
        <Icon size={18} />
     </div>
     <div>
        <span className="block text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-60 italic mb-1">{label}</span>
        <span className="block text-sm font-black uppercase tracking-widest text-[var(--theme-text)] italic">{value || 'NOT_SET'}</span>
     </div>
  </div>
);

const Section7_Availability = ({ profileData, isOwner, onEdit }) => {
  const availability = profileData?.availability || {};

  return (
    <div className="bg-[var(--theme-card)]/50 backdrop-blur-2xl rounded-[3rem] border-2 border-[var(--theme-border)] p-10 hover:border-[var(--theme-primary)]/40 transition-all shadow-sm group">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-6 bg-[var(--theme-secondary)] rounded-full" />
          <h3 className="text-xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">Sync_Parameters.sys</h3>
        </div>
        {isOwner && (
          <button onClick={onEdit} className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-primary)] hover:underline italic">RECONFIGURE</button>
        )}
      </div>

      <div className="space-y-6">
        <AvailabilityItem 
          icon={FiGlobe} 
          label="TEMPORAL_ZONE" 
          value={availability.timezone || 'UTC+5:30 (IST)'} 
          color="var(--domain-dev)"
        />
        <AvailabilityItem 
          icon={FiUsers} 
          label="SYNC_PROTOCOL" 
          value={availability.collab_type || 'Hybrid / Remote'} 
          color="var(--theme-secondary)"
        />
        <AvailabilityItem 
          icon={FiClock} 
          label="UPTIME_COMMIT" 
          value={`${availability.weekly_hours || 40} HRS / WEEK`} 
          color="var(--domain-esports)"
        />
        
        {/* Rate info - can be restricted */}
        <div className="pt-6 mt-6 border-t-2 border-dashed border-[var(--theme-border)]/50">
           <div className="flex items-center justify-between p-6 bg-[var(--gp-neutral-900)] rounded-[2rem] border-2 border-white/5 shadow-2xl">
              <div className="flex items-center gap-4">
                 <FiDollarSign className="text-[var(--status-success)]" size={20} />
                 <div>
                    <span className="block text-[9px] font-black uppercase tracking-[0.4em] text-white/30 italic">RATE_EXCHANGE</span>
                    <span className="block text-xl font-black text-white italic tracking-tighter">
                      {availability.show_rate ? `${availability.rate_range || '50-100'} / HR` : 'NEGOTIABLE_SYNC'}
                    </span>
                 </div>
              </div>
              {availability.show_rate ? (
                <div className="w-2 h-2 rounded-full bg-[var(--status-success)] animate-pulse shadow-[0_0_10px_rgba(var(--status-success-rgb),0.5)]" />
              ) : (
                <div className="w-2 h-2 rounded-full bg-white/10" />
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Section7_Availability;
