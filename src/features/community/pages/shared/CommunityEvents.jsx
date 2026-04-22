import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
    FiCalendar, FiClock, FiPlus, FiUsers, FiMapPin,
    FiGrid, FiList, FiCheck, FiAward, FiEdit3, FiMusic,
    FiCode, FiSmartphone, FiBriefcase, FiUser, FiX,
    FiActivity, FiTarget, FiZap, FiBox, FiArrowRight, FiVideo
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_COMMUNITY_EVENTS, MOCK_BRANCHES } from '@/shared/data/communityData';
import { useAuth } from '@/app/providers/AuthProvider';

const BRANCH_ICONS = {
    dev: FiCode, esports: FiActivity, art: FiEdit3,
    writing: FiUser, music: FiMusic, business: FiBriefcase, content: FiSmartphone,
};

const EVENT_TYPE_COLORS = {
    workshop: 'bg-[var(--theme-primary)]/5 text-[var(--theme-primary)] border-[var(--theme-primary)]/20 shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.1)]',
    watch_party: 'bg-[var(--status-success)]/5 text-[var(--status-success)] border-[var(--status-success)]/20 ',
    ama: 'bg-[var(--status-warning)]/5 text-[var(--status-warning)] border-[var(--status-warning)]/20',
    jam: 'bg-[var(--status-error)]/5 text-[var(--status-error)] border-[var(--status-error)]/20',
};

