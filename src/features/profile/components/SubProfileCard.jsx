import React from 'react';
import { FiChevronRight, FiCode, FiAward, FiSmartphone, FiBriefcase, FiEdit3, FiMusic, FiUsers, FiTrendingUp, FiZap, FiCpu, FiLayers } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const TYPE_ICONS = {
    dev:       { icon: FiCode,       label: 'DEV_CORE',    color: 'var(--theme-primary)' },
    esports:   { icon: FiAward,      label: 'PRO_PLAYER',  color: 'var(--status-error)' },
    content:   { icon: FiSmartphone, label: 'CREATOR',     color: 'var(--theme-secondary)' },
    business:  { icon: FiBriefcase,  label: 'STRATEGIST',  color: 'var(--theme-primary)' },
    art:       { icon: FiEdit3,      label: 'GAME_ARTIST', color: 'var(--theme-secondary)' },
    writing:   { icon: FiEdit3,      label: 'NARRATIVE',   color: 'var(--status-success)' },
    audio:     { icon: FiMusic,      label: 'SONIC_CORE',  color: 'var(--status-warning)' },
};

const SubProfileCard = ({ type, data, isOwnProfile = false, username }) => {
    const navigate = useNavigate();
    const config = TYPE_ICONS[type] || TYPE_ICONS.dev;
    const Icon = config.icon;

    const handleNavigate = (e) => {
        e.stopPropagation();
        if (isOwnProfile) {
            navigate(`/profile/${type}`);
        } else {
            const targetUser = data?.username || username || 'demo';
            navigate(`/u/${targetUser}/${type}`);
        }
    };

    return (
        <div 
            onClick={handleNavigate}
            className="group h-full bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[3.5rem] border-2 border-[var(--theme-border)] p-10 flex flex-col hover:shadow-4xl hover:border-[var(--theme-primary)]/40 hover:-translate-y-2 transition-all cursor-pointer shadow-sm relative overflow-hidden"
        >
            {/* Cinematic Background Artifacts */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--theme-primary)]/5 rounded-full blur-[40px] -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
            
            {/* Header: Identity Shard Type */}
            <div className="flex items-center justify-between mb-10 relative z-10">
                <div className="w-16 h-16 rounded-[1.5rem] bg-[var(--theme-bg-alt)]/50 border-2 border-[var(--theme-border)] flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:rotate-12 transition-all duration-700" style={{ color: config.color }}>
                    <Icon size={28} strokeWidth={3} />
                </div>
                <div className="flex flex-col items-end">
                    <span className="text-[9px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] mb-1.5 opacity-30 italic leading-none group-hover:text-[var(--theme-primary)] group-hover:opacity-60 transition-all">FRAGMENT_ID</span>
                    <span className="text-[11px] font-black uppercase tracking-widest italic group-hover:tracking-[0.2em] transition-all" style={{ color: config.color }}>{config.label}</span>
                </div>
            </div>

            {/* Profile Data Stream */}
            <div className="flex flex-col gap-3 relative z-10">
                <h3 className="text-3xl font-black uppercase tracking-tighter text-[var(--theme-text)] line-clamp-1 italic group-hover:text-[var(--theme-primary)] transition-colors leading-none">
                    {data?.username || 'G_FRAGMENT'}
                </h3>
                <div className="flex items-center gap-4">
                     <FiCpu size={14} className="text-[var(--theme-primary)] opacity-40 group-hover:rotate-90 transition-transform" />
                     <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-60 italic leading-none">
                        RANK: {data?.rank || 'v4.0_INITIATE'}
                     </p>
                </div>
            </div>

            {/* Verified Skill Shards */}
            <div className="mt-10 flex flex-wrap gap-3 relative z-10">
                {(data?.skills || ['CORE_SYST', 'STRAT_OPS']).slice(0, 3).map((skill, index) => (
                    <span 
                        key={index}
                        className="px-6 py-2 bg-[var(--theme-bg-alt)]/60 text-[var(--theme-text-muted)] border-2 border-[var(--theme-border)] rounded-full text-[9px] font-black uppercase tracking-widest group-hover:border-[var(--theme-primary)]/30 group-hover:text-[var(--theme-text)] transition-all italic leading-none shadow-sm"
                    >
                        {skill}
                    </span>
                ))}
            </div>

            {/* Tactical CTA Hub */}
            <div className="mt-auto pt-10 flex items-center justify-between relative z-10 border-t-2 border-dashed border-[var(--theme-border)]/50 mt-12">
                <div className="flex items-center gap-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-[var(--status-success)] shadow-[0_0_10px_rgba(var(--status-success-rgb),0.5)] animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--status-success)] italic leading-none">LIVE_SYNC</span>
                </div>
                <div className="flex items-center gap-4 text-[var(--theme-text-muted)] group-hover:text-[var(--theme-primary)] transition-all">
                    <span className="text-[10px] font-black uppercase tracking-[0.5em] opacity-0 group-hover:opacity-100 transform translate-x-6 group-hover:translate-x-0 transition-all italic">VIEW_TRACE</span>
                    <FiChevronRight size={20} strokeWidth={4} className="group-hover:translate-x-1 transition-transform" />
                </div>
            </div>
            
            <FiLayers size={100} className="absolute bottom-[-20px] left-[-20px] opacity-[0.02] text-[var(--theme-primary)] -rotate-12 group-hover:rotate-0 transition-transform duration-[10s] pointer-events-none" />
        </div>
    );
};

export default SubProfileCard;
