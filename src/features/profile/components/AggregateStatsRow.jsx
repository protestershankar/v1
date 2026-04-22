import React from 'react';
import { FiCheckSquare, FiUserCheck, FiUsers, FiBriefcase, FiZap, FiAward } from 'react-icons/fi';

const StatTile = ({ icon: Icon, label, value, color }) => (
  <div className="flex-1 bg-[var(--theme-card)]/50 backdrop-blur-xl border-2 border-[var(--theme-border)] rounded-[2rem] p-6 flex flex-col items-center justify-center gap-3 hover:border-[var(--theme-primary)]/40 hover:-translate-y-1 transition-all group shadow-sm">
    <div 
      className="w-10 h-10 rounded-2xl bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-6 shadow-inner"
      style={{ color: color || 'var(--theme-primary)' }}
    >
      <Icon size={20} strokeWidth={2.5} />
    </div>
    <div className="flex flex-col items-center text-center">
      <span className="text-xl font-black text-[var(--theme-text)] italic tracking-tighter leading-none">
        {value}
      </span>
      <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[var(--theme-text-muted)] mt-1 opacity-60 leading-none">
        {label}
      </span>
    </div>
  </div>
);

const AggregateStatsRow = ({ masterProfile }) => {
  const stats = [
    {
      label: 'Verified Skills',
      value: masterProfile?.verified_skills_count || 0,
      icon: FiCheckSquare,
      color: 'var(--domain-writing)',
    },
    {
      label: 'Sub-Profiles',
      value: masterProfile?.sub_profiles?.length || 0,
      icon: FiUserCheck,
      color: 'var(--theme-primary)',
    },
    {
      label: 'Network Reach',
      value: (masterProfile?.friends_count || 0) + (masterProfile?.followers_count || 0),
      icon: FiUsers,
      color: 'var(--theme-secondary)',
    },
    {
      label: 'Collaborations',
      value: masterProfile?.collaborations_completed || 0,
      icon: FiZap,
      color: 'var(--theme-primary)',
    },
    {
      label: 'Companies',
      value: masterProfile?.companies_count || 0,
      icon: FiBriefcase,
      color: 'var(--domain-dev)',
    },
    {
      label: 'Reputation',
      value: masterProfile?.reputation_score || 0,
      icon: FiAward,
      color: 'var(--domain-esports)',
    },
  ];

  return (
    <div className="flex flex-wrap lg:flex-nowrap gap-4 mb-12">
      {stats.map((stat, idx) => (
        <StatTile key={idx} {...stat} />
      ))}
    </div>
  );
};

export default AggregateStatsRow;
