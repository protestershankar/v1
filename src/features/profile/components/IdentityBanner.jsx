import React from 'react';
import { FiEdit2, FiShield, FiCheckCircle, FiCalendar } from 'react-icons/fi';
import { PLATFORM_LEVELS } from '@/shared/constants/domains';

const LEVEL_COLORS = {
  Beginner: '#6B7280',
  Hustler: '#F59E0B',
  Extreme: '#EF4444',
  Pro: '#8B5CF6',
};

const IdentityBanner = ({ user, masterProfile, isOwner, onEditClick }) => {
  const memberSince = user?.created_at ? new Date(user.created_at).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  }) : 'Joined Recently';

  const trustScore = masterProfile?.trust_score || 0;
  const trustColor = trustScore < 3 ? '#EF4444' : trustScore < 6 ? '#F59E0B' : '#22C55E';

  const level = masterProfile?.platform_level || 'Beginner';
  const levelColor = LEVEL_COLORS[level] || LEVEL_COLORS.Beginner;

  return (
    <div className="relative mb-24">
      {/* Banner Image */}
      <div className="h-[200px] w-full rounded-b-[2rem] overflow-hidden bg-gradient-to-r from-[var(--theme-primary)]/20 to-[var(--theme-secondary)]/20 relative">
        {masterProfile?.banner_url ? (
          <img 
            src={masterProfile.banner_url} 
            alt="Profile Banner" 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 opacity-10 bg-[url('/assets/grid-pattern.svg')] bg-repeat" />
        )}
      </div>

      {/* Profile Info Overlay Container */}
      <div className="absolute -bottom-16 left-8 right-8 flex flex-col md:flex-row items-end md:items-center justify-between gap-6">
        <div className="flex items-end gap-6">
          {/* Avatar */}
          <div className="relative group">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2rem] border-4 border-[var(--theme-bg)] bg-[var(--theme-card)] overflow-hidden shadow-2xl relative z-10 transition-transform group-hover:scale-105 duration-500">
              <img 
                src={user?.avatar_url || '/assets/default-avatar.png'} 
                alt={user?.username} 
                className="w-full h-full object-cover"
              />
            </div>
            {isOwner && (
               <button className="absolute bottom-1 right-1 z-20 p-2 bg-[var(--theme-primary)] text-white rounded-xl shadow-lg hover:scale-110 transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
                  <FiEdit2 size={16} />
               </button>
            )}
          </div>

          {/* Identity Details */}
          <div className="mb-2">
            <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic flex items-center gap-3">
              {masterProfile?.show_real_name ? masterProfile.real_name : user?.username}
              {masterProfile?.verified_skills_count > 0 && (
                <FiCheckCircle className="text-[var(--theme-primary)]" size={24} />
              )}
            </h1>
            
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2">
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-text-muted)] italic">
                <FiCalendar className="opacity-50" />
                Member since {memberSince}
              </div>

              {/* Platform Level */}
              <div 
                className="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest text-white shadow-sm"
                style={{ backgroundColor: levelColor }}
              >
                {level}
              </div>

              {/* Trust Score */}
              <div 
                className="flex items-center gap-1.5 px-3 py-1 bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-full text-[10px] font-black italic shadow-inner"
                style={{ borderLeftColor: trustColor }}
              >
                <FiShield style={{ color: trustColor }} />
                <span className="text-[var(--theme-text-muted)]">TRUST_INDEX:</span>
                <span style={{ color: trustColor }}>{trustScore.toFixed(1)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        {isOwner ? (
          <button 
            onClick={onEditClick}
            className="px-8 py-3 bg-[var(--theme-card)] hover:bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] hover:border-[var(--theme-primary)]/40 rounded-2xl flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-[var(--theme-text)] transition-all group mb-2 shadow-sm"
          >
            <FiEdit2 className="group-hover:text-[var(--theme-primary)] transition-colors" />
            Edit Identity
          </button>
        ) : (
          <div className="flex gap-4 mb-2">
            <button className="px-8 py-3 bg-[var(--theme-primary)] text-white border-2 border-[var(--theme-primary)] rounded-2xl flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] shadow-lg shadow-[var(--theme-primary)]/20 hover:scale-105 transition-all">
              Connect
            </button>
            <button className="px-8 py-3 bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-2xl flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-[var(--theme-text)] hover:border-[var(--theme-primary)]/40 transition-all">
              Follow
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default IdentityBanner;
