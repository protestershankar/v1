import React from 'react';
import { FiBriefcase, FiUsers, FiCalendar, FiCheckCircle } from 'react-icons/fi';
import { useProfile } from '@/services/mutators/useProfile';

const ToggleButton = ({ active, onClick, icon: Icon, label, description }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-between p-6 rounded-[2rem] border-2 transition-all group ${
      active 
        ? 'bg-[var(--theme-primary)]/10 border-[var(--theme-primary)] shadow-[0_0_20px_rgba(var(--theme-primary-rgb),0.1)]' 
        : 'bg-[var(--theme-card)] border-[var(--theme-border)] hover:border-[var(--theme-primary)]/40'
    }`}
  >
    <div className="flex items-center gap-5">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
        active 
          ? 'bg-[var(--theme-primary)] text-white scale-110 rotate-6 shadow-lg' 
          : 'bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] group-hover:bg-[var(--theme-bg)]'
      }`}>
        <Icon size={22} />
      </div>
      <div className="text-left">
        <span className={`block text-xs font-black uppercase tracking-[0.2em] italic ${
          active ? 'text-[var(--theme-primary)]' : 'text-[var(--theme-text)]'
        }`}>
          {label}
        </span>
        <span className="block text-[10px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] opacity-60 mt-0.5">
          {description}
        </span>
      </div>
    </div>
    <div className={`w-12 h-6 rounded-full relative transition-colors ${
      active ? 'bg-[var(--theme-primary)]' : 'bg-[var(--theme-bg-alt)]'
    }`}>
      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all transform ${
        active ? 'right-1 scale-110 shadow-sm' : 'left-1'
      }`} />
    </div>
  </button>
);

const GlobalAvailabilityPanel = ({ masterProfile }) => {
  const { useUpdateProfile } = useProfile();
  const updateProfile = useUpdateProfile();

  const handleToggle = (key) => {
    const newValue = !masterProfile[key];
    updateProfile.mutate({ [key]: newValue });
  };

  const options = [
    {
      key: 'hiring_interest',
      label: 'Hiring_Protocol',
      description: 'Appear in talent search',
      icon: FiBriefcase,
    },
    {
      key: 'collaboration_interest',
      label: 'Sync_Request',
      description: 'LFG smart match active',
      icon: FiUsers,
    },
    {
      key: 'open_to_events',
      label: 'Event_Link',
      description: 'Cross-branch recommendations',
      icon: FiCalendar,
    },
  ];

  return (
    <div className="bg-[var(--theme-card)]/30 backdrop-blur-2xl rounded-[3rem] border-2 border-[var(--theme-border)] p-10 mt-12 shadow-sm">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-1.5 h-6 bg-[var(--theme-primary)] rounded-full" />
        <div>
          <h2 className="text-xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">Global_Availability.sys</h2>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] mt-1.5 opacity-60 italic">Define your platform presence parameters</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {options.map((option) => (
          <ToggleButton 
            key={option.key}
            active={masterProfile?.[option.key]}
            onClick={() => handleToggle(option.key)}
            label={option.label}
            description={option.description}
            icon={option.icon}
          />
        ))}
      </div>

      {updateProfile.isPending && (
        <div className="mt-6 flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-[var(--theme-primary)] italic animate-pulse">
           <div className="w-2 h-2 rounded-full bg-[var(--theme-primary)]" />
           UPDATING_PROTOCOLS...
        </div>
      )}
    </div>
  );
};

export default GlobalAvailabilityPanel;
