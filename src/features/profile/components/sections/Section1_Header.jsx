import React from 'react';
import { FiAward, FiStar, FiCpu, FiEdit2 } from 'react-icons/fi';
import { DOMAINS } from '@/shared/constants/domains';

const Section1_Header = ({ profileData, isOwner, onEdit }) => {
  const domain = DOMAINS[profileData?.type] || DOMAINS.dev;
  
  return (
    <div className="relative group">
      {/* Cinematic Background */}
      <div className="absolute inset-0 bg-[var(--theme-card)]/40 backdrop-blur-3xl rounded-[4rem] border-2 border-[var(--theme-border)] group-hover:border-[var(--theme-primary)]/40 transition-all shadow-sm" />
      
      <div className="relative z-10 p-12 flex flex-col md:flex-row items-center md:items-start gap-12">
        {/* Domain Badge / Avatar */}
        <div className="relative">
          <div 
            className="w-32 h-32 md:w-40 md:h-40 rounded-[3rem] bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] flex items-center justify-center shadow-inner group-hover:scale-105 transition-all duration-700" 
            style={{ color: domain.colour }}
          >
            {profileData?.avatar_url ? (
              <img src={profileData.avatar_url} className="w-full h-full object-cover rounded-[3rem]" alt="Sub Profile" />
            ) : (
                <FiCpu size={56} strokeWidth={2.5} className="group-hover:rotate-12 transition-transform" />
            )}
          </div>
          <div 
            className="absolute -bottom-2 -right-2 px-4 py-2 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] text-white shadow-xl italic border-2 border-[var(--theme-bg)]"
            style={{ backgroundColor: domain.colour }}
          >
            {domain.label}
          </div>
        </div>

        {/* Identity Details */}
        <div className="flex-1 text-center md:text-left pt-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">
                {profileData?.username || 'G_SHARD_NULL'}
              </h2>
              <p className="text-[12px] font-black uppercase tracking-[0.4em] text-[var(--theme-primary)] mt-3 italic opacity-80 leading-none">
                {profileData?.primary_role || 'SYSTEM_OPERATOR'}
              </p>
            </div>

            {isOwner && (
              <button 
                onClick={onEdit}
                className="px-6 py-2.5 bg-[var(--theme-bg-alt)] hover:bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-2xl text-[9px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-all flex items-center gap-3 italic"
              >
                <FiEdit2 size={12} />
                Edit_Pulse
              </button>
            )}
          </div>

          {/* Metadata Row */}
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-x-8 gap-y-4 mt-8">
            <div className="flex items-center gap-3">
              <FiStar className="text-[var(--theme-warning)]" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-text)] italic">
                {profileData?.experience_level || 'Beginner'} Level
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {profileData?.secondary_roles?.map((role, i) => (
                <span key={i} className="px-3 py-1 bg-[var(--theme-primary)]/5 border-2 border-[var(--theme-primary)]/20 rounded-full text-[9px] font-black uppercase tracking-widest text-[var(--theme-primary)] italic">
                  {role}
                </span>
              ))}
            </div>
          </div>

          {/* Headline */}
          <div className="mt-8 pt-8 border-t-2 border-dashed border-[var(--theme-border)]/50">
             <p className="text-lg md:text-xl font-black italic tracking-tighter text-[var(--theme-text)] opacity-60 leading-relaxed max-w-3xl">
                "{profileData?.headline || 'Synchronizing credentials with the GzoneSphere network matrix...'}"
             </p>
          </div>
        </div>
      </div>
      
      {/* Decorative Shard */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--theme-primary)]/5 blur-[100px] rounded-full pointer-events-none" />
    </div>
  );
};

export default Section1_Header;
