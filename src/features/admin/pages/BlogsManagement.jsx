import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    FiPlus, FiEdit2, FiTrash2, FiFileText, FiSearch, FiFilter, 
    FiTerminal, FiActivity, FiGlobe, FiLayers, FiHash, FiZap, FiCpu, FiExternalLink, FiBarChart2
} from 'react-icons/fi';
import { MOCK_BLOGS } from '@/shared/data/blogData';
import { motion, AnimatePresence } from 'framer-motion';

const STATUS_CONFIG = {
    published: { label: 'PROTOCOL_LIVE', classes: 'bg-[var(--status-success-soft)] text-[var(--status-success)] border-[var(--status-success)]/10 shadow-4xl' },
    draft: { label: 'ARCHIVE_DRAFT', classes: 'bg-[var(--status-warning-soft)] text-[var(--status-warning)] border-[var(--status-warning)]/10 shadow-inner' },
    archived: { label: 'OFFLINE_SHARD', classes: 'bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] border-[var(--theme-border)] opacity-40 italic' },
};

const CATEGORIES = ['all', 'games', 'esports', 'news', 'articles', 'healthcare', 'products', 'trending', 'featured'];

export default function BlogsManagement() {
    const navigate = useNavigate();
    const [blogs, setBlogs] = useState(MOCK_BLOGS);
    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');

    const filtered = blogs.filter(b => {
        const matchesSearch = !search || b.title.toLowerCase().includes(search.toLowerCase()) || b.slug.includes(search.toLowerCase());
        const matchesCategory = categoryFilter === 'all' || b.category === categoryFilter;
        const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
        return matchesSearch && matchesCategory && matchesStatus;
    });

    const deleteBlog = (id) => {
        if (window.confirm('Delete this blog post? This cannot be undone.')) {
            setBlogs(prev => prev.filter(b => b.id !== id));
        }
    };

    const toggleStatus = (id) => {
        setBlogs(prev => prev.map(b =>
            b.id === id
                ? { ...b, status: b.status === 'published' ? 'draft' : 'published' }
                : b
        ));
    };

    return (
        <div className="space-y-16 pb-32 relative min-h-screen">
            {/* Cinematic Background Artifacts */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[15%] left-[-10%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[180px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[var(--theme-secondary)]/5 blur-[150px] rounded-full" />
            </div>

            <header className="flex flex-col md:flex-row md:items-end justify-between gap-12 relative z-10 px-2">
                <div className="space-y-8">
                    <div className="flex items-center gap-6 group">
                        <div className="w-16 h-1 bg-[var(--theme-primary)] rounded-full animate-pulse-slow shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.5)]" />
                        <span className="text-[12px] font-black uppercase tracking-[0.8em] text-[var(--theme-primary)] italic leading-none opacity-80">v4.08_BROADCAST_NODE</span>
                    </div>
                    <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter italic leading-[0.8] text-[var(--theme-text)]">Pulse <br/><span className="text-transparent text-stroke-thin opacity-20">BROADCASTS</span></h1>
                </div>

                <div className="flex flex-col items-end gap-6 relative z-10">
                    <div className="bg-[var(--theme-card)]/80 backdrop-blur-3xl px-8 py-4 rounded-[2rem] border-2 border-[var(--theme-border)] shadow-4xl flex items-center gap-10">
                         <div className="flex flex-col">
                             <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-primary)] italic opacity-60">TOTAL_RECORDS</span>
                             <span className="text-3xl font-black text-[var(--theme-text)] italic tracking-tighter leading-none">{blogs.length}</span>
                         </div>
                         <div className="w-[2px] h-10 bg-[var(--theme-border)] opacity-30" />
                         <div className="flex flex-col">
                             <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--status-success)] italic opacity-60">LIVE_SHARDS</span>
                             <span className="text-3xl font-black text-[var(--theme-text)] italic tracking-tighter leading-none">{blogs.filter(b => b.status === 'published').length}</span>
                         </div>
                    </div>
                    <button
                        onClick={() => navigate('/admin/blogs/create')}
                        className="bg-[var(--theme-text)] text-[var(--theme-bg)] px-12 py-6 rounded-full text-[12px] font-black uppercase tracking-[0.5em] italic hover:bg-[var(--theme-primary)] hover:text-white hover:scale-105 active:scale-95 transition-all flex items-center gap-6 shadow-4xl border-4 border-white/5 font-black group"
                    >
                        <FiPlus size={20} strokeWidth={3} className="group-hover:rotate-90 transition-transform" /> INITIATE_NEW_BROADCAST
                    </button>
                </div>
            </header>

            {/* Tactical Navigation Sub-Bridge */}
            <div className="flex flex-wrap gap-6 bg-[var(--theme-bg-alt)]/50 backdrop-blur-xl rounded-[3rem] p-4 border-2 border-[var(--theme-border)] shadow-inner relative z-10 mx-2">
                <div className="flex items-center gap-6 bg-[var(--theme-card)]/80 border-2 border-[var(--theme-border)] rounded-[2rem] px-8 py-3 flex-1 min-w-[300px] shadow-4xl group/search">
                    <FiSearch size={22} strokeWidth={3} className="text-[var(--theme-primary)] opacity-40 group-focus-within/search:opacity-100 group-focus-within/search:scale-110 transition-all duration-500" />
                    <input
                        type="text"
                        placeholder="TRACE_BROADCAST_SIGNATURE (TITLE, SLUG, ID)..."
                        className="py-4 bg-transparent text-[13px] font-black italic text-[var(--theme-text)] outline-none flex-1 placeholder:text-[var(--theme-text-muted)] placeholder:opacity-20 uppercase tracking-widest"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
                
                <div className="flex items-center gap-4 bg-[var(--theme-card)]/80 border-2 border-[var(--theme-border)] rounded-[2rem] px-6 py-2 shadow-4xl">
                     <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] opacity-30 ml-4 italic px-4 border-r-2 border-dashed border-[var(--theme-border)]">TRANSMISSION_DOMAIN</span>
                    <select
                        className="bg-transparent text-[11px] font-black uppercase tracking-widest px-6 py-3 text-[var(--theme-text)] outline-none cursor-pointer italic"
                        value={categoryFilter}
                        onChange={e => setCategoryFilter(e.target.value)}
                    >
                        {CATEGORIES.map(c => <option key={c} value={c} className="bg-[var(--theme-card)]">{c === 'all' ? 'ALL_DOMAINS' : c.toUpperCase() + '_SHARD'}</option>)}
                    </select>
                </div>

                <div className="flex items-center gap-4 bg-[var(--theme-card)]/80 border-2 border-[var(--theme-border)] rounded-[2rem] px-6 py-2 shadow-4xl">
                     <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] opacity-30 ml-4 italic px-4 border-r-2 border-dashed border-[var(--theme-border)]">SYNC_STATE</span>
                    <select
                        className="bg-transparent text-[11px] font-black uppercase tracking-widest px-6 py-3 text-[var(--theme-text)] outline-none cursor-pointer italic"
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                    >
                        <option value="all" className="bg-[var(--theme-card)]">ALL_STATES</option>
                        <option value="published" className="bg-[var(--theme-card)]">PROTOCOL_LIVE</option>
                        <option value="draft" className="bg-[var(--theme-card)]">ARCHIVE_DRAFT</option>
                        <option value="archived" className="bg-[var(--theme-card)]">OFFLINE_SHARD</option>
                    </select>
                </div>
            </div>

            {/* Broadcast Manifest */}
            <div className="bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[4rem] border-2 border-[var(--theme-border)] overflow-hidden shadow-4xl relative z-10 mx-2 group/manifest">
                <div className="p-12 border-b-2 border-dashed border-[var(--theme-border)] flex items-center justify-between">
                     <div className="flex items-center gap-6">
                        <div className="w-14 h-14 rounded-2xl bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-primary)] shadow-inner"><FiLayers size={24} strokeWidth={3} /></div>
                        <h3 className="text-[14px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic leading-none opacity-40">BROADCAST_METADATA_LEDGER_v4</h3>
                     </div>
                     <span className="text-[10px] font-black text-[var(--theme-text-muted)] opacity-20 uppercase tracking-[0.4em] italic tabular-nums">SHARD_RECORDS: {filtered.length}</span>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b-2 border-dashed border-[var(--theme-border)]/50">
                                <th className="pl-16 py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">TRANSMISSION_ENTITY</th>
                                <th className="py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">DOMAIN</th>
                                <th className="py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic text-center">SYNC_STATE</th>
                                <th className="py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">BROADCAST_STAMP</th>
                                <th className="py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic text-center">PULSE_INTENSITY</th>
                                <th className="pr-16 py-10 text-right text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">OPERATIONS</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y-2 divide-dashed divide-[var(--theme-border)]/30">
                            <AnimatePresence mode="popLayout">
                                {filtered.length === 0 ? (
                                    <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                        <td colSpan="6" className="text-center py-32 space-y-8">
                                            <FiZap size={60} className="mx-auto text-[var(--theme-primary)] opacity-20 animate-pulse" />
                                            <p className="text-[14px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] opacity-30 italic leading-none">NO_BROADCAST_NODES_DETECTED</p>
                                        </td>
                                    </motion.tr>
                                ) : filtered.map((blog, idx) => {
                                    const cfg = STATUS_CONFIG[blog.status] || STATUS_CONFIG.draft;
                                    return (
                                        <motion.tr 
                                            key={blog.id}
                                            initial={{ opacity: 0, scale: 0.98 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ delay: idx * 0.03 }}
                                            className="group hover:bg-[var(--theme-bg-alt)]/50 transition-all cursor-crosshair relative"
                                        >
                                            <td className="pl-16 py-10">
                                                <div className="space-y-3">
                                                    <div className="text-2xl font-black text-[var(--theme-text)] italic tracking-tighter uppercase leading-none group-hover:text-[var(--theme-primary)] transition-colors max-w-xs truncate">{blog.title}</div>
                                                    <div className="flex items-center gap-4">
                                                        <span className="text-[10px] font-black text-[var(--theme-text-muted)] font-mono opacity-20 group-hover:opacity-60 transition-opacity">NODE_0X_{blog.id?.toString().slice(0, 8).toUpperCase()}</span>
                                                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-border)]" />
                                                        <span className="text-[9px] font-black text-[var(--theme-text-muted)] uppercase tracking-widest italic opacity-40">/{blog.slug}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-10">
                                                <span className="px-6 py-2 text-[9px] font-black uppercase tracking-[0.3em] bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-full border-2 border-[var(--theme-primary)]/20 italic shadow-inner">
                                                    {blog.category}_DOMAIN
                                                </span>
                                            </td>
                                            <td className="py-10 text-center">
                                                <button
                                                    onClick={() => toggleStatus(blog.id)}
                                                    className={`px-8 py-3 text-[9px] font-black uppercase tracking-[0.4em] rounded-[1.5rem] border-2 transition-all italic shadow-inner ${cfg.classes} hover:scale-105 active:scale-95 group/status`}
                                                    title="TOGGLE_TRANSMISSION_STATE"
                                                >
                                                    {cfg.label}
                                                </button>
                                            </td>
                                            <td className="py-10 text-[12px] font-black text-[var(--theme-text-muted)] font-mono opacity-40 italic tabular-nums leading-none tracking-widest group-hover:text-[var(--theme-primary)] group-hover:opacity-100 transition-all">
                                                {blog.published_at ? new Date(blog.published_at).toLocaleDateString().replace(/\//g, '.') : 'NO_TRANSMISSION'}
                                            </td>
                                            <td className="py-10 text-center">
                                                <div className="flex flex-col items-center gap-2">
                                                    <span className="text-2xl font-black text-[var(--theme-text)] italic tracking-tighter leading-none tabular-nums group-hover:text-[var(--theme-primary)] transition-colors">{blog.view_count.toLocaleString()}</span>
                                                    <div className="w-16 h-1 bg-[var(--theme-bg-alt)] rounded-full overflow-hidden border border-[var(--theme-border)]">
                                                        <motion.div 
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${Math.min((blog.view_count / 1000) * 100, 100)}%` }}
                                                            className="h-full bg-[var(--theme-primary)]"
                                                        />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="pr-16 py-10">
                                                <div className="flex items-center justify-end gap-3">
                                                    <OperationButton 
                                                        onClick={() => navigate(`/admin/blogs/${blog.id}/edit`)}
                                                        icon={<FiEdit2 />}
                                                        label="MOD_BROADCAST"
                                                        color="var(--theme-primary)"
                                                    />
                                                    <OperationButton 
                                                        onClick={() => deleteBlog(blog.id)}
                                                        icon={<FiTrash2 />}
                                                        label="PURGE_SHARD"
                                                        color="var(--status-error)"
                                                        danger
                                                    />
                                                </div>
                                            </td>
                                        </motion.tr>
                                    );
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>
                    <FiTerminal size={500} className="absolute bottom-[-150px] left-[-150px] text-[var(--theme-text)] opacity-[0.015] -rotate-12 pointer-events-none group-hover/manifest:rotate-0 transition-transform duration-[20s]" />
                </div>
            </div>

            {/* Global Telemetry Artifacts */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mx-2 relative z-10">
                 <TelemetryCard label="BROADCAST_HEALTH" value="OPTIMAL" icon={<FiActivity />} color="var(--status-success)" />
                 <TelemetryCard label="TRANS_THROUGHPUT" value="4.8 GB/S" icon={<FiGlobe />} color="var(--theme-primary)" />
                 <TelemetryCard label="SHARD_RELIABILITY" value="100%" icon={<FiCpu />} color="var(--status-warning)" />
                 <TelemetryCard label="STAMP_0X_PULSE" value="v4.0_MOD" icon={<FiHash />} color="var(--theme-secondary)" />
            </div>
        </div>
    );
}

function OperationButton({ onClick, icon, label, color, danger }) {
    return (
        <button
            onClick={onClick}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all border-2 shadow-inner group/btn relative overflow-hidden`}
            style={{ 
                borderColor: `${color}20`, 
                backgroundColor: `${color}05`,
                color: color 
            }}
            title={label}
        >
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity" />
            {React.cloneElement(icon, { size: 18, strokeWidth: 3, className: 'group-hover/btn:scale-110 group-hover/btn:rotate-6 transition-transform relative z-10' })}
            
            <div className="absolute bottom-full mb-3 right-0 px-4 py-2 bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-xl text-[8px] font-black uppercase tracking-widest text-[var(--theme-text)] opacity-0 group-hover/btn:opacity-100 transition-all pointer-events-none translate-y-2 group-hover/btn:translate-y-0 shadow-3xl whitespace-nowrap z-[100] italic">
                 {label}
            </div>
        </button>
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
