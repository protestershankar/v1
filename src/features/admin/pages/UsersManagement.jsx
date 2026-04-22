import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { FiUsers, FiSearch, FiX, FiShield, FiAlertTriangle, FiSlash, FiRefreshCw, FiFilter, FiExternalLink, FiCpu, FiActivity, FiGlobe, FiTerminal } from 'react-icons/fi';
import { mockApiService } from '@services/mockApiService';
import { useToast } from '@/shared/components/Toast';
import { motion, AnimatePresence } from 'framer-motion';

const ACCOUNT_TYPES = ['ALL_TYPES', 'INDIVIDUAL', 'COMPANY'];
const STATUS_FILTERS = ['ALL_STATIONS', 'ACTIVE', 'SUSPENDED', 'BANNED'];

const FULL_USERS = [
    { id: 'U1', username: 'viper_strike', email: 'viper@gzone.com', account_type: 'Individual', status: 'Active', joined: '2024-01-15', avatar_url: null, sub_profiles: ['dev', 'esports'], recent_activity: ['Updated skills', 'Joined tournament', 'Posted to community', 'Verified profile', 'Followed artisan_flux'] },
    { id: 'U2', username: 'artisan_flux', email: 'artisan@gzone.com', account_type: 'Individual', status: 'Active', joined: '2024-02-20', avatar_url: null, sub_profiles: ['art'], recent_activity: ['Uploaded portfolio', 'Liked 5 posts', 'Joined art branch'] },
    { id: 'U3', username: 'sync_master', email: 'sync@gzone.com', account_type: 'Individual', status: 'Active', joined: '2024-03-01', avatar_url: null, sub_profiles: ['dev', 'writing'], recent_activity: ['Created LFG post', 'Joined dev branch'] },
    { id: 'U4', username: 'rapid_fire', email: 'rapid@gzone.com', account_type: 'Individual', status: 'Active', joined: '2024-03-10', avatar_url: null, sub_profiles: ['esports'], recent_activity: ['Registered for tournament', 'Updated bio'] },
    { id: 'U5', username: 'sonic_wave', email: 'sonic@gzone.com', account_type: 'Individual', status: 'Suspended', joined: '2024-03-15', avatar_url: null, sub_profiles: ['audio'], recent_activity: ['Account suspended for spam'] },
    { id: 'U6', username: 'strategy_mind', email: 'strategy@gzone.com', account_type: 'Individual', status: 'Active', joined: '2024-03-20', avatar_url: null, sub_profiles: ['business'], recent_activity: ['Created group', 'Posted 3 times'] },
    { id: 'U7', username: 'gzone_studios', email: 'studio@gzone.com', account_type: 'Company', status: 'Active', joined: '2024-04-01', avatar_url: null, sub_profiles: ['dev', 'art', 'content'], recent_activity: ['Created company profile', 'Verified as organization'] },
    { id: 'U8', username: 'story_scribe', email: 'scribe@gzone.com', account_type: 'Individual', status: 'Active', joined: '2024-04-10', avatar_url: null, sub_profiles: ['writing'], recent_activity: ['Published 2 posts'] },
];

const STATUS_CLASSES = {
    Active: 'bg-[var(--status-success-soft)] text-[var(--status-success)] border-[var(--status-success)]/20',
    Suspended: 'bg-[var(--status-warning-soft)] text-[var(--status-warning)] border-[var(--status-warning)]/20',
    Banned: 'bg-[var(--status-error-soft)] text-[var(--status-error)] border-[var(--status-error)]/20',
};

