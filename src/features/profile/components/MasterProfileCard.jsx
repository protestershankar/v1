import React from 'react';
import { FiEdit3, FiMapPin, FiLink, FiCalendar, FiShare2, FiMoreHorizontal, FiShield, FiZap } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const MasterProfileCard = ({ user, isOwnProfile = false }) => {
    const navigate = useNavigate();
    if (!user) return null;

    return (
        <div className="w-full bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[3.5rem] overflow-hidden shadow-4xl border-2 border-[var(--theme-border)] group/card relative">
            {/* Cinematic Banner: Adaptive Gradient Matrix */}
            <div className="h-48 md:h-80 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--theme-primary)] via-[var(--theme-secondary)] to-[var(--theme-primary)] opacity-40 animate-pulse-slow" />
                <div className="absolute inset-0 bg-[var(--theme-bg)]/20 backdrop-blur-[2px]" />
                <div className="absolute inset-0 opacity-[0.05]" style={{ 
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                }} />
                <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-[var(--theme-card)] via-[var(--theme-card)]/80 to-transparent" />
                
                {/* Tech ID Overlays */}
                <div className="absolute top-8 left-8 flex flex-col gap-1 opacity-20 group-hover/card:opacity-40 transition-opacity whitespace-nowrap hidden md:block">
                    <span className="text-[10px] font-black italic tracking-[0.4em] text-white">CORE_IDENT_v4.08</span>
                    <span className="text-[8px] font-bold italic tracking-[0.2em] text-white/60">SYS_AUTH: {user.username?.toUpperCase()}</span>
                </div>

                {isOwnProfile && (
                    <button className="absolute top-10 right-10 p-5 bg-[var(--theme-card)]/60 hover:bg-[var(--theme-text)] hover:text-[var(--theme-bg)] backdrop-blur-3xl rounded-3xl text-[var(--theme-text)] transition-all border-2 border-white/10 shadow-4xl group/edit z-20">
                        <FiEdit3 size={20} strokeWidth={3} className="group-hover/edit:rotate-12 transition-transform" />
                    </button>
                )}
            </div>

            {/* Content Overflow Container: Structural Synergy */}
            <div className="px-10 md:px-20 pb-20 -mt-24 md:-mt-32 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
                    {/* Primary Identity Shard: Avatar Vector */}
                    <div className="relative group/avatar">
                        <div className="w-48 h-48 md:w-64 md:h-64 rounded-[4rem] bg-[var(--theme-card)] p-3 shadow-6xl border-4 border-white/5 relative overflow-hidden">
                            <div className="w-full h-full rounded-[3.2rem] bg-[var(--theme-bg-alt)] flex items-center justify-center text-6xl font-black text-[var(--theme-primary)] overflow-hidden border-2 border-[var(--theme-border)] shadow-inner italic">
                                {user.avatar_url ? (
                                    <img src={user.avatar_url} alt={user.username} className="w-full h-full object-cover group-hover/avatar:scale-110 transition-transform duration-[5s]" />
                                ) : (
                                    <span className="relative z-10">{user.username?.[0]?.toUpperCase() || 'G'}</span>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-tr from-[var(--theme-primary)]/10 to-transparent" />
                            </div>
                        </div>
                        {isOwnProfile && (
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-opacity z-20 pointer-events-none">
                                <div className="bg-[var(--theme-text)] text-[var(--theme-bg)] px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] italic shadow-4xl">
                                    RECONFIGURE_HUB_ID
                                </div>
                            </div>
                        )}
                        <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-[var(--theme-card)] rounded-[1.8rem] flex items-center justify-center shadow-4xl border-2 border-[var(--theme-border)] z-30">
                            <FiShield size={32} className="text-[var(--status-success)] animate-pulse" strokeWidth={3} />
                        </div>
                    </div>

                    {/* Operational Actions Area */}
                    <div className="flex items-center gap-6 mb-4">
                        {isOwnProfile ? (
                            <>
                                <button className="px-12 py-5 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-[1.8rem] text-[11px] font-black uppercase tracking-[0.4em] hover:bg-[var(--theme-primary)] hover:text-white hover:scale-105 active:scale-95 transition-all shadow-4xl italic border-4 border-white/5">
                                    EDIT_CORE_IDENTITY
                                </button>
                                <button className="p-5 bg-[var(--theme-bg-alt)]/50 text-[var(--theme-text-muted)] border-2 border-[var(--theme-border)] rounded-[1.5rem] hover:bg-[var(--theme-card)] hover:text-[var(--theme-primary)] transition-all shadow-inner group/share">
                                    <FiShare2 size={22} strokeWidth={3} className="group-hover/share:scale-110 transition-transform" />
                                </button>
                            </>
                        ) : (
                            <>
                                <button className="px-12 py-5 bg-[var(--theme-primary)] text-white rounded-[1.8rem] text-[11px] font-black uppercase tracking-[0.4em] hover:scale-105 active:scale-95 transition-all shadow-4xl italic border-4 border-white/5 shadow-[0_0_30px_rgba(var(--theme-primary-rgb),0.3)]">
                                    SYNC_CONNECTION
                                </button>
                                <button className="p-5 bg-[var(--theme-bg-alt)]/50 text-[var(--theme-text-muted)] border-2 border-[var(--theme-border)] rounded-[1.5rem] hover:bg-[var(--theme-card)] hover:text-[var(--theme-primary)] transition-all shadow-inner">
                                    <FiMoreHorizontal size={26} strokeWidth={3} />
                                </button>
                            </>
                        )}
                    </div>
                </div>

                {/* Primary Data Stream: Forensic Identity Log */}
                <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-8 space-y-10">
                        <div className="flex items-center gap-8 flex-wrap">
                            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">
                                {user.username}
                            </h1>
                            <div className="px-8 py-3 bg-[var(--theme-primary)]/10 border-2 border-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-full text-[11px] font-black uppercase tracking-[0.4em] flex items-center gap-4 italic shadow-sm">
                                <span className="w-2.5 h-2.5 bg-[var(--theme-primary)] rounded-full animate-ping" />
                                {user.rank || 'MASTER_PROTOCOL_v4'}
                            </div>
                        </div>

                        <p className="text-[var(--theme-text-muted)] text-2xl max-w-4xl leading-tight font-black italic opacity-60 uppercase tracking-tighter">
                            {user.bio || "GZONESPHERE_CITIZEN_EXPLORING_THE_FRONTIERS_OF_DIGITAL_INTERACTION_AND_COMPETITIVE_EXCELLENCE. SYNCING_IDENTITY_SHARDS_IN_PROGRESS..."}
                        </p>

                        <div className="pt-10 flex flex-wrap gap-12 items-center text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic opacity-40">
                            <div className="flex items-center gap-4 hover:text-[var(--theme-text)] transition-colors cursor-default">
                                <FiMapPin className="text-[var(--theme-primary)]" size={18} strokeWidth={3} />
                                {user.location || "GLOBAL_METAVERSE_CENTRAL"}
                            </div>
                            <div 
                                onClick={() => navigate(`/u/${user.username}`)}
                                className="flex items-center gap-4 hover:text-[var(--theme-primary)] transition-colors cursor-pointer"
                            >
                                <FiLink size={18} strokeWidth={3} />
                                DOMAIN_LOG: HUB_NEXUS_CENTRAL
                            </div>
                            <div className="flex items-center gap-4 hover:text-[var(--theme-text)] transition-colors cursor-default">
                                <FiCalendar className="text-[var(--theme-primary)]" size={18} strokeWidth={3} />
                                MISSION_GENESIS: CYCLE_2024.Q1
                            </div>
                        </div>
                    </div>

                    {/* Operational Telemetry Panel */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        <TelemetryShard label="GLOBAL_TRUST_V4" value={user.trust_level?.toFixed(1) || '1.0'} icon={<FiShield />} />
                        <TelemetryShard label="IMPACT_SCORE_GTS" value={user.gts || '0'} icon={<FiZap />} color="var(--theme-secondary)" />

                        <div className="flex items-center gap-6 px-8 py-4 bg-[var(--theme-bg-alt)]/30 rounded-[2rem] border-2 border-dashed border-[var(--theme-border)] opacity-30">
                            <div className="flex -space-x-4">
                                {[1,2,3,4].map(i => (
                                    <div key={i} className="w-10 h-10 rounded-2xl border-2 border-[var(--theme-card)] bg-[var(--theme-bg-alt)] shadow-sm" />
                                ))}
                            </div>
                            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic">SOCIAL_SYNERGY_OVERRIDE</span>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Background Aesthetic Overlays */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[var(--theme-primary)]/[0.02] to-transparent pointer-events-none" />
        </div>
    );
};

const TelemetryShard = ({ label, value, icon, color = 'var(--theme-primary)' }) => (
    <div className="bg-[var(--theme-bg-alt)]/50 border-2 border-[var(--theme-border)] rounded-[2.5rem] p-8 flex items-center justify-between group/shard hover:bg-[var(--theme-card)] hover:border-[var(--theme-primary)]/30 transition-all duration-700 shadow-inner">
        <div className="flex flex-col gap-2">
            <span className="text-[9px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic opacity-30 group-hover/shard:opacity-100 transition-opacity">{label}</span>
            <span className="text-4xl font-black text-[var(--theme-text)] leading-none italic tracking-tighter" style={{ color: value === '0' || value === '1.0' ? 'inherit' : color }}>{value}</span>
        </div>
        <div className="w-16 h-16 rounded-[1.2rem] bg-[var(--theme-card)] border-2 border-[var(--theme-border)] flex items-center justify-center shadow-4xl group-hover/shard:rotate-12 group-hover/shard:scale-110 transition-all duration-700" style={{ color }}>
            {React.cloneElement(icon, { size: 24, strokeWidth: 3 })}
        </div>
    </div>
);

export default MasterProfileCard;
