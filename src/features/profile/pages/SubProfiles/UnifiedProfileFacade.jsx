import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    FiShield, FiAward, FiStar, FiZap, FiTarget, FiGrid, FiActivity, 
    FiArrowRight, FiCheckCircle, FiInfo, FiTrendingUp, FiCpu, FiGlobe, 
    FiEdit3, FiTerminal, FiPlus, FiMessageSquare, FiTrendingDown, FiArchive,
    FiCodepen, FiHash, FiZapOff
} from 'react-icons/fi';

import ProfileSkillLayout from '../../components/ProfileSkillLayout';
import { SUB_PROFILES } from '@/shared/data/profileSkillData';
import { useAuth } from '@/app/providers/AuthProvider';
import { useProfile } from '@/services/mutators/useProfile';
import { useTheme } from '@/app/providers/ThemeProvider';

/**
 * UnifiedProfileFacade — Command Nexus Identity Architecture
 */
export default function UnifiedProfileFacade() {
    const { type } = useParams();
    const { user: authUser } = useAuth();
    const { setThemeVariant, resetTheme } = useTheme();
    const { useSubProfile } = useProfile();
    const navigate = useNavigate();
    const [selectedRole, setSelectedRole] = useState(null);

    const { data: profileData, isLoading } = useSubProfile(type);

    useEffect(() => {
        const themeMap = {
            'dev': 'dev',
            'esports': 'esports',
            'content': 'content',
            'business': 'business',
            'art': 'art',
            'writing': 'writing',
            'audio': 'audio'
        };
        const domain = profileData?.domain || type;
        setThemeVariant(themeMap[domain] || 'profile');
        
        return () => resetTheme();
    }, [type, setThemeVariant, profileData?.domain, resetTheme]);

    const normalizedType = type?.toLowerCase().replace(/-/g, '');
    const config = SUB_PROFILES.find(p => p.id.toLowerCase().replace(/-/g, '') === normalizedType) || SUB_PROFILES[0];

    const currentRole = selectedRole || (profileData?.primary_role || profileData?.roles?.[0] || config.roles?.[0]);

    // Cinematic Loading State: Orbital Telemetry
    if (isLoading) {
        return (
            <div className="min-h-screen bg-[var(--theme-bg)] flex flex-col items-center justify-center p-20 gap-12">
                <div className="relative">
                    <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                        className="w-32 h-32 border border-dashed border-[var(--theme-primary)]/20 rounded-full flex items-center justify-center"
                    >
                        <div className="w-24 h-24 border border-dashed border-[var(--theme-primary)]/10 rounded-full" />
                    </motion.div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-[var(--theme-text)] rounded-[2.5rem] flex items-center justify-center text-[var(--theme-primary)] shadow-4xl shadow-[var(--theme-primary)]/20">
                            <FiActivity size={32} className="animate-pulse" />
                        </div>
                    </div>
                </div>
                <div className="text-center space-y-3">
                    <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-primary)] animate-pulse">LOADING PROFILE</p>
                </div>
            </div>
        );
    }

    const userData = profileData ? {
        ...profileData,
        primaryRole: currentRole,
        headline: profileData.bio || profileData.about || config.tagline,
        focusAreas: profileData.skills?.slice(0, 8) || [],
        trustLevel: profileData.trust_level || 1.0,
        activityRank: profileData.rank || 'ELITE',
        verificationStatus: profileData.is_verified ? 'VERIFIED' : 'MEMBER'
    } : null;

    if (!userData && !isLoading) {
        return (
            <ProfileSkillLayout activeProfile={{ id: type, title: 'PROFILE NOT FOUND' }}>
                <div className="py-48 text-center space-y-12 max-w-2xl mx-auto">
                    <div className="w-24 h-24 bg-[var(--theme-bg-alt)] border-2 border-dashed border-[var(--theme-border)] rounded-3xl mx-auto flex items-center justify-center text-[var(--theme-text-muted)] opacity-50 relative group hover:border-[var(--status-error)]/40 transition-all">
                        <FiArchive size={48} className="group-hover:rotate-12 transition-transform duration-300" />
                    </div>
                    <div className="space-y-4">
                        <h2 className="text-4xl font-black uppercase text-[var(--theme-text)] tracking-tight">PROFILE NOT SETUP</h2>
                        <p className="text-[var(--theme-text-muted)] font-medium text-sm opacity-80 leading-relaxed max-w-md mx-auto">This specific role profile hasn't been set up yet. Create it to start showcasing your skills to the community.</p>
                    </div>
                    <button 
                        onClick={() => navigate('/profile/create-sub')}
                        className="px-12 py-5 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-md text-sm font-bold uppercase tracking-widest hover:bg-[var(--theme-primary)] hover:text-white transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(var(--theme-primary-rgb),0.5)] flex items-center gap-4 mx-auto group active:scale-95"
                    >
                        CREATE PROFILE <FiZap strokeWidth={3} className="text-lg group-hover:scale-110 transition-transform" />
                    </button>
                </div>
            </ProfileSkillLayout>
        );
    }

    return (
        <ProfileSkillLayout
            activeProfile={{ id: type, title: `${config.title} NEXUS` }}
            footer={`Managing verified identity for the ${config.title} shard via GzoneSphere Truth Protocol.`}
        >
            <div className="space-y-24 pb-48">
                
                {/* ── CINEMATIC NEXUS HEADER (PURPLE ARCHITECTURE) ── */}
                <section className="relative rounded-2xl overflow-hidden border border-[var(--theme-border)] bg-[var(--theme-text)] text-[var(--theme-bg)] shadow-[0_0_25px_rgba(0,0,0,0.5)] group">
                    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ 
                        backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)`, 
                        backgroundSize: '40px 40px' 
                    }} />
                    
                    {/* Cinematic Gradients */}
                    <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-[var(--theme-primary)]/20 to-transparent pointer-events-none" />
                    <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-[var(--theme-primary)]/10 blur-[180px] rounded-full pointer-events-none" />

                    <div className="relative z-10 p-12 md:p-24 flex flex-col lg:flex-row gap-20 items-start lg:items-center">
                        <div className="relative group/avatar shrink-0">
                            <div className="w-40 h-40 md:w-64 md:h-64 bg-[var(--theme-bg)] rounded-[4.5rem] flex items-center justify-center text-[var(--theme-text)] text-6xl md:text-[9rem] font-black italic shadow-[0_0_50px_rgba(var(--theme-primary-rgb),0.3)] border-2 border-[var(--theme-primary)]/20 transition-transform duration-1000 group-hover/avatar:rotate-6 group-hover/avatar:scale-105">
                                {authUser?.name?.charAt(0) || 'U'}
                            </div>
                            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-[var(--status-success)] text-white rounded-[1.8rem] flex items-center justify-center shadow-[0_0_20px_rgba(var(--status-success-rgb),0.6)] border-4 border-[var(--theme-text)]">
                                <FiCheckCircle size={32} strokeWidth={4} className="animate-pulse" />
                            </div>
                        </div>

                        <div className="flex-1 space-y-12">
                            <div className="space-y-4">
                                <div className="flex items-center gap-6">
                                    <span className="text-xs font-bold uppercase tracking-widest text-[var(--theme-primary)]">{userData.verificationStatus} PRO PLAYER</span>
                                    <div className="h-px flex-1 bg-white/10" />
                                </div>
                                <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight leading-[0.9] text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                                    {userData.primaryRole}
                                </h1>
                            </div>

                            <div className="flex flex-wrap gap-5">
                                {config.roles?.map((role, i) => (
                                    <button 
                                        key={i} 
                                        onClick={() => setSelectedRole(role)}
                                        className={`px-6 py-2 rounded-md border text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${userData.primaryRole === role ? 'bg-[var(--theme-primary)] text-white border-transparent shadow-[0_0_10px_rgba(var(--theme-primary-rgb),0.5)]' : 'border-white/10 bg-white/5 text-white/60 hover:bg-white/10'}`}
                                    >
                                        {role}
                                    </button>
                                ))}
                            </div>

                            <p className="text-lg md:text-2xl font-medium leading-relaxed opacity-90 max-w-4xl text-white/80">
                                "{userData.headline || 'Ready to play, compete, and create.'}"
                            </p>

                            <div className="flex flex-wrap gap-12 pt-6">
                                <HeaderMeta icon={<FiZap className="text-[var(--status-warning)] animate-pulse" />} label="EXPERIENCE" value={userData.experience_level || userData.experienceLevel || 'PRO'} />
                                <div className="w-px h-12 bg-white/10 hidden md:block" />
                                <HeaderMeta icon={<FiGlobe className="text-[var(--theme-primary)]" />} label="ACTIVE ROLE" value={type.toUpperCase()} />
                                <div className="w-px h-12 bg-white/10 hidden md:block" />
                                <HeaderMeta icon={<FiCodepen className="text-[var(--status-success)]" />} label="STATUS" value="ONLINE" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── COMMAND TELEMETRY BAR ── */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    <StatBox label="SKILLS" value={userData.focusAreas?.length || 0} icon={<FiAward />} color="var(--theme-primary)" />
                    <StatBox label="TRUST SCORE" value={`${userData.trustLevel.toFixed(1)}/10`} icon={<FiShield />} color="var(--status-success)" />
                    <StatBox label="RANK" value={userData.activityRank} icon={<FiActivity />} color="var(--status-warning)" />
                    <StatBox label="CONNECTIONS" value="4 ACTIVE" icon={<FiZap />} color="var(--theme-primary)" />
                </div>

                {/* ── 4-COLUMN SKILL CORE MATRIX ── */}
                <section className="bg-[var(--theme-card)] rounded-[2rem] border-2 border-[var(--theme-border)] p-12 lg:p-16 shadow-[0_0_40px_rgba(var(--theme-primary-rgb),0.1)] relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--theme-primary)]/5 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--theme-primary)]/5 rounded-full blur-[100px] -ml-32 -mb-32 pointer-events-none" />
                    
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12 relative z-10">
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <FiCpu className="text-[var(--theme-primary)]" size={32} />
                                <h2 className="text-4xl font-black uppercase tracking-tight text-[var(--theme-text)]">SKILL MATRIX</h2>
                            </div>
                            <p className="text-sm font-bold uppercase tracking-widest text-[var(--theme-text-muted)] opacity-60 ml-12">Highlighting your primary capabilities</p>
                        </div>
                        {isOwner && (
                            <button 
                                onClick={() => navigate(`/profile/${type}/edit`)}
                                className="px-8 py-4 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-md text-sm font-bold uppercase tracking-widest border border-[var(--theme-primary)]/20 hover:bg-[var(--theme-primary)] hover:text-white transition-all shadow-[0_0_10px_rgba(var(--theme-primary-rgb),0.3)] hover:shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.5)] group active:scale-95"
                            >
                                <span className="flex items-center gap-3">EDIT PROFILE <FiCpu className="group-hover:rotate-12 transition-transform" /></span>
                            </button>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {config.skillGroups?.map((group, i) => {
                            const isVerified = i % 2 === 0;
                            return (
                                <div key={i} className={`p-12 rounded-xl border-2 flex flex-col justify-between h-80 transition-all duration-700 group cursor-pointer relative overflow-hidden ${isVerified ? 'bg-[var(--theme-card)] border-[var(--theme-primary)]/20 shadow-[0_0_20px_rgba(0,0,0,0.3)]' : 'bg-[var(--theme-card)]/40 border-[var(--theme-border)] hover:border-[var(--theme-primary)]/30'}`}>
                                    <div className="flex items-start justify-between relative z-10">
                                        <div className={`w-20 h-20 rounded-[1.8rem] flex items-center justify-center transition-all duration-700 border-2 ${isVerified ? 'bg-[var(--theme-text)] text-white shadow-4xl group-hover:rotate-12 border-white/5' : 'bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] opacity-30 border-[var(--theme-border)]'}`}>
                                            <FiCpu size={32} strokeWidth={2.5} />
                                        </div>
                                        {isVerified && <div className="w-3 h-3 bg-[var(--status-success)] rounded-full shadow-[0_0_15px_rgba(var(--status-success-rgb),0.8)] animate-pulse" />}
                                    </div>
                                    <div className="space-y-6 relative z-10">
                                        <h4 className={`text-xl font-black uppercase tracking-tighter italic ${isVerified ? 'text-[var(--theme-primary)]' : 'text-[var(--theme-text)]'} opacity-90 group-hover:opacity-100 transition-all`}>{group}</h4>
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between px-1">
                                                <span className="text-[10px] font-black text-[var(--theme-text-muted)] italic opacity-30 tracking-[0.2em]">SYNC_STAT</span>
                                                <span className="text-[11px] font-black text-[var(--theme-text-muted)] italic tracking-tighter">{isVerified ? '85%' : '0%'}</span>
                                            </div>
                                            <div className="h-2 bg-[var(--theme-bg-alt)] rounded-full overflow-hidden border-2 border-[var(--theme-border)] p-0.5 shadow-inner">
                                                <motion.div 
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: isVerified ? '85%' : '0%' }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                                    className={`h-full bg-current rounded-full ${isVerified ? 'text-[var(--theme-primary)] shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.8)]' : 'text-[var(--theme-border)]'}`} 
                                                />
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 border-t-2 border-dashed border-[var(--theme-border)]/50 pt-5">
                                             <FiHash size={12} className="text-[var(--theme-primary)] opacity-40 group-hover:rotate-45 transition-transform" />
                                             <p className="text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">{isVerified ? 'PROTOCOL_VERIFIED' : 'SYNC_REQUIRED_V4'}</p>
                                        </div>
                                    </div>
                                    <FiActivity className="absolute bottom-[-100px] right-[-100px] w-80 h-80 opacity-[0.02] text-[var(--theme-primary)] rotate-12 group-hover:rotate-0 transition-transform duration-[6s] pointer-events-none" />
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* ── FORENSIC TRUST ARCHITECTURE ── */}
                <section className="bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-2xl overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.3)] flex flex-col xl:flex-row min-h-[600px] group/trust">
                    <div className="xl:w-1/3 bg-[var(--theme-text)] p-20 lg:p-24 text-[var(--theme-bg)] flex flex-col justify-between relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--theme-primary)] opacity-10 rounded-full blur-[120px] -mr-64 -mt-64 group-hover:scale-125 transition-transform duration-[8s]" />
                        <div className="relative z-10 space-y-16">
                            <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center text-[var(--theme-primary)] border-2 border-white/10 shadow-4xl group-hover:rotate-[360deg] transition-transform duration-[2s]">
                                <FiShield size={40} strokeWidth={2.5} />
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-5xl font-black uppercase tracking-tighter italic leading-[0.85] text-white">TRUST <br/>TELEMETRY_LOG</h3>
                                <p className="text-[12px] font-black uppercase tracking-[0.5em] text-white/30 italic">Domain Authority Matrix v4.08</p>
                            </div>
                        </div>
                        <div className="relative z-10 space-y-10">
                            <div className="flex items-end justify-between border-b-2 border-dashed border-white/10 pb-12">
                                <div className="flex justify-between items-center mb-6">
                                <span className="text-sm font-bold uppercase tracking-widest text-[var(--theme-text-muted)]">TRUST SCORE</span>
                                <span className="text-3xl font-black text-[var(--status-success)]">{userData.trustLevel.toFixed(1)}<span className="text-lg text-[var(--theme-text-muted)]">/ 10</span></span>
                            </div>
                                <div className="flex flex-col items-end gap-4 mb-4">
                                    <FiTrendingUp className="text-[var(--status-success)] animate-bounce" size={48} strokeWidth={3} />
                                    <span className="text-[11px] font-black text-[var(--status-success)] uppercase tracking-widest italic">+0.4 PERIOD</span>
                                </div>
                            </div>
                            <div className="pt-6 mt-6 border-t border-[var(--theme-border)]">
                                <button className="text-xs font-bold uppercase tracking-widest text-[var(--theme-primary)] hover:text-[var(--theme-text)] transition-colors flex items-center gap-2">
                                    VIEW FULL HISTORY <FiArrowUpRight />
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 p-16 xl:p-28 space-y-24 relative bg-[var(--theme-card)]">
                        <div className="bg-[var(--theme-bg-alt)] rounded-[2rem] p-8 border border-[var(--theme-border)]/50 space-y-6">
                            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)]">COMMUNITY VERIFIED</h3>
                            <div className="flex items-start gap-4">
                                <FiCheckSquare className="text-[var(--status-success)] mt-1" size={24} />
                                <p className="text-sm font-medium leading-relaxed opacity-80 text-[var(--theme-text)]">
                                    User has a positive standing in the community with no active reports. 
                                </p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20 relative z-10">
                           <TelemetryStat label="Activity Consistency" val="98%" status="OPTIMAL_SYNC" />
                           <TelemetryStat label="Validation Rate" val="100%" status="DOM_VERIFIED" />
                           <TelemetryStat label="Report Index" val="0.0" status="CLEAN_SHARD" />
                        </div>
                    </div>
                </section>

                {/* ── DOMAIN PROJECTS & AVAILABILITY ── */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 relative z-10">
                    <section className="space-y-10">
                        <div className="flex items-center justify-between pb-6 border-b border-[var(--theme-border)]">
                            <div className="flex items-center gap-4">
                                <FiTerminal className="text-[var(--theme-primary)]" size={32} />
                                <h2 className="text-3xl font-black uppercase tracking-tight text-[var(--theme-text)]">PORTFOLIO</h2>
                            </div>
                            <button className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-all flex items-center gap-2">
                                VIEW ALL <FiArrowUpRight />
                            </button>
                        </div>

                        {profileData?.projects?.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {profileData.projects.map((proj, idx) => (
                                    <div key={idx} className="bg-[var(--theme-card)] p-8 rounded-2xl border border-[var(--theme-border)] hover:border-[var(--theme-primary)]/50 transition-all group hover:-translate-y-1 shadow-md">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-[var(--theme-bg-alt)] rounded-xl flex items-center justify-center text-xl font-black text-[var(--theme-primary)] group-hover:scale-110 transition-transform">
                                                    {proj.title?.[0] || 'P'}
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)] opacity-60 mb-1">PROJECT</p>
                                                    <h3 className="text-xl font-black uppercase tracking-tight text-[var(--theme-text)] leading-none">{proj.title}</h3>
                                                </div>
                                            </div>
                                            {proj.url && (
                                                <a href={proj.url} target="_blank" rel="noreferrer" className="text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-colors">
                                                    <FiLink size={20} />
                                                </a>
                                            )}
                                        </div>
                                        <p className="text-sm font-medium leading-relaxed opacity-80 text-[var(--theme-text-muted)] line-clamp-3 mb-6">
                                            {proj.description || 'No description provided.'}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {(proj.tags?.split(',') || []).map((tag, tIdx) => (
                                                <span key={tIdx} className="px-3 py-1 bg-[var(--theme-bg-alt)] border border-[var(--theme-border)] rounded-md text-[10px] font-bold uppercase tracking-widest text-[var(--theme-text-muted)] group-hover:border-[var(--theme-primary)]/30 transition-colors">
                                                    {tag.trim()}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="p-16 text-center bg-[var(--theme-card)] border-2 border-dashed border-[var(--theme-border)] rounded-xl space-y-4">
                                <FiTerminal className="mx-auto text-[var(--theme-text-muted)] opacity-40 mb-4" size={40} />
                                <p className="text-[var(--theme-text-muted)] text-sm font-bold uppercase tracking-widest">No Projects Found.</p>
                            </div>
                        )}
                    </section>

                    <section className="space-y-16">
                        <div className="flex items-center justify-between px-10">
                            <h3 className="text-4xl font-black uppercase tracking-tighter italic flex items-center gap-8">
                                <FiZap className="text-[var(--theme-primary)] animate-pulse" /> AVAILABILITY_POOL
                            </h3>
                        </div>
                        <div className="bg-[var(--theme-card)] p-16 lg:p-20 rounded-[5rem] border-2 border-[var(--theme-border)] shadow-sm space-y-16 relative overflow-hidden group/avail min-h-[500px] flex flex-col justify-between">
                           <div className="bg-gradient-to-r from-[var(--theme-bg-alt)] to-[var(--theme-card)] p-8 md:p-12 rounded-3xl border border-[var(--theme-border)] flex flex-col md:flex-row items-center justify-between gap-8 mt-12 mb-12 shadow-md">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <span className="relative flex h-3 w-3">
                                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--status-success)] opacity-75"></span>
                                          <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--status-success)]"></span>
                                        </span>
                                        <span className="text-xs font-bold uppercase tracking-widest text-[var(--status-success)]">AVAILABLE</span>
                                    </div>
                                    <h2 className="text-2xl font-black uppercase tracking-tight text-[var(--theme-text)]">
                                        CURRENT STATUS
                                    </h2>
                                    <p className="text-sm font-medium text-[var(--theme-text-muted)] opacity-80 uppercase tracking-widest max-w-xl">
                                        OPEN FOR NEW OPPORTUNITIES AND COLLABORATIONS AS A {type.toUpperCase()}.
                                    </p>
                                </div>
                                <div className="flex flex-col sm:flex-row items-center gap-4">
                                    <button className="px-10 py-5 bg-[var(--theme-primary)] text-white rounded-md text-sm font-bold uppercase tracking-widest hover:bg-[var(--theme-text)] hover:shadow-[0_0_20px_rgba(var(--theme-primary-rgb),0.5)] transition-all active:scale-95 flex items-center gap-3 w-full sm:w-auto justify-center">
                                        <FiMail strokeWidth={3} /> SEND MESSAGE
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </ProfileSkillLayout>
    );
}

const HeaderMeta = ({ icon, label, value }) => (
    <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)] opacity-60 flex items-center gap-2">
            {icon} {label}
        </p>
        <p className="text-base font-bold uppercase tracking-tight text-white">{value}</p>
    </div>
);

const StatBox = ({ label, value, icon, color }) => (
    <div className="bg-[var(--theme-bg-alt)] border border-[var(--theme-border)] p-6 rounded-lg relative overflow-hidden group hover:border-[var(--theme-primary)] transition-colors shadow-[0_0_10px_rgba(0,0,0,0.2)]">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity" style={{ color }}>{icon}</div>
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)] opacity-80 mb-2">{label}</p>
        <p className="text-3xl font-black tracking-tight text-[var(--theme-text)] drop-shadow-[0_0_10px_rgba(var(--theme-primary-rgb),0.4)]">{value}</p>
    </div>
);

function TelemetryStat({ label, val, status }) {
    return (
        <div className="space-y-8 group/tel">
            <div className="flex items-center gap-4">
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--status-success)] group-hover/tel:scale-150 transition-transform shadow-[0_0_12px_rgba(var(--status-success-rgb),0.6)]" />
                <span className="text-[12px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic opacity-30">{label}</span>
            </div>
            <p className="text-7xl font-black italic text-[var(--theme-text)] tracking-tighter leading-none group-hover/tel:text-[var(--theme-primary)] transition-colors duration-500 drop-shadow-[0_0_20px_rgba(var(--theme-primary-rgb),0.3)]">{val}</p>
            <p className="text-[11px] font-black uppercase text-[var(--status-success)] tracking-[0.6em] italic opacity-80">{status}</p>
        </div>
    );
}

function ProjectCard({ index, project }) {
    return (
        <div className="flex gap-12 group cursor-pointer relative">
            <div className="w-32 h-32 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-[2.5rem] flex items-center justify-center text-4xl font-black text-[var(--theme-text-muted)] group-hover:bg-[var(--theme-text)] group-hover:text-[var(--theme-primary)] group-hover:border-transparent transition-all duration-1000 shadow-xl border-dashed relative overflow-hidden italic">
                {String(index).padStart(2, '0')}
                <div className="absolute inset-0 bg-[var(--theme-primary)]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex-1 space-y-4 py-3 border-b-2 border-dashed border-[var(--theme-border)]/50 pb-10 last:border-none group-hover:border-[var(--theme-primary)]/20 transition-all">
                <div className="flex justify-between items-center">
                    <h4 className="text-3xl font-black uppercase italic tracking-tighter text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors duration-500">{project.title || 'UNNAMED_DOMAIN_SHARD'}</h4>
                    <span className="text-[11px] font-black px-4 py-1.5 bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] rounded-xl uppercase tracking-widest italic border-2 border-[var(--theme-border)] shadow-sm">v{index}.08</span>
                </div>
                <p className="text-[15px] font-medium text-[var(--theme-text-muted)] leading-relaxed italic opacity-60 group-hover:opacity-100 transition-opacity line-clamp-2 max-w-xl">
                    {project.description || 'Core domain contribution ensuring horizontal scalability and cryptographic integrity across multiple shards within the sphere network.'}
                </p>
                <div className="flex items-center gap-8 pt-4">
                    <div className="flex items-center gap-3">
                        <FiTerminal size={14} className="text-[var(--theme-primary)]" />
                        <span className="text-[11px] font-black text-[var(--theme-primary)] uppercase tracking-[0.5em] italic">{project.role || 'LEAD_ARCHITECT'}</span>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-[var(--theme-border)] opacity-30" />
                    <span className="text-[11px] font-black text-[var(--theme-text-muted)] uppercase tracking-widest italic opacity-30 group-hover:opacity-60 transition-opacity">ESTABLISHED_2024.Q1</span>
                </div>
            </div>
            <FiArrowRight size={32} className="absolute right-0 top-1/2 -translate-y-1/2 text-[var(--theme-primary)] opacity-0 group-hover:opacity-100 group-hover:translate-x-4 transition-all duration-500" strokeWidth={4} />
        </div>
    );
}
