import React from 'react';
import { Outlet, NavLink, useLocation, useParams } from 'react-router-dom';
import { 
    FiGlobe, FiMessageSquare, FiCode, FiCrosshair, FiVideo, 
    FiBriefcase, FiPenTool, FiEdit3, FiMusic, FiUsers, 
    FiCamera, FiStar, FiSearch, FiInfo, FiPlusCircle, 
    FiDollarSign, FiShield, FiActivity, FiZap, FiCpu, FiTarget
} from 'react-icons/fi';
import Navbar from '@/shared/components/Navbar';
import Footer from '@/shared/components/Footer';
import { motion } from 'framer-motion';

const CommunityLayout = () => {
    const location = useLocation();
    const { branch } = useParams();
    const currentBranch = branch || 'dev';
    
    const NAV_ITEMS = [
        { id: 'dev', label: 'ENGINE_CORE', path: '/community/dev', icon: FiCode },
        { id: 'esports', label: 'ARENA_SYNC', path: '/community/esports', icon: FiActivity },
        { id: 'content', label: 'MEDIA_FLOW', path: '/community/content', icon: FiVideo },
        { id: 'business', label: 'STRATEGY_OP', path: '/community/business', icon: FiBriefcase },
        { id: 'art', label: 'VISUAL_TRACE', path: '/community/art', icon: FiPenTool },
        { id: 'writing', label: 'NARRATIVE_LOG', path: '/community/writing', icon: FiEdit3 },
        { id: 'audio', label: 'SONIC_LINK', path: '/community/audio', icon: FiMusic },
    ];

    const MODULES = [
        { id: 'board', label: 'BROADCAST', path: `/community/${currentBranch}`, icon: FiZap, end: true },
        { id: 'chat', label: 'CELL_COMMS', path: `/community/${currentBranch}/channels/general`, icon: FiMessageSquare },
        { id: 'groups', label: 'CLUSTERS', path: `/community/${currentBranch}/groups`, icon: FiUsers },
        { id: 'showcase', label: 'SIGNALS', path: `/community/${currentBranch}/showcase`, icon: FiCamera },
        { id: 'lfg', label: 'BOUNTIES', path: `/community/${currentBranch}/lfg`, icon: FiTarget },
        { id: 'events', label: 'PHASES', path: `/community/${currentBranch}/events`, icon: FiStar },
    ];

    return (
        <div className="theme-community flex flex-col min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] font-body selection:bg-[var(--theme-primary)]/30">
                <Navbar />

                {/* ── COMMAND INTERFACE BARS ── */}
                <div className="bg-[var(--theme-card)]/80 backdrop-blur-3xl border-b-2 border-dashed border-[var(--theme-border)] sticky top-[72px] z-40 px-8 lg:px-20">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-8 max-w-[1800px] mx-auto py-6">
                        
                        {/* Shard Switcher */}
                        <div className="flex items-center gap-4 overflow-x-auto hide-scrollbar py-2 w-full lg:w-auto">
                            <div className="hidden xl:flex items-center gap-4 pr-6 border-r-2 border-dashed border-[var(--theme-border)] text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic opacity-30">
                                <FiCpu size={14} /> DOMAIN_SHARDS
                            </div>
                            {NAV_ITEMS.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <NavLink
                                        key={item.id}
                                        to={item.path}
                                        className={({ isActive }) => `
                                            group flex items-center gap-4 px-8 py-4 rounded-[1.8rem] transition-all duration-700 text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap border-2 italic
                                            ${isActive
                                                ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] border-[var(--theme-text)] shadow-4xl scale-105'
                                                : 'text-[var(--theme-text-muted)] border-[var(--theme-border)] hover:bg-[var(--theme-bg-alt)] hover:text-[var(--theme-text)] hover:border-[var(--theme-primary)]/30'
                                            }
                                        `}
                                    >
                                        <Icon className={`w-4 h-4 ${branch === item.id ? 'animate-pulse' : ''}`} />
                                        <span>{item.label}</span>
                                    </NavLink>
                                )
                            })}
                        </div>

                        {/* Module Access */}
                        <div className="flex items-center gap-6 shrink-0 lg:border-l-2 border-dashed border-[var(--theme-border)] lg:pl-12 pt-2 lg:pt-0 w-full lg:w-auto justify-center lg:justify-end overflow-x-auto hide-scrollbar pb-2 lg:pb-0">
                            {MODULES.map((item) => {
                                 const Icon = item.icon;
                                 return (
                                     <NavLink
                                         key={item.id}
                                         to={item.path}
                                         end={item.end}
                                         className={({ isActive }) => `
                                             flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] transition-all duration-500 whitespace-nowrap px-6 py-4 rounded-[1.5rem] group relative italic
                                             ${isActive 
                                                 ? 'text-[var(--theme-primary)] bg-[var(--theme-primary)]/10 shadow-inner' 
                                                 : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-card)]'}
                                         `}
                                     >
                                         {({ isActive }) => (
                                             <>
                                                 <Icon className={`w-4 h-4 group-hover:scale-125 group-hover:rotate-12 transition-transform`} />
                                                 {item.label}
                                                 {isActive && (
                                                    <motion.div layoutId="module-pulse" className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[var(--theme-primary)] rounded-full shadow-[0_0_15px_rgba(var(--theme-primary-rgb),1)]" />
                                                 )}
                                             </>
                                         )}
                                     </NavLink>
                                 )
                            })}
                        </div>
                    </div>
                </div>

                {/* ── METADATA STRIP ── */}
                <div className="w-full bg-[var(--theme-bg-alt)]/40 border-b border-[var(--theme-border)] py-2 px-8 lg:px-20 flex items-center justify-between pointer-events-none">
                     <div className="flex items-center gap-6">
                        <span className="text-[9px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic opacity-30 leading-none">NETWORK_STABILITY: 99.98%</span>
                        <div className="w-16 h-1 bg-[var(--status-success)]/20 rounded-full overflow-hidden">
                            <motion.div initial={{ x: -64 }} animate={{ x: 64 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} className="w-8 h-full bg-[var(--status-success)]" />
                        </div>
                     </div>
                     <span className="text-[9px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic opacity-30 leading-none">NODE_ACCESS_TOKEN: GZS-X8-44</span>
                </div>

                {/* ── MAIN CONTENT AREA ── */}
                <main className="flex-1 flex flex-col relative w-full overflow-hidden">
                    <div className="flex-1 flex flex-col min-h-[calc(100vh-220px)] w-full relative z-10">
                        <Outlet />
                    </div>

                    {/* Background Artifacts */}
                    <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                         <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] bg-[var(--theme-primary)]/5 blur-[120px] rounded-full" />
                         <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-[var(--theme-primary)]/5 blur-[120px] rounded-full" />
                    </div>
                </main>

                <Footer />
            </div>
    );
};

export default CommunityLayout;

