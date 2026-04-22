import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
    FiCode, FiAward, FiVideo, FiBriefcase, FiEdit3, FiMusic, FiUsers, 
    FiArrowRight, FiActivity, FiGlobe, FiTrendingUp, FiZap, FiSearch, FiTerminal, FiShield,
    FiCpu, FiTarget, FiBox, FiLoader, FiCalendar, FiUser
} from 'react-icons/fi';
import { useTheme, usePageTheme } from '@/app/providers/ThemeProvider';
import Navbar from '@/shared/components/Navbar';
import Footer from '@/shared/components/Footer';
import { Helmet } from 'react-helmet-async';

import { COMMUNITY_BRANCHES, MOCK_COMMUNITY_EVENTS } from '@/shared/data/communityData';

// Mapping icons for mock data branches
const BRANCH_ICONS = {
    'dev': FiCode,
    'esports': FiAward,
    'content': FiVideo,
    'business': FiBriefcase,
    'art': FiEdit3,
    'writing': FiTerminal,
    'audio': FiMusic,
    'general': FiGlobe,
    'newcomers': FiZap
};

const CommunityHub = () => {
    usePageTheme('community');
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] font-body selection:bg-[var(--theme-primary)]/30 flex flex-col pt-[var(--header-height,64px)]">
            <Helmet>
                <title>Global Nexus | GzoneSphere Community</title>
            </Helmet>

            <Navbar />

            {/* BLOCK 1: Live Activity Pulse Bar */}
            <div className="w-full bg-[var(--theme-primary)]/5 border-b border-[var(--theme-border)] py-2.5 px-6 lg:px-20 flex items-center justify-between overflow-hidden">
                <div className="flex items-center gap-3 shrink-0">
                    <span className="w-2.5 h-2.5 bg-[var(--status-success)] rounded-full animate-pulse shadow-[0_0_8px_rgba(var(--status-success-rgb),1)]" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] italic opacity-60">
                        <span className="text-[var(--theme-text)]">7,790</span> members online across all branches
                    </span>
                </div>
                <div className="flex-1 max-w-2xl overflow-hidden px-8 relative">
                    <div className="ticker-track">
                        <span className="text-[10px] font-black uppercase tracking-widest italic opacity-40 whitespace-nowrap">
                            devkumar posted in Dev · 12s ago — New Art showcase post in Art · 45s ago — Tournament registration open in Esports · 1m ago — sync_master started a watch party in Content · 3m ago
                        </span>
                    </div>
                </div>
                <div className="hidden md:flex items-center gap-4 shrink-0">
                    <FiActivity size={12} className="text-[var(--theme-primary)] animate-pulse" />
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] italic opacity-30 leading-none">NETWORK_NOMINAL</span>
                </div>
            </div>

            <main className="flex-1 max-w-[1800px] mx-auto w-full px-8 lg:px-20 py-16 relative z-10 space-y-24">
                
                {/* Mobile Branch Navigation (Horizontal Scroll) */}
                <div className="lg:hidden -mx-8 px-8 overflow-x-auto hide-scrollbar flex items-center gap-4 pb-4">
                    {COMMUNITY_BRANCHES.map(branch => {
                        const Icon = BRANCH_ICONS[branch.slug] || FiShield;
                        return (
                            <button
                                key={branch.id}
                                onClick={() => navigate(`/community/${branch.slug}`)}
                                className="flex items-center gap-4 px-8 py-4 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-full shrink-0 text-[10px] font-black uppercase tracking-widest hover:border-[var(--theme-primary)] hover:bg-[var(--theme-primary)]/5 transition-all italic"
                            >
                                <Icon size={14} className="text-[var(--theme-primary)]" />
                                {branch.name.split(' ')[0]}
                            </button>
                        );
                    })}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                    
                    {/* ── BLOCK 2: BRANCH NAVIGATION SIDEBAR (Desktop) ── */}
                    <aside className="hidden lg:block lg:col-span-3 space-y-12 h-fit sticky top-32">
                        <div className="flex items-center gap-4 px-4 sticky top-0 bg-[var(--theme-bg)] z-10 pb-4">
                            <FiCpu className="text-[var(--theme-primary)]" />
                            <h3 className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic leading-none">NETWORK_SHARDS</h3>
                        </div>
                        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-4 custom-scrollbar">
                            {COMMUNITY_BRANCHES.map(branch => {
                                const Icon = BRANCH_ICONS[branch.slug] || FiShield;
                                return (
                                    <button 
                                        key={branch.id}
                                        onClick={() => navigate(`/community/${branch.slug}`)}
                                        className={`w-full flex items-center gap-5 px-6 py-5 rounded-[2rem] bg-[var(--theme-card)] border transition-all group relative overflow-hidden italic
                                            ${branch.slug === 'dev' ? 'border-[var(--theme-primary)] bg-[var(--theme-primary)]/5 shadow-inner' : 'border-[var(--theme-border)] hover:border-[var(--theme-primary)] hover:bg-[var(--theme-bg-alt)]'}`}
                                    >
                                        <div className={`p-4 rounded-2xl flex items-center justify-center transition-all duration-700
                                            ${branch.slug === 'dev' ? 'bg-[var(--theme-primary)] text-white shadow-xl rotate-6' : 'bg-[var(--theme-bg-alt)] border border-[var(--theme-border)] group-hover:rotate-12 group-hover:text-[var(--theme-primary)] group-hover:bg-white'}`}>
                                            <Icon size={20} strokeWidth={2.5} />
                                        </div>
                                        <div className="text-left flex-1 min-w-0">
                                            <p className={`text-[11px] font-black uppercase tracking-widest leading-none truncate group-hover:text-[var(--theme-primary)] transition-colors ${branch.slug === 'dev' ? 'text-[var(--theme-primary)]' : 'text-[var(--theme-text)]'}`}>
                                                {branch.name}
                                            </p>
                                            <div className="flex items-center gap-3 mt-2 opacity-30 group-hover:opacity-60 transition-opacity">
                                                <span className="text-[9px] font-bold tracking-widest uppercase">{branch.member_count?.toLocaleString()} MEMBERS</span>
                                                <div className="w-1 h-1 bg-[var(--theme-text)] rounded-full" />
                                                <span className="text-[9px] font-bold tracking-widest uppercase text-[var(--status-success)]">{Math.floor((branch.member_count || 0) * 0.15)} ONLINE</span>
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </aside>

                    {/* ── CENTER: COMMAND NEXUS ── */}
                    <div className="lg:col-span-9 xl:col-span-6 space-y-24">
                        <header className="space-y-16 text-center lg:text-left relative">
                            {/* Cinematic Glow Behind Hero */}
                            <div className="absolute -top-32 -left-32 w-64 h-64 bg-[var(--theme-primary)] opacity-10 blur-[100px] rounded-full animate-pulse" />
                            
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center justify-center lg:justify-start gap-6"
                            >
                                <div className="w-4 h-4 bg-[var(--status-success)] rounded-full animate-pulse shadow-[0_0_20px_rgba(var(--status-success-rgb),1)]" />
                                <span className="text-[14px] font-black uppercase tracking-[0.8em] text-[var(--theme-primary)] italic drop-shadow-sm">7,790 ENTITIES_ALIGNED</span>
                            </motion.div>

                            <motion.h1 
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="text-7xl md:text-[10rem] font-black uppercase tracking-tighter text-[var(--theme-text)] leading-[0.75] italic relative font-heading"
                            >
                                NETWORK <br /> 
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--theme-primary)] via-[var(--theme-text)] to-[var(--theme-primary)] bg-[length:200%_auto] animate-gradient-slow italic">COMMAND</span>
                                <span className="absolute -right-4 top-0 text-xl font-black text-[var(--theme-primary)] opacity-20 hidden md:block select-none tracking-[0.5em]">v4.08</span>
                            </motion.h1>

                            <motion.div 
                                initial={{ opacity: 0, width: 0 }}
                                animate={{ opacity: 1, width: '100%' }}
                                transition={{ delay: 0.5, duration: 1 }}
                                className="relative max-w-5xl mx-auto lg:mx-0 group"
                            >
                                <div className="absolute inset-0 bg-[var(--theme-primary)] opacity-5 blur-[40px] rounded-full group-focus-within:opacity-20 transition-opacity" />
                                <FiSearch className="absolute left-10 top-1/2 -translate-y-1/2 text-[var(--theme-primary)] opacity-40 group-focus-within:opacity-100 group-focus-within:scale-110 transition-all" size={32} strokeWidth={2.5} />
                                <input
                                    type="text"
                                    placeholder="SEARCH BREADCRUMBS, SHARDS, OR OPERATORS..."
                                    className="w-full pl-28 pr-12 py-10 bg-[var(--theme-card)]/40 backdrop-blur-3xl border-2 border-[var(--theme-border)] rounded-[3.5rem] text-sm font-black uppercase tracking-[0.3em] focus:ring-[2rem] focus:ring-[var(--theme-primary)]/5 focus:border-[var(--theme-primary)]/60 outline-none transition-all italic text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] placeholder:opacity-20 shadow-6xl"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                <div className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center gap-4 opacity-20 group-focus-within:opacity-100 transition-opacity">
                                    <span className="text-[10px] font-black italic">CTRL+K</span>
                                    <FiTerminal size={20} />
                                </div>
                            </motion.div>
                        </header>

                        {/* BLOCK 3: Events Strip */}
                        <section className="space-y-12">
                            <div className="flex items-center justify-between px-10">
                                <div className="space-y-2">
                                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-primary)] italic opacity-60">MISSION_CYCLES</p>
                                    <h3 className="text-4xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] flex items-center gap-8">
                                        <FiCalendar className="text-[var(--theme-primary)]" /> UPCOMING_EVENTS
                                    </h3>
                                </div>
                                <button className="text-[11px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-all italic opacity-40 hover:opacity-100">EXPLORE_FULL_CALENDAR</button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {MOCK_COMMUNITY_EVENTS.slice(0, 3).map((event, idx) => (
                                    <div key={event.id} className="bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[3.5rem] p-10 space-y-8 group hover:border-[var(--theme-primary)]/40 transition-all shadow-sm relative overflow-hidden h-full flex flex-col justify-between">
                                        <div className="space-y-6 relative z-10">
                                            <div className="flex items-start justify-between">
                                                <div className="w-14 h-14 rounded-2xl bg-[var(--theme-bg-alt)] border border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-primary)] shadow-inner group-hover:scale-110 transition-transform">
                                                    <FiZap size={24} />
                                                </div>
                                                <span className="px-5 py-2 bg-[var(--theme-primary)]/5 text-[var(--theme-primary)] border border-[var(--theme-primary)]/20 rounded-full text-[9px] font-black uppercase tracking-widest italic">{event.event_type}</span>
                                            </div>
                                            <h4 className="text-xl font-black uppercase italic tracking-tighter text-[var(--theme-text)] leading-tight group-hover:text-[var(--theme-primary)] transition-colors">{event.title}</h4>
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-4 text-[var(--theme-text-muted)] opacity-60">
                                                    <FiCalendar size={14} />
                                                    <span className="text-[10px] font-black uppercase tracking-widest italic">{new Date(event.start_at).toLocaleDateString()}</span>
                                                </div>
                                                <div className="flex items-center gap-4 text-[var(--theme-text-muted)] opacity-60">
                                                    <FiUser size={14} />
                                                    <span className="text-[10px] font-black uppercase tracking-widest italic">@{event.created_by_user?.username}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pt-8 border-t-2 border-dashed border-[var(--theme-border)] flex items-center justify-between relative z-10">
                                            <span className="text-[11px] font-black uppercase tracking-[0.3em] italic text-[var(--status-success)]">{Math.floor(Math.random() * 50) + 12} RSVP'd</span>
                                            <button className="px-8 py-3 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-xl text-[9px] font-black uppercase tracking-[0.3em] hover:bg-[var(--theme-primary)] hover:text-white transition-all italic shadow-4xl group-hover:scale-105">RSVP</button>
                                        </div>
                                        <FiActivity className="absolute bottom-[-50px] right-[-50px] opacity-[0.02] text-[var(--theme-primary)] rotate-12 pointer-events-none" size={200} />
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="space-y-12">
                            <div className="flex items-center justify-between px-10">
                                <h3 className="text-4xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] flex items-center gap-8">
                                    <FiBox className="text-[var(--theme-primary)]" /> DISPATCH_SHARDS
                                </h3>
                                <div className="flex items-center gap-4">
                                     <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic opacity-30">SORT_ALGO_V2</span>
                                     <div className="w-2 h-2 bg-[var(--theme-primary)] rounded-full animate-ping" />
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                {COMMUNITY_BRANCHES.filter(b => b.name.toLowerCase().includes(searchQuery.toLowerCase())).map((branch, idx) => {
                                    const Icon = BRANCH_ICONS[branch.slug] || FiShield;
                                    return (
                                        <motion.div
                                            key={branch.id}
                                            initial={{ opacity: 0, y: 40 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: idx * 0.05, duration: 0.6, ease: "easeOut" }}
                                            whileHover={{ y: -10, scale: 1.02 }}
                                            onClick={() => navigate(`/community/${branch.slug}`)}
                                            className="group bg-[var(--theme-card)]/60 backdrop-blur-3xl rounded-[5rem] border-2 border-[var(--theme-border)] p-12 flex flex-col hover:shadow-6xl hover:shadow-[var(--theme-primary)]/20 hover:border-[var(--theme-primary)]/40 transition-all cursor-pointer relative overflow-hidden"
                                        >
                                            <div className="flex items-start justify-between mb-16 relative z-10">
                                                <div className="w-24 h-24 rounded-[2.5rem] bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] flex items-center justify-center transition-all duration-1000 group-hover:rotate-[360deg] group-hover:scale-110 group-hover:bg-[var(--theme-text)] group-hover:text-[var(--theme-bg)] shadow-6xl">
                                                    <Icon size={36} strokeWidth={2.5} />
                                                </div>
                                                <div className="text-right space-y-2">
                                                    <span className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] block italic opacity-20 leading-none group-hover:opacity-100 group-hover:text-[var(--theme-primary)] transition-all">POLL_SYNC</span>
                                                    <span className="text-5xl font-black text-[var(--theme-text)] italic tracking-tighter leading-none">{branch.member_count?.toLocaleString()}</span>
                                                </div>
                                            </div>
                                            
                                            <div className="flex-1 space-y-6 relative z-10">
                                                <h3 className="text-5xl font-black uppercase tracking-tighter text-[var(--theme-text)] leading-none italic group-hover:text-[var(--theme-primary)] transition-colors">
                                                    {branch.name}
                                                </h3>
                                                <p className="text-[14px] font-bold uppercase tracking-tight text-[var(--theme-text-muted)] leading-relaxed italic opacity-40 group-hover:opacity-100 transition-opacity max-w-sm">
                                                    {branch.description}
                                                </p>
                                            </div>

                                            <div className="mt-16 pt-12 border-t-2 border-dashed border-[var(--theme-border)] flex items-center justify-between relative z-10">
                                                <div className="flex items-center gap-6">
                                                    <div className="w-3 h-3 bg-[var(--status-success)] rounded-full shadow-[0_0_20px_rgba(var(--status-success-rgb),1)] animate-pulse" />
                                                    <span className="text-[11px] font-black uppercase tracking-[0.6em] text-[var(--status-success)] italic drop-shadow-sm">DOM_LIVE</span>
                                                </div>
                                                <div className="flex items-center gap-4 group-hover:translate-x-4 transition-transform duration-700">
                                                    <span className="text-[11px] font-black text-[var(--theme-text-muted)] uppercase tracking-[0.4em] italic opacity-0 group-hover:opacity-40 transition-opacity">ACCESS_SHARD</span>
                                                    <FiArrowRight className="text-[var(--theme-primary)]" size={32} strokeWidth={4} />
                                                </div>
                                            </div>
                                            
                                            {/* Decorative Background Trace */}
                                            <FiActivity size={350} className="absolute bottom-[-100px] right-[-100px] opacity-[0.01] text-[var(--theme-primary)] rotate-12 group-hover:rotate-45 transition-transform duration-[10s] pointer-events-none" />
                                            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--theme-primary)]/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </section>
                    </div>

                    {/* ── RIGHT: TELEMETRY & FEED (Desktop/Wide) ── */}
                    <aside className="hidden xl:block xl:col-span-3 space-y-16">
                        {/* Global Telemetry */}
                        <div className="bg-[var(--theme-card)] rounded-[4.5rem] border-2 border-[var(--theme-border)] p-12 space-y-12 relative overflow-hidden group shadow-sm">
                            <div className="relative z-10 space-y-12">
                                <div className="flex items-center justify-between border-b-2 border-dashed border-[var(--theme-border)] pb-10">
                                    <div className="w-16 h-16 bg-[var(--theme-bg-alt)] rounded-2xl flex items-center justify-center text-[var(--theme-primary)] border border-[var(--theme-border)] shadow-4xl group-hover:rotate-[360deg] transition-transform duration-1000">
                                        <FiTarget size={32} />
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                      <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] opacity-30 italic leading-none">CORE_SYNC</span>
                                      <span className="text-[12px] font-black text-[var(--status-success)] italic uppercase tracking-widest leading-none">NOMINAL_SYNC</span>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic opacity-30 leading-none">TOTAL_ALIGNMENT</h4>
                                    <div className="text-7xl font-black italic tracking-tighter text-[var(--theme-text)] leading-none">7,790</div>
                                </div>
                                <div className="space-y-8">
                                    <div className="flex justify-between items-center px-2">
                                        <span className="text-[11px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] italic leading-none">LIVE_HANDSHAKES</span>
                                        <span className="text-[16px] font-black text-[var(--theme-primary)] italic leading-none">1,242</span>
                                    </div>
                                    <div className="h-3 bg-[var(--theme-bg-alt)] rounded-full overflow-hidden border-2 border-[var(--theme-border)] p-1 shadow-inner">
                                        <motion.div
                                          initial={{ width: 0 }}
                                          animate={{ width: '16%' }}
                                          className="h-full bg-[var(--theme-primary)] rounded-full shadow-[0_0_20px_rgba(var(--theme-primary-rgb),0.6)]"
                                        />
                                    </div>
                                </div>
                            </div>
                            <FiActivity size={300} className="absolute bottom-[-80px] right-[-80px] opacity-[0.03] text-[var(--theme-primary)] rotate-45 transition-transform duration-[10s] group-hover:scale-110" />
                        </div>

                        {/* Recent Broadcasts */}
                        <div className="bg-[var(--theme-text)] rounded-[4.5rem] p-12 text-[var(--theme-bg)] space-y-12 relative overflow-hidden group shadow-4xl border border-white/5">
                            <h3 className="text-[11px] font-black uppercase tracking-[0.6em] text-white/30 italic flex items-center gap-5 leading-none mb-6">
                                <FiZap className="text-[var(--theme-primary)] animate-pulse" /> TRANSMISSION_LOGS
                            </h3>
                            <div className="space-y-12 relative z-10">
                                {[
                                    { user: 'khali_dev', action: 'UPDATED_SHARD: CORE_V2', time: '2M', id: 'K' },
                                    { user: 'wizard_art', action: 'DEPLOYED_ENTITY: MESH_01', time: '5M', id: 'W' },
                                    { user: 'content_pro', action: 'SHARD_JOIN: MEDIA_HUB', time: '12M', id: 'C' },
                                    { user: 'strategy_x', action: 'OBJECTIVE_SYNK: LFG_5', time: '18M', id: 'S' },
                                ].map((item, idx) => (
                                    <div key={idx} className="flex gap-8 group/item cursor-pointer">
                                        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-xl font-black italic text-white/40 group-hover/item:bg-[var(--theme-primary)] group-hover/item:text-white group-hover/item:shadow-4xl transition-all shadow-xl">
                                            {item.id}
                                        </div>
                                        <div className="flex-1 space-y-2 py-1.5 border-b border-white/5 group-hover/item:border-[var(--theme-primary)]/30 transition-colors pb-6 last:border-none">
                                            <div className="flex justify-between items-center">
                                                <span className="text-[14px] font-black text-white italic uppercase tracking-tighter leading-none group-hover/item:text-[var(--theme-primary)] transition-colors">@{item.user}</span>
                                                <span className="text-[10px] font-black text-white/20 uppercase italic">{item.time}</span>
                                            </div>
                                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 italic leading-none group-hover/item:text-white/60 transition-colors">{item.action}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full py-6 bg-white/5 hover:bg-[var(--theme-primary)] text-white border border-white/10 rounded-3xl text-[11px] font-black uppercase tracking-[0.4em] transition-all italic shadow-2xl">EXPAND_LOG_ARCHIVE</button>
                            <FiTerminal size={300} className="absolute bottom-[-100px] left-[-100px] opacity-[0.02] text-[var(--theme-primary)] group-hover:scale-110 transition-transform duration-[15s]" />
                        </div>
                    </aside>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default CommunityHub;
