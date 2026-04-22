import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    FiPlus, FiEdit2, FiTrash2, FiSearch, FiLayers, FiStar,
    FiTerminal, FiActivity, FiGlobe, FiHash, FiZap, FiCpu, FiGrid, FiMonitor, FiSmartphone
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_GAMES_LIST = [
    { id: 'game-valorant', slug: 'valorant', title: 'Valorant', platforms: ['PC'], genres: ['FPS', 'Tactical Shooter'], status: 'published', is_featured: true, view_count: 45200, published_at: '2024-01-25T00:00:00Z' },
    { id: 'game-cs2', slug: 'cs2', title: 'Counter-Strike 2', platforms: ['PC'], genres: ['FPS'], status: 'published', is_featured: false, view_count: 38900, published_at: '2024-02-10T00:00:00Z' },
    { id: 'game-bgmi', slug: 'bgmi', title: 'Battlegrounds Mobile India', platforms: ['Mobile'], genres: ['Battle Royale'], status: 'published', is_featured: true, view_count: 52000, published_at: '2024-01-15T00:00:00Z' },
    { id: 'game-genshin', slug: 'genshin-impact', title: 'Genshin Impact', platforms: ['PC', 'Mobile', 'PS5'], genres: ['RPG', 'Open World'], status: 'published', is_featured: false, view_count: 29400, published_at: '2024-03-01T00:00:00Z' },
    { id: 'game-dota2', slug: 'dota-2', title: 'Dota 2', platforms: ['PC'], genres: ['MOBA', 'Strategy'], status: 'published', is_featured: false, view_count: 18600, published_at: '2024-02-20T00:00:00Z' },
    { id: 'game-lol', slug: 'league-of-legends', title: 'League of Legends', platforms: ['PC'], genres: ['MOBA'], status: 'draft', is_featured: false, view_count: 0, published_at: null },
];

const STATUS_CONFIG = {
    published: { label: 'PROTOCOL_LIVE', classes: 'bg-[var(--status-success-soft)] text-[var(--status-success)] border-[var(--status-success)]/10 shadow-4xl' },
    draft: { label: 'CORE_DRAFT', classes: 'bg-[var(--status-warning-soft)] text-[var(--status-warning)] border-[var(--status-warning)]/10 shadow-inner' },
    archived: { label: 'NULL_SHARD', classes: 'bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] border-[var(--theme-border)]' },
};

