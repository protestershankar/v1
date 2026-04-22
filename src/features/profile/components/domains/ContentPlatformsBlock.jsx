import React from 'react';
import { FiSmartphone, FiBarChart2, FiUsers, FiClock, FiCheckCircle } from 'react-icons/fi';

const PlatformCard = ({ platform }) => (
  <div className="bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[2rem] p-6 flex items-center justify-between group hover:border-[var(--theme-primary)]/40 transition-all shadow-sm">
     <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-primary)] group-hover:scale-110 transition-all shadow-inner">
           <FiSmartphone size={18} />
        </div>
        <div>
           <span className="block text-[8px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-60 italic mb-0.5">PLATFORM</span>
           <span className="block text-sm font-black uppercase tracking-widest text-[var(--theme-text)] italic">{platform.name}</span>
        </div>
     </div>
     <div className="text-right">
        <span className="block text-[8px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-40 mb-1">REACH</span>
        <span className="block text-[11px] font-black uppercase tracking-widest text-[var(--theme-primary)] italic">{platform.sub_count || '<1K'}</span>
     </div>
  </div>
);

const ContentPlatformsBlock = ({ data, isOwner }) => {
  const platforms = data?.content_platforms || [];

  return (
    <div className="bg-[var(--gp-neutral-900)] rounded-[4rem] p-10 md:p-14 text-white border-2 border-white/5 shadow-4xl shadow-black/40 mt-12 group relative overflow-hidden">
      <div className="flex items-center justify-between mb-12 border-b border-white/10 pb-8 opacity-30 relative z-10">
         <div className="flex items-center gap-4">
            <FiBarChart2 size={24} className="text-[var(--theme-primary)]" />
            <h3 className="text-[13px] font-black uppercase tracking-[0.5em] italic leading-none">Media_Analytics.v2</h3>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
        {/* Left: Reach Grid */}
        <div className="space-y-6">
           <label className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30 italic block px-2">BROADCAST_CHANNELS</label>
           <div className="grid grid-cols-1 gap-4">
              {platforms.map((p, i) => (
                <PlatformCard key={i} platform={p} />
              ))}
              {platforms.length === 0 && <p className="text-[10px] uppercase opacity-20 italic">No channels synchronized</p>}
           </div>
        </div>

        {/* Right: Metrics & Intel */}
        <div className="space-y-12">
           <div className="space-y-6">
              <label className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30 italic block px-2">ENGAGEMENT_INTEL</label>
              <div className="grid grid-cols-2 gap-6">
                 <div className="p-6 bg-white/5 rounded-[2rem] border border-white/10 group/stat">
                    <FiUsers className="text-white/20 mb-4 group-hover/stat:text-[var(--theme-primary)] transition-colors" />
                    <span className="block text-[10px] font-black uppercase tracking-widest text-white/40 italic">Avg_Viewers</span>
                    <span className="block text-2xl font-black italic tracking-tighter mt-1">{data?.avg_viewership || '0.0'}</span>
                 </div>
                 <div className="p-6 bg-white/5 rounded-[2rem] border border-white/10 group/stat">
                    <FiClock className="text-white/20 mb-4 group-hover/stat:text-[var(--theme-primary)] transition-colors" />
                    <span className="block text-[10px] font-black uppercase tracking-widest text-white/40 italic">Frequency</span>
                    <span className="block text-xl font-black italic mt-1">{data?.posting_frequency || 'VARIABLE'}</span>
                 </div>
              </div>
           </div>

           {/* Brands */}
           <div className="space-y-6">
              <label className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30 italic block px-2">BRAND_AFFILIATIONS</label>
              <div className="flex flex-wrap gap-3">
                 {data?.brand_collabs?.map((b, i) => (
                   <div key={i} className="flex items-center gap-3 px-5 py-2.5 bg-white/5 border border-white/10 rounded-full">
                      <FiCheckCircle className="text-[var(--status-success)]" size={12} />
                      <span className="text-[10px] font-black uppercase tracking-widest italic">{b.name}</span>
                   </div>
                 ))}
                 {(!data?.brand_collabs || data.brand_collabs.length === 0) && <span className="text-[10px] uppercase opacity-20 italic">Zero affiliations recorded</span>}
              </div>
           </div>
        </div>
      </div>

      <Fi smartphone size={250} className="absolute bottom-[-60px] right-[-60px] opacity-[0.03] text-white -rotate-12 pointer-events-none" />
    </div>
  );
};

export default ContentPlatformsBlock;
