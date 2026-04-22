import React from 'react';
import { FiActivity, FiZap, FiAward, FiCalendar, FiMessageSquare } from 'react-icons/fi';
import PostCard from '@/features/profile/components/PostCard';

const ActivityFeedItem = ({ item }) => {
  const Icon = item.type === 'achievement' ? FiAward : item.type === 'event' ? FiCalendar : FiZap;
  const color = item.type === 'achievement' ? 'var(--theme-warning)' : 'var(--theme-primary)';

  return (
    <div className="flex gap-6 group">
       <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-2xl bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-text-muted)] group-hover:scale-110 group-hover:rotate-6 transition-all shadow-inner" style={{ color: item.type ? color : 'inherit' }}>
             <Icon size={18} />
          </div>
          <div className="flex-1 w-0.5 bg-[var(--theme-border)] my-2 opacity-50" />
       </div>
       <div className="flex-1 pb-10">
          <div className="flex justify-between items-center mb-2">
             <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-text-muted)] italic opacity-60">
                {item.timestamp || 'RECENT_SYNC'}
             </span>
          </div>
          <p className="text-sm font-black text-[var(--theme-text)] italic tracking-tight leading-relaxed">
             {item.content}
          </p>
          {item.meta && (
            <div className="mt-3 flex gap-4">
               {item.meta.map((m, i) => (
                 <span key={i} className="text-[9px] font-black uppercase tracking-widest text-[var(--theme-primary)] bg-[var(--theme-primary)]/5 px-2 py-1 rounded-lg">
                    {m}
                 </span>
               ))}
            </div>
          )}
       </div>
    </div>
  );
};

const Section6_Activity = ({ profileData, isOwner }) => {
  // In a real scenario, we'd fetch these. Use mock data for now.
  const activities = profileData?.recent_activity || [
    { type: 'activity', content: 'Completed phase 1 of System Architecture Synchronization.', timestamp: '12m ago', meta: ['DEV_SYNC', '+15XP'] },
    { type: 'achievement', content: 'Earned "Expert Architect" badge in Game Dev domain.', timestamp: '2h ago', meta: ['ACHIEVEMENT', '+50XP'] },
    { type: 'event', content: 'Attended the Global Game Jam AMA session.', timestamp: '1d ago', meta: ['COMMUNITY_EVENT'] }
  ];

  return (
    <div className="bg-[var(--theme-card)]/50 backdrop-blur-2xl rounded-[3rem] border-2 border-[var(--theme-border)] p-10 hover:border-[var(--theme-primary)]/40 transition-all shadow-sm group">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-6 bg-[var(--theme-primary)] rounded-full" />
          <h3 className="text-xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">Activity_Telemetry.log</h3>
        </div>
        {isOwner && (
          <button className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-primary)] hover:underline italic">EXPORT_LOGS</button>
        )}
      </div>

      <div className="space-y-2">
        {activities.map((item, i) => (
          <ActivityFeedItem key={i} item={item} />
        ))}
      </div>

      <div className="mt-6 pt-8 border-t-2 border-dashed border-[var(--theme-border)]/50 text-center">
         <button className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-all italic">
            LOAD_FULL_MANIFEST_TRACE →
         </button>
      </div>
    </div>
  );
};

export default Section6_Activity;
