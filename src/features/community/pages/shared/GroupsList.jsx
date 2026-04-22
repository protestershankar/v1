import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
    FiPlus, FiGlobe, FiUsers, FiSearch, FiLock, FiX, FiActivity, FiTarget, 
    FiCpu, FiBox, FiArrowRight, FiZap 
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_GROUPS } from '@/shared/data/communityData';

export default function GroupsList() {
    const { branch } = useParams();
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [visibility, setVisibility] = useState('public');

    const filtered = MOCK_GROUPS.filter(g => {
        const matchesSearch = !search ||
            g.name.toLowerCase().includes(search.toLowerCase()) ||
            g.description.toLowerCase().includes(search.toLowerCase());
        const matchesBranch = !branch || g.branch_slug === branch;
        const matchesFilter =
            filter === 'all' ||
            (filter === 'public' && g.visibility === 'public') ||
            (filter === 'my' && g.id === MOCK_GROUPS[0]?.id);
        return matchesSearch && matchesBranch && matchesFilter;
    });

    return (
        <div className="flex-1 p-10 lg:p-20 space-y-24 bg-[var(--theme-bg)] relative overflow-hidden">
            
            {/* Cinematic Background Artifacts */}
            <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[120px] rounded-full pointer-events-none" />
            
            {/* ── HEADER ── */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 relative z-10 border-b-2 border-dashed border-[var(--theme-border)]/50 pb-16">
                <div className="space-y-6">
                    <div className="flex items-center gap-5">
                        <FiUsers className="text-[var(--theme-primary)] animate-pulse shadow-xl" size={24} />
                        <span className="text-[12px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic opacity-30">CELLULAR_CLUSTERS_V4.08</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] leading-[0.85]">
                        POPULANT <br/> <span className="opacity-10 text-stroke-thin">GROUPS</span>
                    </h1>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6">
                    <div className="relative group w-full sm:w-auto">
                        <FiSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-[var(--theme-text-muted)] group-focus-within:text-[var(--theme-primary)] transition-colors" />
                        <input
                            type="text"
                            placeholder="SEARCH_CLUSTERS..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="w-full sm:w-72 pl-16 pr-8 py-5 bg-[var(--theme-card)]/40 border-2 border-[var(--theme-border)] rounded-[2rem] text-[10px] font-black uppercase tracking-[0.2em] outline-none focus:border-[var(--theme-primary)]/40 hover:bg-[var(--theme-bg-alt)]/40 transition-all italic text-[var(--theme-text)]"
                        />
                    </div>
                    <button
                        onClick={() => setIsCreateOpen(true)}
                        className="w-full sm:w-auto px-10 py-5 bg-[var(--theme-text)] text-[var(--theme-bg)] hover:bg-[var(--theme-primary)] hover:text-white rounded-[2rem] text-[11px] font-black uppercase tracking-[0.4em] transition-all italic flex items-center justify-center gap-5 shadow-4xl active:scale-95 group font-black"
                    >
                        <FiPlus strokeWidth={4} className="group-hover:rotate-90 transition-transform" /> START_NEW_CLUSTER
                    </button>
                </div>
            </div>

            {/* ── FILTERS ── */}
            <div className="flex items-center gap-4 relative z-10">
                {['all', 'public', 'my'].map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.4em] transition-all italic border-2 ${
                            filter === f
                                ? 'bg-[var(--theme-primary)] text-white border-[var(--theme-primary)] shadow-2xl scale-105'
                                : 'bg-[var(--theme-card)] text-[var(--theme-text-muted)] border-[var(--theme-border)] hover:text-[var(--theme-text)] hover:border-[var(--theme-primary)]/40'
                        }`}
                    >
                        {f === 'all' ? 'ALL_CLUSTERS' : f === 'my' ? 'MY_ALIGNMENTS' : 'PUBLIC_NODES'}
                    </button>
                ))}
            </div>

            {/* ── GRID ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 relative z-10 pb-32">
                <AnimatePresence mode="popLayout">
                    {filtered.length === 0 ? (
                        <div className="col-span-full py-48 text-center bg-[var(--theme-card)]/40 rounded-[5rem] border-2 border-dashed border-[var(--theme-border)] flex flex-col items-center justify-center space-y-8 opacity-20">
                            <FiCpu size={100} className="animate-spin-slow" />
                            <div className="space-y-2">
                                <p className="text-3xl font-black uppercase tracking-tighter italic">No_Clusters_Detected</p>
                                <p className="text-[10px] uppercase font-black tracking-[0.5em] italic">RECONFIGURE_SEARCH_PARAM</p>
                            </div>
                        </div>
                    ) : filtered.map((group, idx) => (
                        <motion.div
                            key={group.id}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="group relative bg-[var(--theme-card)]/60 backdrop-blur-3xl border-2 border-[var(--theme-border)] rounded-[4.5rem] p-12 flex flex-col hover:border-[var(--theme-primary)]/40 hover:shadow-6xl transition-all cursor-pointer overflow-hidden h-full"
                            onClick={() => navigate(`/community/${branch || group.branch_slug}/groups/${group.id}`)}
                        >
                            {/* Abstract Glow */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--theme-primary)]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                            <div className="flex items-start justify-between mb-12 relative z-10">
                                <div className="w-20 h-20 bg-[var(--theme-bg-alt)] rounded-[2rem] border-2 border-[var(--theme-border)] flex items-center justify-center text-3xl font-black text-[var(--theme-text-muted)] group-hover:bg-[var(--theme-text)] group-hover:text-[var(--theme-bg)] group-hover:rotate-12 group-hover:scale-110 transition-all shadow-4xl">
                                    {group.name[0]}
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <span className={`flex items-center gap-3 px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.3em] italic border-2 shadow-inner ${
                                        group.visibility === 'public'
                                            ? 'bg-[var(--status-success)]/5 text-[var(--status-success)] border-[var(--status-success)]/20'
                                            : 'bg-[var(--status-warning)]/5 text-[var(--status-warning)] border-[var(--status-warning)]/20'
                                    }`}>
                                        {group.visibility === 'public' ? <FiGlobe size={10} /> : <FiLock size={10} />}
                                        {group.visibility.toUpperCase()}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-4 relative z-10 flex-1">
                                <h3 className="text-4xl font-black uppercase tracking-tighter text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors italic leading-none">
                                    {group.name}
                                </h3>
                                <p className="text-[13px] font-bold text-[var(--theme-text-muted)] leading-relaxed italic opacity-40 group-hover:opacity-100 transition-opacity line-clamp-3">
                                    {group.description}
                                </p>
                            </div>

                            <div className="mt-16 pt-10 border-t-2 border-dashed border-[var(--theme-border)] flex items-center justify-between relative z-10">
                                <div className="flex items-center gap-4">
                                    <FiUsers size={16} className="text-[var(--theme-primary)]" />
                                    <span className="text-[11px] font-black uppercase tracking-[0.3em] text-[var(--theme-text)] italic">
                                        {group.member_count?.toLocaleString()} NODES
                                    </span>
                                </div>
                                <div className="flex items-center gap-4 group-hover:translate-x-4 transition-transform duration-500">
                                    <span className="text-[10px] font-black text-[var(--theme-text-muted)] uppercase tracking-[0.4em] italic opacity-0 group-hover:opacity-40 transition-all">JOIN_LINK</span>
                                    <FiArrowRight size={24} className="text-[var(--theme-primary)]" strokeWidth={4} />
                                </div>
                            </div>

                            <FiActivity size={300} className="absolute bottom-[-100px] right-[-100px] opacity-[0.01] text-[var(--theme-primary)] rotate-12 group-hover:rotate-45 transition-transform duration-[10s] pointer-events-none" />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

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
                                        <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">INITIATE_CLUSTER</h2>
                                        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic opacity-40">COMMUNITY_MODULE_INITIALIZER</p>
                                    </div>
                                    <button
                                        onClick={() => setIsCreateOpen(false)}
                                        className="w-16 h-16 flex items-center justify-center bg-[var(--theme-bg-alt)] hover:bg-[var(--theme-primary)] hover:text-white rounded-[1.8rem] transition-all border-2 border-[var(--theme-border)] text-[var(--theme-text-muted)] group shadow-2xl"
                                    >
                                        <FiX size={32} strokeWidth={3} className="group-hover:rotate-90 transition-transform" />
                                    </button>
                                </div>

                                <form className="space-y-8" onSubmit={e => { e.preventDefault(); setIsCreateOpen(false); }}>
                                    <div className="space-y-4">
                                        <label className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic block ml-6">CLUSTER_LABEL</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="ENTER_CLUSTER_NAME..."
                                            className="w-full px-12 py-8 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-[2.5rem] text-[15px] font-black uppercase tracking-[0.1em] outline-none focus:border-[var(--theme-primary)]/60 transition-all italic text-[var(--theme-text)] placeholder:opacity-20"
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic block ml-6">OPERATIONAL_MANIFESTO</label>
                                        <textarea
                                            rows={4}
                                            placeholder="DEFINE_CLUSTER_OBJECTIVES..."
                                            className="w-full px-12 py-8 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-[2.5rem] text-[15px] font-black uppercase tracking-[0.1em] outline-none focus:border-[var(--theme-primary)]/60 transition-all italic text-[var(--theme-text)] placeholder:opacity-20 resize-none"
                                        />
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-8">
                                        <button
                                            type="button"
                                            onClick={() => setVisibility('public')}
                                            className={`p-10 rounded-[2.5rem] text-left border-4 transition-all relative overflow-hidden group/opt ${visibility === 'public' ? 'border-[var(--theme-primary)] bg-[var(--theme-primary)]/5 shadow-inner' : 'border-[var(--theme-border)] bg-[var(--theme-bg-alt)] opacity-40'}`}
                                        >
                                            <FiGlobe className={`absolute -top-4 -right-4 size-24 opacity-[0.05] group-hover/opt:scale-125 transition-transform ${visibility === 'public' ? 'text-[var(--theme-primary)]' : ''}`} />
                                            <div className={`text-[12px] font-black uppercase tracking-[0.4em] mb-3 italic ${visibility === 'public' ? 'text-[var(--theme-primary)]' : 'text-[var(--theme-text-muted)]'}`}>OPEN_SHARD</div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] italic leading-relaxed">VISIBLE_TO_ALL_OPERATORS</div>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setVisibility('private')}
                                            className={`p-10 rounded-[2.5rem] text-left border-4 transition-all relative overflow-hidden group/opt ${visibility === 'private' ? 'border-[var(--theme-primary)] bg-[var(--theme-primary)]/5 shadow-inner' : 'border-[var(--theme-border)] bg-[var(--theme-bg-alt)] opacity-40'}`}
                                        >
                                            <FiLock className={`absolute -top-4 -right-4 size-24 opacity-[0.05] group-hover/opt:scale-125 transition-transform ${visibility === 'private' ? 'text-[var(--theme-primary)]' : ''}`} />
                                            <div className={`text-[12px] font-black uppercase tracking-[0.4em] mb-3 italic ${visibility === 'private' ? 'text-[var(--theme-primary)]' : 'text-[var(--theme-text-muted)]'}`}>LOCKED_SHARD</div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] italic leading-relaxed">ENCRYPTED_ACCESS_ONLY</div>
                                        </button>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full py-10 bg-[var(--theme-text)] text-[var(--theme-bg)] hover:bg-[var(--theme-primary)] hover:text-white rounded-[3rem] text-[14px] font-black uppercase tracking-[0.8em] transition-all italic shadow-6xl active:scale-95 group mt-8 font-black"
                                    >
                                        DEPLOY_CLUSTER_NODE_V1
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