export default function GamesManagement() {
    const navigate = useNavigate();
    const [games, setGames] = useState(MOCK_GAMES_LIST);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [platformFilter, setPlatformFilter] = useState('all');

    const filtered = games.filter(g => {
        const matchesSearch = !search || g.title.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = statusFilter === 'all' || g.status === statusFilter;
        const matchesPlatform = platformFilter === 'all' || g.platforms.includes(platformFilter);
        return matchesSearch && matchesStatus && matchesPlatform;
    });

    const deleteGame = (id) => {
        if (window.confirm('Delete this game post? This cannot be undone.')) {
            setGames(prev => prev.filter(g => g.id !== id));
        }
    };

    const toggleFeatured = (id) => {
        setGames(prev => prev.map(g => g.id === id ? { ...g, is_featured: !g.is_featured } : g));
    };

    const toggleStatus = (id) => {
        setGames(prev => prev.map(g =>
            g.id === id ? { ...g, status: g.status === 'published' ? 'draft' : 'published' } : g
        ));
    };

    return (
        <div className="space-y-16 pb-32 relative min-h-screen">
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[10%] right-[-5%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[180px] rounded-full" />
                <div className="absolute bottom-[5%] left-[-10%] w-[50%] h-[50%] bg-[var(--theme-secondary)]/5 blur-[150px] rounded-full" />
            </div>

            <header className="flex flex-col md:flex-row md:items-end justify-between gap-12 relative z-10 px-2">
                <div className="space-y-8">
                    <div className="flex items-center gap-6 group">
                        <div className="w-16 h-1 bg-[var(--theme-primary)] rounded-full animate-pulse-slow shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.5)]" />
                        <span className="text-[12px] font-black uppercase tracking-[0.8em] text-[var(--theme-primary)] italic leading-none opacity-80">v4.08_GZONESPHERE_INDEX</span>
                    </div>
                    <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter italic leading-[0.8] text-[var(--theme-text)]">World <br /><span className="text-transparent text-stroke-thin opacity-20">REGISTRY</span></h1>
                </div>

                <div className="flex flex-col items-end gap-6 relative z-10">
                    <div className="bg-[var(--theme-card)]/80 backdrop-blur-3xl px-8 py-4 rounded-[2rem] border-2 border-[var(--theme-border)] shadow-4xl flex items-center gap-10">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-primary)] italic opacity-60">REGISTERED_ARENAS</span>
                            <span className="text-3xl font-black text-[var(--theme-text)] italic tracking-tighter leading-none">{games.length}</span>
                        </div>
                    </div>
                    <button
                        onClick={() => navigate('/admin/games/create')}
                        className="bg-[var(--theme-text)] text-[var(--theme-bg)] px-12 py-6 rounded-full text-[12px] font-black uppercase tracking-[0.5em] italic hover:bg-[var(--theme-primary)] hover:text-white hover:scale-105 active:scale-95 transition-all flex items-center gap-6 shadow-4xl border-4 border-white/5 group"
                    >
                        <FiPlus size={20} strokeWidth={3} className="group-hover:rotate-90 transition-transform" /> REGISTER_NEW_ARENA
                    </button>
                </div>
            </header>

            <div className="flex flex-wrap gap-6 bg-[var(--theme-bg-alt)]/50 backdrop-blur-xl rounded-[3rem] p-4 border-2 border-[var(--theme-border)] shadow-inner relative z-10 mx-2">
                <div className="flex items-center gap-6 bg-[var(--theme-card)]/80 border-2 border-[var(--theme-border)] rounded-[2rem] px-8 py-3 flex-1 min-w-[300px] shadow-4xl group/search">
                    <FiSearch size={22} strokeWidth={3} className="text-[var(--theme-primary)] opacity-40 group-focus-within/search:opacity-100 transition-all" />
                    <input
                        type="text"
                        placeholder="TRACE_GZONESPHERE_SIGNATURE..."
                        className="py-4 bg-transparent text-[13px] font-black italic text-[var(--theme-text)] outline-none flex-1 placeholder:text-[var(--theme-text-muted)] placeholder:opacity-20 uppercase tracking-widest"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>

                <div className="flex items-center gap-4 bg-[var(--theme-card)]/80 border-2 border-[var(--theme-border)] rounded-[2rem] px-6 py-2 shadow-4xl">
                    <select
                        className="bg-transparent text-[11px] font-black uppercase tracking-widest px-6 py-3 text-[var(--theme-text)] outline-none cursor-pointer italic"
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                    >
                        <option value="all">ALL_STATES</option>
                        <option value="published">PROTOCOL_LIVE</option>
                        <option value="draft">CORE_DRAFT</option>
                        <option value="archived">NULL_SHARD</option>
                    </select>
                </div>

                <div className="flex items-center gap-4 bg-[var(--theme-card)]/80 border-2 border-[var(--theme-border)] rounded-[2rem] px-6 py-2 shadow-4xl">
                    <select
                        className="bg-transparent text-[11px] font-black uppercase tracking-widest px-6 py-3 text-[var(--theme-text)] outline-none cursor-pointer italic"
                        value={platformFilter}
                        onChange={e => setPlatformFilter(e.target.value)}
                    >
                        <option value="all">ALL_PLATFORMS</option>
                        <option value="PC">PC_NODE</option>
                        <option value="PS5">SONY_PS5</option>
                        <option value="Xbox">MICRO_XBX</option>
                        <option value="Mobile">MOBILE_OS</option>
                    </select>
                </div>
            </div>

            <div className="bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[4rem] border-2 border-[var(--theme-border)] overflow-hidden shadow-4xl relative z-10 mx-2 group/manifest">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b-2 border-dashed border-[var(--theme-border)]/50">
                                <th className="pl-16 py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">GZONESPHERE_ENTITY</th>
                                <th className="py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic text-center">CORE_NODES</th>
                                <th className="py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic text-center">FEATURED</th>
                                <th className="py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic text-center">SYNC_STATE</th>
                                <th className="py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic text-center">INTENSITY</th>
                                <th className="pr-16 py-10 text-right text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">OPERATIONS</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y-2 divide-dashed divide-[var(--theme-border)]/30">
                            <AnimatePresence mode="popLayout">
                                {filtered.length === 0 ? (
                                    <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                        <td colSpan="6" className="text-center py-32">
                                            <p className="text-[14px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] opacity-30 italic">NO_GZONESPHERE_PROTOCOLS_DETECTED</p>
                                        </td>
                                    </motion.tr>
                                ) : filtered.map((game, idx) => {
                                    const cfg = STATUS_CONFIG[game.status] || STATUS_CONFIG.draft;
                                    return (
                                        <motion.tr
                                            key={game.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                            className="group hover:bg-[var(--theme-bg-alt)]/50 transition-all relative"
                                        >
                                            <td className="pl-16 py-10">
                                                <div className="space-y-3">
                                                    <div className="text-2xl font-black text-[var(--theme-text)] italic tracking-tighter uppercase leading-none group-hover:text-[var(--theme-primary)] transition-colors">{game.title}</div>
                                                    <div className="flex items-center gap-4">
                                                        <span className="text-[9px] font-black text-[var(--theme-text-muted)] uppercase tracking-widest italic opacity-40">/{game.slug}</span>
                                                        <div className="flex gap-2">
                                                            {game.platforms.map(p => (
                                                                <span key={p} className="px-3 py-1 bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] text-[8px] font-black uppercase rounded-lg border border-[var(--theme-border)] group-hover:border-[var(--theme-primary)]/20 transition-colors">
                                                                    {p === 'PC' ? <FiMonitor className="inline mr-1" /> : (p === 'Mobile' ? <FiSmartphone className="inline mr-1" /> : <FiLayers className="inline mr-1" />)} {p}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <div className="flex flex-wrap gap-2 justify-center">
                                                    {game.genres.slice(0, 2).map(g => (
                                                        <span key={g} className="px-4 py-1.5 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] text-[9px] font-black uppercase rounded-full border border-[var(--theme-primary)]/20 shadow-inner italic">
                                                            {g}
                                                        </span>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="text-center">
                                                <button
                                                    onClick={() => toggleFeatured(game.id)}
                                                    className={`w-12 h-12 rounded-[1.2rem] transition-all flex items-center justify-center mx-auto border-2 ${game.is_featured ? 'text-[var(--status-warning)] bg-[var(--status-warning-soft)] border-[var(--status-warning)]/20 shadow-4xl' : 'text-[var(--theme-border)] border-dashed border-[var(--theme-border)] hover:border-[var(--theme-primary)]/30'}`}
                                                >
                                                    <FiStar size={18} fill={game.is_featured ? 'currentColor' : 'none'} strokeWidth={3} className={game.is_featured ? 'animate-pulse' : ''} />
                                                </button>
                                            </td>
                                            <td className="text-center">
                                                <button
                                                    onClick={() => toggleStatus(game.id)}
                                                    className={`px-8 py-3 text-[9px] font-black uppercase tracking-[0.4em] rounded-[1.5rem] border-2 transition-all italic shadow-inner ${cfg.classes} hover:scale-105 active:scale-95 group/status`}
                                                >
                                                    {cfg.label}
                                                </button>
                                            </td>
                                            <td className="text-center">
                                                <div className="flex flex-col items-center gap-2">
                                                    <span className="text-2xl font-black text-[var(--theme-text)] italic tracking-tighter leading-none tabular-nums group-hover:text-[var(--theme-primary)] transition-colors">{game.view_count.toLocaleString()}</span>
                                                </div>
                                            </td>
                                            <td className="pr-16 py-10">
                                                <div className="flex items-center justify-end gap-3">
                                                    <div onClick={() => navigate(`/admin/games/${game.id}/edit`)} className="w-14 h-14 bg-[var(--theme-bg-alt)] rounded-2xl flex items-center justify-center border-2 border-[var(--theme-border)] text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)] transition-all cursor-pointer shadow-inner">
                                                        <FiEdit2 size={18} strokeWidth={3} />
                                                    </div>
                                                    <div onClick={() => deleteGame(game.id)} className="w-14 h-14 bg-[var(--status-error-soft)] rounded-2xl flex items-center justify-center border-2 border-[var(--status-error)]/10 text-[var(--status-error)] hover:bg-[var(--status-error)] hover:text-white transition-all cursor-pointer shadow-4xl">
                                                        <FiTrash2 size={18} strokeWidth={3} />
                                                    </div>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    );
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mx-2 relative z-10">
                <TelemetryCard label="GZONESPHERE_SYST_HEALTH" value="OPTIMAL" icon={<FiActivity />} color="var(--status-success)" />
                <TelemetryCard label="TRANS_THROUGHPUT" value="1.2 TB/S" icon={<FiGlobe />} color="var(--theme-primary)" />
                <TelemetryCard label="CORE_RELIABILITY" value="100%" icon={<FiCpu />} color="var(--status-warning)" />
                <TelemetryCard label="REGISTRY_STAMP" value="v4.0_MOD" icon={<FiHash />} color="var(--theme-secondary)" />
            </div>
        </div>
    );
}

function TelemetryCard({ label, value, icon, color }) {
    return (
        <div className="bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[3rem] border-2 border-[var(--theme-border)] p-10 shadow-4xl space-y-4 hover:border-[var(--theme-primary)]/40 hover:-translate-y-2 transition-all group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--theme-primary)] opacity-5 rounded-full blur-[40px] -mr-16 -mt-16" />
            <div className="flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic opacity-30 leading-none group-hover:text-[var(--theme-primary)] transition-colors group-hover:opacity-60">
                {React.cloneElement(icon, { size: 16, strokeWidth: 3, className: 'animate-pulse' })} {label}
            </div>
            <p className="text-3xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] leading-none relative z-10" style={{ color: color }}>{value}</p>
        </div>
    );
}