export default function UsersManagement() {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [query, setQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState('ALL_TYPES');
    const [statusFilter, setStatusFilter] = useState('ALL_STATIONS');
    const [selectedUser, setSelectedUser] = useState(null);
    const [users, setUsers] = useState(FULL_USERS);

    const filtered = users.filter(u => {
        const matchesQuery = u.username.toLowerCase().includes(query.toLowerCase()) || u.email.toLowerCase().includes(query.toLowerCase());
        const matchesType = typeFilter === 'ALL_TYPES' || u.account_type.toUpperCase() === typeFilter;
        const matchesStatus = statusFilter === 'ALL_STATIONS' || u.status.toUpperCase() === statusFilter;
        return matchesQuery && matchesType && matchesStatus;
    });

    const handleAction = (userId, action) => {
        const actionMap = { Suspend: 'Suspended', Ban: 'Banned', Restore: 'Active' };
        const newStatus = actionMap[action];
        if (newStatus) {
            setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: newStatus } : u));
            if (selectedUser?.id === userId) setSelectedUser(prev => ({ ...prev, status: newStatus }));
        }
        showToast(`User ${action}ed`, action === 'Restore' ? 'success' : 'info');
    };

    return (
        <div className="space-y-12 pb-24 theme-admin relative min-h-screen">
            <Helmet><title>Users Orchestration | Admin Nexus</title></Helmet>
            
            {/* Cinematic Background Artifacts */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--theme-primary)]/5 blur-[150px] rounded-full pointer-events-none opacity-40" />
            
            <div className="flex flex-col lg:flex-row gap-12 relative z-10">
                {/* Main Panel */}
                <div className={`flex-1 space-y-10 transition-all duration-700 ${selectedUser ? 'lg:max-w-[calc(100%-480px)]' : ''}`}>
                    {/* Master Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 px-2">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 bg-[var(--theme-text)] rounded-[2rem] flex items-center justify-center text-[var(--theme-primary)] shadow-4xl relative overflow-hidden group">
                                <FiUsers size={28} className="relative z-10 group-hover:scale-110 transition-transform" strokeWidth={2.5} />
                                <div className="absolute inset-0 bg-gradient-to-tr from-[var(--theme-primary)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div>
                                <h1 className="text-[10px] font-black uppercase tracking-[0.6em] text-[var(--theme-primary)] italic leading-none mb-3">GLOBAL_IDENTITY_LEDGER</h1>
                                <p className="text-5xl md:text-6xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] leading-none">Users <span className="text-transparent text-stroke-thin opacity-20">& SHARDS</span></p>
                            </div>
                        </div>
                        <div className="px-8 py-4 bg-[var(--theme-bg-alt)]/50 backdrop-blur-3xl rounded-2xl border-2 border-[var(--theme-border)] shadow-inner flex items-center gap-4 group">
                            <FiCpu className="text-[var(--theme-primary)] animate-spin-slow opacity-40 group-hover:opacity-100 transition-opacity" />
                            <span className="text-[11px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic leading-none">{filtered.length} NODES_ONLINE</span>
                        </div>
                    </div>

                    {/* Operational Filters */}
                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 p-2">
                        <div className="xl:col-span-5 bg-[var(--theme-card)] rounded-[2rem] border-2 border-[var(--theme-border)] p-3 flex items-center gap-6 shadow-xl focus-within:border-[var(--theme-primary)]/40 transition-all group backdrop-blur-md">
                            <div className="w-12 h-12 flex items-center justify-center text-[var(--theme-primary)] opacity-40 group-focus-within:opacity-100 transition-opacity">
                                <FiSearch size={22} strokeWidth={3} />
                            </div>
                            <input
                                placeholder="ACCESS_NODE_BY_SIGNATURE..."
                                className="bg-transparent text-base outline-none flex-1 font-black text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] placeholder:opacity-20 italic tracking-tighter"
                                value={query}
                                onChange={e => setQuery(e.target.value)}
                            />
                            {query && (
                                <button onClick={() => setQuery('')} className="w-10 h-10 flex items-center justify-center text-[var(--theme-text-muted)] hover:text-[var(--status-error)] transition-colors">
                                    <FiX size={20} strokeWidth={3} />
                                </button>
                            )}
                        </div>
                        
                        <div className="xl:col-span-7 flex flex-col sm:flex-row gap-4">
                            <div className="flex-1 flex gap-2 p-2 bg-[var(--theme-bg-alt)]/50 backdrop-blur-md rounded-[2rem] border-2 border-[var(--theme-border)] shadow-inner">
                                {ACCOUNT_TYPES.map(type => (
                                    <button key={type} onClick={() => setTypeFilter(type)}
                                        className={`flex-1 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all italic leading-none ${typeFilter === type ? 'bg-[var(--theme-card)] text-[var(--theme-primary)] shadow-2xl border-2 border-[var(--theme-border)]' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] opacity-40 hover:opacity-100'}`}>
                                        {type.split('_')[0]}
                                    </button>
                                ))}
                            </div>
                            <div className="flex-1 flex gap-2 p-2 bg-[var(--theme-bg-alt)]/50 backdrop-blur-md rounded-[2rem] border-2 border-[var(--theme-border)] shadow-inner">
                                {STATUS_FILTERS.map(s => (
                                    <button key={s} onClick={() => setStatusFilter(s)}
                                        className={`flex-1 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all italic leading-none ${statusFilter === s ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] shadow-4xl' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] opacity-40 hover:opacity-100'}`}>
                                        {s.split('_')[0]}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Data Matrix */}
                    <div className="rounded-[3rem] overflow-hidden border-2 border-[var(--theme-border)] bg-[var(--theme-card)] shadow-4xl relative group">
                        <div className="absolute top-0 left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-[var(--theme-primary)]/20 to-transparent pointer-events-none" />
                        <div className="overflow-x-auto scrollbar-thin">
                            <table className="w-full text-left">
                                <thead className="bg-[var(--theme-bg-alt)]/50 border-b-2 border-dashed border-[var(--theme-border)]">
                                    <tr>
                                        {['DOMAIN_SIGNATURE', 'UPLINK_ENCRYPTED', 'CLASSIFICATION', 'SYNC_STATUS', 'JOIN_CYCLE', 'ACTIVE_SHARDS'].map(h => (
                                            <th key={h} className="px-10 py-8 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic leading-none">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y-2 divide-dashed divide-[var(--theme-border)]/50">
                                    {filtered.length === 0 ? (
                                        <tr>
                                            <td colSpan={6} className="text-center py-40">
                                                <div className="flex flex-col items-center gap-6 opacity-10 grayscale group-hover:grayscale-0 transition-all">
                                                    <FiActivity size={60} className="animate-pulse" />
                                                    <p className="text-2xl font-black uppercase italic tracking-tighter">NO_NODES_IDENTIFIED_IN_BUFFER</p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : filtered.map(u => (
                                        <tr 
                                            key={u.id} 
                                            onClick={() => setSelectedUser(u)} 
                                            className={`cursor-pointer hover:bg-[var(--theme-bg-alt)] transition-all group/row ${selectedUser?.id === u.id ? 'bg-[var(--theme-bg-alt)] border-l-8 border-l-[var(--theme-primary)]' : 'border-l-8 border-l-transparent'}`}
                                        >
                                            <td className="px-10 py-8">
                                                <div className="flex items-center gap-6">
                                                    <div className="w-12 h-12 rounded-2xl bg-[var(--theme-text)] text-[var(--theme-bg)] flex items-center justify-center text-lg font-black italic shadow-xl group-hover/row:scale-110 group-hover/row:rotate-6 transition-all border-2 border-white/5">
                                                        {u.username[0].toUpperCase()}
                                                    </div>
                                                    <div className="space-y-1">
                                                        <span className="font-black text-lg italic text-[var(--theme-text)] group-hover/row:text-[var(--theme-primary)] transition-colors tracking-tighter">@{u.username}</span>
                                                        <p className="text-[9px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] opacity-20 italic leading-none">NODE_V4_SECURED</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-10 py-8 text-[13px] font-black italic text-[var(--theme-text-muted)] opacity-40 group-hover/row:opacity-100 transition-opacity tracking-tight tabular-nums">{u.email}</td>
                                            <td className="px-10 py-8">
                                                <span className="text-[10px] font-black uppercase tracking-[0.3em] px-5 py-2 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-full border-2 border-[var(--theme-primary)]/10 italic shadow-inner">
                                                    {u.account_type}
                                                </span>
                                            </td>
                                            <td className="px-10 py-8">
                                                <span className={`text-[10px] font-black uppercase tracking-[0.3em] px-5 py-2 rounded-full border-2 italic shadow-inner ${STATUS_CLASSES[u.status]}`}>
                                                    {u.status}
                                                </span>
                                            </td>
                                            <td className="px-10 py-8 tabular-nums text-[12px] font-black text-[var(--theme-text-muted)] opacity-20 italic">{u.joined}</td>
                                            <td className="px-10 py-8">
                                                <div className="flex gap-2 flex-wrap max-w-[200px]">
                                                    {u.sub_profiles.map(sp => (
                                                        <span key={sp} className="text-[8px] px-3 py-1 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] text-[var(--theme-text-muted)] rounded-lg font-black uppercase italic tracking-[0.2em] group-hover/row:border-[var(--theme-primary)]/20 transition-all">{sp}</span>
                                                    ))}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <FiTerminal size={400} className="absolute bottom-[-100px] left-[-100px] opacity-[0.01] text-[var(--theme-text)] pointer-events-none group-hover:rotate-12 transition-transform duration-[20s]" />
                    </div>
                </div>

                {/* Side Inspector Panel (High-Contrast Forensic Design) */}
                <AnimatePresence>
                    {selectedUser && (
                        <motion.aside
                            initial={{ opacity: 0, x: 100, scale: 0.95 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 100, scale: 0.95 }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="w-full lg:w-[450px] flex-shrink-0 bg-[var(--theme-card)] rounded-[4rem] border-2 border-[var(--theme-border)] shadow-4xl overflow-hidden flex flex-col sticky top-24 h-[calc(100vh-140px)] z-20 backdrop-blur-3xl"
                        >
                            <div className="p-10 border-b-2 border-dashed border-[var(--theme-border)] flex items-center justify-between bg-[var(--theme-bg-alt)]/40">
                                <div className="flex items-center gap-5">
                                    <div className="w-3 h-3 bg-[var(--theme-primary)] rounded-full animate-ping" />
                                    <span className="text-[12px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic leading-none opacity-40">NODE_INSPECTOR_V4</span>
                                </div>
                                <button onClick={() => setSelectedUser(null)} className="w-12 h-12 flex items-center justify-center text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] hover:rotate-90 transition-all duration-700">
                                    <FiX size={28} strokeWidth={3} />
                                </button>
                            </div>

                            <div className="p-12 space-y-14 overflow-y-auto flex-1 scrollbar-thin relative group/inspect">
                                {/* Identity Shard */}
                                <div className="flex flex-col items-center text-center gap-8 relative z-10">
                                    <div className="w-32 h-32 rounded-[3.5rem] bg-[var(--theme-text)] text-[var(--theme-bg)] flex items-center justify-center text-5xl font-black italic shadow-4xl relative group/ava transition-transform duration-700 hover:rotate-6">
                                        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--theme-primary)]/40 to-transparent rounded-[3.5rem] opacity-0 group-hover/ava:opacity-100 transition-opacity" />
                                        {selectedUser.username[0].toUpperCase()}
                                        <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-[var(--theme-card)] rounded-2xl flex items-center justify-center shadow-xl border-2 border-[var(--theme-border)]">
                                            <FiShield className="text-[var(--theme-primary)]" size={20} strokeWidth={3} />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <p className="font-black text-4xl text-[var(--theme-text)] italic tracking-tighter leading-none group-hover/inspect:text-[var(--theme-primary)] transition-colors">@{selectedUser.username}</p>
                                        <p className="text-[14px] text-[var(--theme-text-muted)] font-black italic opacity-40 tracking-tight leading-none tabular-nums">{selectedUser.email}</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className={`text-[11px] font-black uppercase tracking-[0.4em] px-6 py-2.5 rounded-full border-2 italic shadow-inner ${STATUS_CLASSES[selectedUser.status]}`}>{selectedUser.status}</span>
                                        <span className="text-[11px] font-black uppercase tracking-[0.4em] px-6 py-2.5 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-full border-2 border-[var(--theme-primary)]/10 italic shadow-inner">{selectedUser.account_type.toUpperCase()}</span>
                                    </div>
                                </div>

                                {/* Network Telemetry */}
                                <div className="bg-[var(--theme-bg-alt)]/60 rounded-[3rem] p-10 border-2 border-[var(--theme-border)] shadow-inner space-y-6 relative overflow-hidden group/tel">
                                    <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-[0.5em] italic">
                                        <span className="text-[var(--theme-text-muted)] opacity-30">UPLINK_INITIALIZED</span>
                                        <span className="text-[var(--theme-text)] opacity-60 tabular-nums">{selectedUser.joined}</span>
                                    </div>
                                    <div className="h-[2px] bg-gradient-to-r from-transparent via-[var(--theme-border)] to-transparent" />
                                    <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-[0.5em] italic">
                                        <span className="text-[var(--theme-text-muted)] opacity-30">NODE_SIGNATURE</span>
                                        <span className="text-[var(--theme-text)] opacity-40 tabular-nums">0X_{selectedUser.id}</span>
                                    </div>
                                    <FiActivity className="absolute bottom-[-30px] right-[-30px] opacity-[0.05] text-[var(--theme-primary)] group-hover/tel:scale-125 transition-transform duration-[5s]" size={100} />
                                </div>

                                {/* Shard Matrix */}
                                <div>
                                    <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] mb-6 italic opacity-20 flex items-center gap-4">
                                        <FiGlobe className="text-[var(--theme-primary)]" /> IDENTITY_MATRIX ({selectedUser.sub_profiles.length})
                                    </p>
                                    <div className="flex flex-wrap gap-3">
                                        {selectedUser.sub_profiles.map(sp => (
                                            <span key={sp} className="px-6 py-3 bg-[var(--theme-card)] text-[var(--theme-text)] text-[11px] font-black uppercase tracking-[0.3em] rounded-2xl border-2 border-[var(--theme-border)] shadow-xl italic hover:border-[var(--theme-primary)]/40 hover:bg-[var(--theme-bg-alt)] transition-all cursor-crosshair">
                                                {sp.toUpperCase()}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Log Streams */}
                                <div className="space-y-6 pb-6">
                                    <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic opacity-20 flex items-center gap-4">
                                        <FiTerminal className="text-[var(--theme-primary)]" /> SECURE_TRACE_LOGS
                                    </p>
                                    <div className="space-y-4">
                                        {selectedUser.recent_activity.map((act, i) => (
                                            <div key={i} className="flex items-start gap-6 p-6 bg-[var(--theme-bg-alt)]/40 rounded-[2rem] border-2 border-[var(--theme-border)]/50 hover:border-[var(--theme-primary)]/20 transition-all group/log">
                                                <div className="w-2.5 h-2.5 rounded-full bg-[var(--theme-primary)] mt-1.5 flex-shrink-0 shadow-[0_0_10px_rgba(var(--theme-primary-rgb),0.5)] animate-pulse" />
                                                <span className="text-[12px] font-black uppercase text-[var(--theme-text)] italic tracking-tighter opacity-70 group-hover/log:opacity-100 transition-opacity leading-snug">{act}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <FiCpu size={300} className="absolute bottom-[-100px] right-[-100px] opacity-[0.01] text-[var(--theme-text)] pointer-events-none group-hover/inspect:scale-110 transition-transform duration-[10s]" />
                            </div>

                            {/* Command Control Matrix */}
                            <div className="p-10 border-t-2 border-dashed border-[var(--theme-border)] bg-[var(--theme-bg-alt)]/40 space-y-6 relative overflow-hidden">
                                <button
                                    onClick={() => navigate(`/admin/users/${selectedUser.id}`)}
                                    className="w-full flex items-center justify-center gap-6 py-6 bg-[var(--theme-text)] text-[var(--theme-bg)] text-[12px] font-black uppercase tracking-[0.5em] rounded-[1.8rem] hover:bg-[var(--theme-primary)] hover:text-white hover:scale-102 active:scale-98 transition-all italic shadow-4xl group/audit font-black"
                                >
                                    <FiExternalLink size={20} strokeWidth={3} className="group-hover/audit:translate-x-2 group-hover/audit:-translate-y-2 transition-transform" /> FULL_NODE_AUDIT_TRACE
                                </button>
                                
                                <div className="grid grid-cols-2 gap-4">
                                    {selectedUser.status !== 'Active' ? (
                                        <button onClick={() => handleAction(selectedUser.id, 'Restore')}
                                            className="col-span-2 flex items-center justify-center gap-6 py-5 bg-[var(--status-success)] text-white text-[11px] font-black uppercase tracking-[0.4em] rounded-[1.5rem] hover:scale-105 active:scale-95 transition-all italic shadow-4xl shadow-[var(--status-success)]/40">
                                            <FiRefreshCw size={18} strokeWidth={4} className="animate-spin-slow" /> RE-ACTIVATE_NODE
                                        </button>
                                    ) : (
                                        <>
                                            <button onClick={() => handleAction(selectedUser.id, 'Suspend')}
                                                className="flex items-center justify-center gap-4 py-5 bg-[var(--status-warning)] text-white text-[11px] font-black uppercase tracking-[0.4em] rounded-[1.5rem] hover:scale-105 active:scale-95 transition-all italic shadow-4xl shadow-[var(--status-warning)]/40 group/sus">
                                                <FiAlertTriangle size={18} strokeWidth={4} className="group-hover/sus:animate-bounce" /> SUSPEND
                                            </button>
                                            <button onClick={() => handleAction(selectedUser.id, 'Ban')}
                                                className="flex items-center justify-center gap-4 py-5 bg-[var(--status-error)] text-white text-[11px] font-black uppercase tracking-[0.4em] rounded-[1.5rem] hover:scale-105 active:scale-95 transition-all italic shadow-4xl shadow-[var(--status-error)]/40 group/ban">
                                                <FiSlash size={18} strokeWidth={4} className="group-hover/ban:rotate-45 transition-transform" /> BANISH
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        </motion.aside>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}