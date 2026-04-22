import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlusCircle } from 'react-icons/fi';
import { DOMAINS } from '@/shared/constants/domains';
import SubProfileCard from './SubProfileCard';

const DomainOptionCard = ({ domainKey, config }) => {
  const navigate = useNavigate();
  return (
    <div 
      onClick={() => navigate(`/profile/create-sub?domain=${domainKey}`)}
      className="group bg-[var(--theme-card)]/40 border-2 border-[var(--theme-border)] border-dashed rounded-[3rem] p-8 flex flex-col items-center justify-center gap-4 hover:border-[var(--theme-primary)] hover:bg-[var(--theme-primary)]/5 transition-all cursor-pointer opacity-60 hover:opacity-100"
    >
      <div className="w-12 h-12 rounded-2xl bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all shadow-inner" style={{ color: config.colour }}>
         <FiPlusCircle size={24} />
      </div>
      <div className="text-center">
        <span className="block text-xs font-black uppercase tracking-[0.2em] text-[var(--theme-text)] italic">{config.label}</span>
        <span className="block text-[9px] font-black uppercase tracking-[0.1em] text-[var(--theme-text-muted)] mt-1">INITIALIZE_SHARD</span>
      </div>
    </div>
  );
};

const SubProfileGrid = ({ subProfiles, isOwner, username }) => {
  const subProfileList = subProfiles || [];

  if (subProfileList.length === 0 && isOwner) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(DOMAINS).map(([key, config]) => (
          <DomainOptionCard key={key} domainKey={key} config={config} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {subProfileList.map((sub, idx) => (
        <SubProfileCard 
          key={sub.id || idx}
          type={sub.type}
          data={sub}
          isOwnProfile={isOwner}
          username={username}
        />
      ))}
      {isOwner && subProfileList.length > 0 && subProfileList.length < 7 && (
        <div 
          onClick={() => { /* Open domain selector modal or navigate to create */ }}
          className="bg-[var(--theme-card)]/20 border-2 border-[var(--theme-border)] border-dashed rounded-[3.5rem] p-10 flex flex-col items-center justify-center gap-4 hover:border-[var(--theme-primary)]/40 cursor-pointer opacity-40 hover:opacity-80 transition-all min-h-[300px]"
        >
          <FiPlusCircle size={40} className="text-[var(--theme-text-muted)]" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic">ADD_SHARD_FRAGMENT</span>
        </div>
      )}
    </div>
  );
};

export default SubProfileGrid;