export default function CommunityEvents() {
    const { branch: branchParam } = useParams();
    const { user } = useAuth();
    const [viewMode, setViewMode] = useState('grid');
    const [activeFilter, setActiveFilter] = useState(branchParam || 'all');
    const [interested, setInterested] = useState(new Set());
    const [isCreateOpen, setIsCreateOpen] = useState(false);

    const isAdmin = user?.role === 'admin' || user?.role === 'super_admin';

    const getBranchType = (branch_id = '') => branch_id.split('-')[1];

    const filtered = MOCK_COMMUNITY_EVENTS.filter(e =>
        activeFilter === 'all' || getBranchType(e.branch_id) === activeFilter
    );

    const toggleInterest = (id) => {
        const next = new Set(interested);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        setInterested(next);
    };

    return (
        <div className="flex-1 p-10 lg:p-20 space-y-24 bg-[var(--theme-bg)] relative overflow-hidden selection:bg-[var(--theme-primary)]/30">
            
            {/* Cinematic Background Artifacts */}
            <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[120px] rounded-full pointer-events-none" />

            {/* ── HEADER ── */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 relative z-10 border-b-2 border-dashed border-[var(--theme-border)]/50 pb-16">
                <div className="space-y-6">
                    <div className="flex items-center gap-5">
                        <FiCalendar className="text-[var(--theme-primary)] animate-pulse shadow-xl" size={24} />
                        <span className="text-[12px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic opacity-30">TEMPORAL_REGISTRY_V4.08</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] leading-[0.85]">
                        CHRONOS <br/> <span className="opacity-10 text-stroke-thin">PHASES</span>
                    </h1>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6">
                    <div className="flex bg-[var(--theme-card)]/40 backdrop-blur-3xl p-2 rounded-[1.5rem] border-2 border-[var(--theme-border)]">
                        <button
                            onClick={() => setViewMode('list')}
                            className={`px-6 py-3 rounded-xl transition-all flex items-center gap-3 text-[10px] font-black uppercase tracking-widest italic ${viewMode === 'list' ? 'bg-[var(--theme-primary)] text-white shadow-xl' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'}`}
                        >
                            <FiList size={14} /> LIST
                        </button>
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`px-6 py-3 rounded-xl transition-all flex items-center gap-3 text-[10px] font-black uppercase tracking-widest italic ${viewMode === 'grid' ? 'bg-[var(--theme-primary)] text-white shadow-xl' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'}`}
                        >
                            <FiGrid size={14} /> GRID
                        </button>
                    </div>
                    {isAdmin && (
                        <button
                            onClick={() => setIsCreateOpen(true)}
                            className="w-full sm:w-auto px-10 py-5 bg-[var(--theme-text)] text-[var(--theme-bg)] hover:bg-[var(--theme-primary)] hover:text-white rounded-[2rem] text-[11px] font-black uppercase tracking-[0.4em] transition-all italic flex items-center justify-center gap-5 shadow-4xl active:scale-95 group font-black"
                        >
                            <FiPlus strokeWidth={4} className="group-hover:rotate-90 transition-transform" /> LOG_PHASE
                        </button>
                    )}
                </div>
            </div>

            {/* ── SECTOR FILTER ── */}
            <div className="flex flex-wrap items-center gap-4 relative z-10">
                <button
                    onClick={() => setActiveFilter('all')}
                    className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.4em] transition-all italic border-2 ${
                        activeFilter === 'all'
                            ? 'bg-[var(--theme-primary)] text-white border-[var(--theme-primary)] shadow-2xl scale-105'
                            : 'bg-[var(--theme-card)] text-[var(--theme-text-muted)] border-[var(--theme-border)] hover:text-[var(--theme-text)] hover:border-[var(--theme-primary)]/40'
                    }`}
                >
                    ALL_SECTORS
                </button>
                {MOCK_BRANCHES.slice(0, 7).map(b => (
                    <button
                        key={b.id}
                        onClick={() => setActiveFilter(b.branch_type)}
                        className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.4em] transition-all italic border-2 ${
                            activeFilter === b.branch_type
                                ? 'bg-[var(--theme-primary)] text-white border-[var(--theme-primary)] shadow-2xl scale-105'
                                : 'bg-[var(--theme-card)] text-[var(--theme-text-muted)] border-[var(--theme-border)] hover:text-[var(--theme-text)] hover:border-[var(--theme-primary)]/40'
                        }`}
                    >
                        {b.name.replace(/ /g, '_').toUpperCase()}
                    </button>
                ))}
            </div>

            {/* ── EVENTS CONTENT ── */}
            {filtered.length === 0 ? (
                <div className="py-64 text-center bg-[var(--theme-card)]/40 backdrop-blur-3xl border-2 border-dashed border-[var(--theme-border)] rounded-[5rem] flex flex-col items-center justify-center space-y-12 opacity-20 relative z-10">
                    <FiCalendar size={120} className="animate-pulse" />
                    <div className="space-y-4">
                        <p className="text-4xl font-black uppercase tracking-tighter italic text-[var(--theme-text)]">No_Phases_Logged</p>
                        <p className="text-[11px] uppercase font-black tracking-[0.6em] italic">RECONFIGURE_TEMPORAL_SCAN</p>
                    </div>
                </div>
            ) : (
                <div className={`grid gap-12 pb-32 relative z-10 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                    <AnimatePresence mode="popLayout">
                        {filtered.map((event, idx) => {
                            const Icon = BRANCH_ICONS[getBranchType(event.branch_id)] || FiCalendar;
                            const typeCls = EVENT_TYPE_COLORS[event.event_type] || EVENT_TYPE_COLORS.workshop;
                            const isGoing = interested.has(event.id);
                            return (
                                <motion.div
                                    key={event.id}
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className={`group relative bg-[var(--theme-card)]/60 backdrop-blur-3xl border-2 border-[var(--theme-border)] rounded-[4.5rem] p-12 flex hover:border-[var(--theme-primary)]/40 hover:shadow-6xl transition-all cursor-pointer overflow-hidden ${viewMode === 'list' ? 'flex-row items-center gap-12' : 'flex-col min-h-[500px]'}`}
                                >
                                    {/* Abstract Decor */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-[var(--theme-primary)]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    
                                    {/* Event Icon/Date Side */}
                                    <div className={`shrink-0 flex flex-col items-center justify-center ${viewMode === 'list' ? 'w-32 h-32 rounded-[2.5rem]' : 'w-24 h-24 rounded-[2rem] mb-12'} bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] group-hover:bg-[var(--theme-text)] group-hover:text-[var(--theme-bg)] transition-all shadow-4xl relative overflow-hidden`}>
                                        <Icon size={viewMode === 'list' ? 40 : 24} strokeWidth={3} className="relative z-10 mb-2" />
                                        <span className="text-[10px] font-black uppercase tracking-widest italic opacity-40 leading-none">
                                            {event.start_at ? new Date(event.start_at).toLocaleDateString('en-US', { month: 'short' }).toUpperCase() : 'TBD'}
                                        </span>
                                        <span className="text-2xl font-black italic leading-none">
                                            {event.start_at ? new Date(event.start_at).getDate() : '??'}
                                        </span>
                                    </div>

                                    <div className="flex-1 min-w-0 space-y-6">
                                        <div className="flex items-center gap-4">
                                            <span className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.4em] italic border-2 transition-all ${typeCls}`}>
                                                {event.event_type?.toUpperCase().replace('_', ' ')}
                                            </span>
                                            <span className="text-[10px] font-black text-[var(--theme-text-muted)] uppercase tracking-[0.3em] italic opacity-30">
                                                SECTOR_{getBranchType(event.branch_id)?.toUpperCase()}
                                            </span>
                                        </div>
                                        
                                        <h3 className="text-4xl font-black uppercase tracking-tighter text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors leading-[0.9] italic">
                                            {event.title}
                                        </h3>

                                        <div className={`grid gap-6 ${viewMode === 'list' ? 'grid-cols-3' : 'grid-cols-2 pt-6 border-t-2 border-dashed border-[var(--theme-border)]/50'}`}>
                                            <div className="space-y-1">
                                                <p className="text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic opacity-40">START_TIMESTAMP</p>
                                                <div className="flex items-center gap-3 text-[11px] font-black text-[var(--theme-text)] italic tracking-widest">
                                                    <FiClock className="text-[var(--theme-primary)]" />
                                                    {event.start_at ? new Date(event.start_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'LOGGED'}
                                                </div>
                                            </div>
                                            <div className="space-y-1">
                                                <p className="text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic opacity-40">OPERATOR_ID</p>
                                                <div className="flex items-center gap-3 text-[11px] font-black text-[var(--theme-text)] italic tracking-widest">
                                                    <FiUser className="text-[var(--theme-primary)]" />
                                                    {event.created_by_user?.display_name?.toUpperCase() || 'PHASE_ADMIN'}
                                                </div>
                                            </div>
                                            <div className="space-y-1">
                                                <p className="text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic opacity-40">COORD_LINK</p>
                                                <div className="flex items-center gap-3 text-[11px] font-black text-[var(--theme-text)] italic tracking-widest">
                                                    <FiVideo className="text-[var(--theme-primary)]" />
                                                    VOIP_STABLE
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* RSVP Side */}
                                    <div className={`shrink-0 ${viewMode === 'list' ? 'ml-12' : 'mt-auto pt-12'}`}>
                                        <button
                                            onClick={e => { e.stopPropagation(); toggleInterest(event.id); }}
                                            className={`w-full px-12 py-6 rounded-[2.5rem] text-[12px] font-black uppercase tracking-[0.6em] border-4 transition-all flex items-center justify-center gap-6 italic active:scale-95 shadow-6xl ${
                                                isGoing
                                                    ? 'bg-[var(--status-success)]/10 text-[var(--status-success)] border-[var(--status-success)]/40 shadow-[0_0_30px_rgba(var(--status-success-rgb),0.2)]'
                                                    : 'bg-[var(--theme-text)] text-[var(--theme-bg)] border-[var(--theme-text)] hover:bg-[var(--theme-primary)] hover:text-white hover:border-[var(--theme-primary)]'
                                            }`}
                                        >
                                            {isGoing ? <><FiCheck size={20} strokeWidth={5} /> LOGGED_IN</> : 'INITIATE_RSVP'}
                                        </button>
                                    </div>

                                    <FiActivity size={300} className="absolute bottom-[-100px] right-[-100px] opacity-[0.01] text-[var(--theme-primary)] rotate-12 group-hover:scale-110 transition-transform duration-[15s] pointer-events-none" />
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            )}

            {/* ── CREATE MODAL ── */}
            <AnimatePresence>
                {isCreateOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-8">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-[var(--theme-bg)]/80 backdrop-blur-xl"
                            onClick={() => setIsCreateOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 40 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 40 }}
                            className="bg-[var(--theme-card)] border-4 border-[var(--theme-border)] w-full max-w-3xl rounded-[5rem] relative z-10 overflow-hidden shadow-6xl"
                        >
                            <div className="p-16 space-y-12">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-2">
                                        <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">LOG_PHASE</h2>
                                        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic opacity-40">TEMPORAL_SEQUENCE_ENTRY</p>
                                    </div>
                                    <button onClick={() => setIsCreateOpen(false)} className="w-16 h-16 flex items-center justify-center bg-[var(--theme-bg-alt)] hover:bg-[var(--theme-primary)] hover:text-white rounded-[1.8rem] border-2 border-[var(--theme-border)] text-[var(--theme-text-muted)] group transition-all shadow-2xl">
                                        <FiX size={32} strokeWidth={3} className="group-hover:rotate-90 transition-transform" />
                                    </button>
                                </div>
                                <form className="space-y-8" onSubmit={e => { e.preventDefault(); setIsCreateOpen(false); }}>
                                    <div className="space-y-4">
                                        <label className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic block ml-6">PHASE_IDENTITY</label>
                                        <input required type="text" placeholder="ENTER_PHASE_TITLE..." className="w-full px-12 py-8 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-[2.5rem] text-[15px] font-black uppercase tracking-[0.1em] outline-none focus:border-[var(--theme-primary)]/60 transition-all italic text-[var(--theme-text)] placeholder:opacity-20" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <label className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic block ml-6">CHRONOS_MARK</label>
                                            <input type="date" className="w-full px-12 py-8 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-[2.5rem] text-[15px] font-black uppercase tracking-[0.1em] outline-none focus:border-[var(--theme-primary)]/60 transition-all italic text-[var(--theme-text)] color-scheme-dark" />
                                        </div>
                                        <div className="space-y-4">
                                            <label className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic block ml-6">PRECISION_TIME</label>
                                            <input type="time" className="w-full px-12 py-8 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-[2.5rem] text-[15px] font-black uppercase tracking-[0.1em] outline-none focus:border-[var(--theme-primary)]/60 transition-all italic text-[var(--theme-text)] color-scheme-dark" />
                                        </div>
                                    </div>
                                    <button type="submit" className="w-full py-10 bg-[var(--theme-text)] text-[var(--theme-bg)] hover:bg-[var(--theme-primary)] hover:text-white rounded-[3rem] text-[14px] font-black uppercase tracking-[0.8em] transition-all italic shadow-6xl active:scale-95 group mt-8 font-black">
                                        EXECUTE_PHASE_LOG
                                    </button>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

