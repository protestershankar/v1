import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    FiPlus, FiEdit2, FiTrash2, FiUsers, FiCalendar, FiSearch, FiAward, 
    FiTerminal, FiActivity, FiGlobe, FiLayers, FiHash, FiZap, FiSettings, FiExternalLink, FiBarChart2
} from 'react-icons/fi';
import { MOCK_TOURNAMENTS } from '@/shared/data/tournamentData';
import { motion, AnimatePresence } from 'framer-motion';

const STATUS_CONFIG = {
    draft: { label: 'DRAFT_ARCHIVE', classes: 'bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] border-[var(--theme-border)] shadow-inner' },
    upcoming: { label: 'GZONESPHERE_UPCOMING', classes: 'bg-[var(--theme-primary-soft)] text-[var(--theme-primary)] border-[var(--theme-primary)]/20 shadow-4xl' },
    registration_open: { label: 'REG_PHASE_OPEN', classes: 'bg-[var(--status-success-soft)] text-[var(--status-success)] border-[var(--status-success)]/10 shadow-4xl' },
    live: { label: 'TRANSMISSION_LIVE', classes: 'bg-[var(--status-error-soft)] text-[var(--status-error)] border-[var(--status-error)]/10 shadow-[0_0_20px_rgba(var(--status-error-rgb),0.3)] animate-pulse' },
    completed: { label: 'CYCLE_COMPLETED', classes: 'bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] border-[var(--theme-border)] opacity-60' },
    cancelled: { label: 'PROTOCOL_ABORTED', classes: 'bg-[var(--status-error-soft)] text-[var(--status-error)] border-[var(--status-error)]/10 grayscale opacity-40' },
};

const TYPE_BADGE = {
    esports: 'bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] border-[var(--theme-primary)]/20',
    art: 'bg-[var(--theme-secondary)]/10 text-[var(--theme-secondary)] border-[var(--theme-secondary)]/20',
    writing: 'bg-[var(--status-success-soft)] text-[var(--status-success)] border-[var(--status-success)]/10',
    music: 'bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] border-[var(--theme-primary)]/20',
    general: 'bg-[var(--status-warning-soft)] text-[var(--status-warning)] border-[var(--status-warning)]/10',
};

const ALL_STATUSES = ['all', 'draft', 'upcoming', 'registration_open', 'live', 'completed', 'cancelled'];
const ALL_TYPES = ['all', 'esports', 'art', 'writing', 'music', 'general'];

export default function TournamentsManagement() {
    const navigate = useNavigate();
    const [tournaments, setTournaments] = useState(MOCK_TOURNAMENTS);
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');

    const filtered = tournaments.filter(t => {
        const matchesSearch = !search || t.title.toLowerCase().includes(search.toLowerCase());
        const matchesType = typeFilter === 'all' || t.tournament_type === typeFilter;
        const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
        return matchesSearch && matchesType && matchesStatus;
    });

    const deleteTournament = (id) => {
        if (window.confirm('Delete this tournament? Bracket and registration data will also be removed.')) {
            setTournaments(prev => prev.filter(t => t.id !== id));
        }
    };

    const changeStatus = (id, newStatus) => {
        setTournaments(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t));
    };

    return (
        <div className="space-y-16 pb-32 relative min-h-screen">
            {/* Cinematic Background Artifacts */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[20%] left-[-10%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[180px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[var(--theme-secondary)]/5 blur-[150px] rounded-full" />
            </div>

            <header className="flex flex-col md:flex-row md:items-end justify-between gap-12 relative z-10 px-2">
                <div className="space-y-8">
                    <div className="flex items-center gap-6 group">
                        <div className="w-16 h-1 bg-[var(--theme-primary)] rounded-full animate-pulse-slow shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.5)]" />
                        <span className="text-[12px] font-black uppercase tracking-[0.8em] text-[var(--theme-primary)] italic leading-none opacity-80">v4.08_GZONESPHERE_COMMAND</span>
                    </div>
                    <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter italic leading-[0.8] text-[var(--theme-text)]">Circuit <br/><span className="text-transparent text-stroke-thin opacity-20">ORCHESTRATION</span></h1>
                </div>

                <div className="flex flex-col items-end gap-6 relative z-10">
                    <div className="bg-[var(--theme-card)]/80 backdrop-blur-3xl px-8 py-4 rounded-[2rem] border-2 border-[var(--theme-border)] shadow-4xl flex items-center gap-10">
                         <div className="flex flex-col">
                             <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-primary)] italic opacity-60">TOTAL_RECORDS</span>
                             <span className="text-3xl font-black text-[var(--theme-text)] italic tracking-tighter leading-none">{tournaments.length}</span>
                         </div>
                         <div className="w-[2px] h-10 bg-[var(--theme-border)] opacity-30" />
                         <div className="flex flex-col">
                             <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--status-success)] italic opacity-60">LIVE_CIRCUITS</span>
                             <span className="text-3xl font-black text-[var(--theme-text)] italic tracking-tighter leading-none">{tournaments.filter(t => t.status === 'live').length}</span>
                         </div>
                    </div>
                    <button
                        onClick={() => navigate('/admin/tournaments/create')}
                        className="bg-[var(--theme-text)] text-[var(--theme-bg)] px-12 py-6 rounded-full text-[12px] font-black uppercase tracking-[0.5em] italic hover:bg-[var(--theme-primary)] hover:text-white hover:scale-105 active:scale-95 transition-all flex items-center gap-6 shadow-4xl border-4 border-white/5 font-black group"
                    >
                        <FiPlus size={20} strokeWidth={3} className="group-hover:rotate-90 transition-transform" /> INITIATE_NEW_CIRCUIT
                    </button>
                </div>
            </header>

            {/* Tactical Navigation Sub-Bridge */}
            <div className="flex flex-wrap gap-6 bg-[var(--theme-bg-alt)]/50 backdrop-blur-xl rounded-[3rem] p-4 border-2 border-[var(--theme-border)] shadow-inner relative z-10 mx-2">
                <div className="flex items-center gap-6 bg-[var(--theme-card)]/80 border-2 border-[var(--theme-border)] rounded-[2rem] px-8 py-3 flex-1 min-w-[300px] shadow-4xl group/search">
                    <FiSearch size={22} strokeWidth={3} className="text-[var(--theme-primary)] opacity-40 group-focus-within/search:opacity-100 group-focus-within/search:scale-110 transition-all duration-500" />
                    <input
                        type="text"
                        placeholder="TRACE_CIRCUIT_ID (TITLE, SLUG, METADATA)..."
                        className="py-4 bg-transparent text-[13px] font-black italic text-[var(--theme-text)] outline-none flex-1 placeholder:text-[var(--theme-text-muted)] placeholder:opacity-20 uppercase tracking-widest"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
                
                <div className="flex items-center gap-4 bg-[var(--theme-card)]/80 border-2 border-[var(--theme-border)] rounded-[2rem] px-6 py-2 shadow-4xl">
                     <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] opacity-30 ml-4 italic px-4 border-r-2 border-dashed border-[var(--theme-border)]">DOMAIN_CLASS</span>
                    <select
                        className="bg-transparent text-[11px] font-black uppercase tracking-widest px-6 py-3 text-[var(--theme-text)] outline-none cursor-pointer italic"
                        value={typeFilter}
                        onChange={e => setTypeFilter(e.target.value)}
                    >
                        {ALL_TYPES.map(t => <option key={t} value={t} className="bg-[var(--theme-card)]">{t === 'all' ? 'ALL_DOMAINS' : t.toUpperCase() + '_SHARD'}</option>)}
                    </select>
                </div>

                <div className="flex items-center gap-4 bg-[var(--theme-card)]/80 border-2 border-[var(--theme-border)] rounded-[2rem] px-6 py-2 shadow-4xl">
                     <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] opacity-30 ml-4 italic px-4 border-r-2 border-dashed border-[var(--theme-border)]">PROTOCOL_STATE</span>
                    <select
                        className="bg-transparent text-[11px] font-black uppercase tracking-widest px-6 py-3 text-[var(--theme-text)] outline-none cursor-pointer italic"
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                    >
                        {ALL_STATUSES.map(s => <option key={s} value={s} className="bg-[var(--theme-card)]">{s === 'all' ? 'ALL_STATES' : s.toUpperCase()}</option>)}
                    </select>
                </div>
            </div>

            {/* Circuit Manifest (Table) */}
            <div className="bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[4rem] border-2 border-[var(--theme-border)] overflow-hidden shadow-4xl relative z-10 mx-2 group/manifest">
                <div className="p-12 border-b-2 border-dashed border-[var(--theme-border)] flex items-center justify-between">
                     <div className="flex items-center gap-6">
                        <div className="w-14 h-14 rounded-2xl bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-primary)] shadow-inner"><FiLayers size={24} strokeWidth={3} /></div>
                        <h3 className="text-[14px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic leading-none opacity-40">CIRCUIT_DOMAIN_MANIFEST_v4.0</h3>
                     </div>
                     <span className="text-[10px] font-black text-[var(--theme-text-muted)] opacity-20 uppercase tracking-[0.4em] italic tabular-nums">DATA_ENTRIES: {filtered.length}</span>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b-2 border-dashed border-[var(--theme-border)]/50">
                                <th className="pl-16 py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">CIRCUIT_ENTITY</th>
                                <th className="py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic text-center">DOMAIN</th>
                                <th className="py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">ATHLETE_QUOTA</th>
                                <th className="py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">CHRONO_STAMP</th>
                                <th className="py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic text-center">SYNC_STATE</th>
                                <th className="pr-16 py-10 text-right text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">OPERATIONS</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y-2 divide-dashed divide-[var(--theme-border)]/30">
                            <AnimatePresence mode="popLayout">
                                {filtered.length === 0 ? (
                                    <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                        <td colSpan="6" className="text-center py-32 space-y-8">
                                            <FiZap size={60} className="mx-auto text-[var(--theme-primary)] opacity-20 animate-pulse" />
                                            <p className="text-[14px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] opacity-30 italic leading-none">NO_ORCHESTRATION_RECORDS_FOUND</p>
                                        </td>
                                    </motion.tr>
                                ) : filtered.map((t, idx) => {
                                    const statusCfg = STATUS_CONFIG[t.status] || STATUS_CONFIG.draft;
                                    const typeCls = TYPE_BADGE[t.tournament_type] || TYPE_BADGE.general;
                                    return (
                                        <motion.tr 
                                            key={t.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ delay: idx * 0.03 }}
                                            className="group hover:bg-[var(--theme-bg-alt)]/50 transition-all cursor-crosshair relative"
                                        >
                                            <td className="pl-16 py-10">
                                                <div className="space-y-3">
                                                    <div className="text-2xl font-black text-[var(--theme-text)] italic tracking-tighter uppercase leading-none group-hover:text-[var(--theme-primary)] transition-colors line-clamp-1">{t.title}</div>
                                                    <div className="flex items-center gap-4">
                                                        <span className="text-[10px] font-black text-[var(--theme-text-muted)] font-mono opacity-20 group-hover:opacity-60 transition-opacity">0X_{t.id.slice(0, 8).toUpperCase()}</span>
                                                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-border)]" />
                                                        <span className="text-[9px] font-black text-[var(--theme-text-muted)] uppercase tracking-widest italic opacity-40">/{t.slug}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-10 text-center">
                                                <span className={`px-6 py-2.5 text-[9px] font-black uppercase tracking-[0.3em] rounded-full italic border-2 shadow-inner inline-block ${typeCls}`}>
                                                    {t.tournament_type}
                                                </span>
                                            </td>
                                            <td className="py-10">
                                                <div className="flex flex-col gap-3">
                                                    <div className="flex items-center gap-4 text-sm font-black text-[var(--theme-text)] italic tracking-tighter leading-none">
                                                        <FiUsers size={16} className="text-[var(--theme-primary)]" />
                                                        <span className="text-2xl font-black tabular-nums">{t.current_participants}</span>
                                                        <span className="text-[var(--theme-text-muted)] opacity-30 text-xl">/ {t.max_participants || '∞'}</span>
                                                    </div>
                                                    <div className="w-32 h-1.5 bg-[var(--theme-bg-alt)] rounded-full overflow-hidden border border-[var(--theme-border)]">
                                                        <motion.div 
                                                            initial={{ width: 0 }}
                                                            animate={{ width: t.max_participants ? `${(t.current_participants / t.max_participants) * 100}%` : '100%' }}
                                                            className="h-full bg-[var(--theme-primary)]"
                                                        />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-10">
                                                <div className="flex flex-col gap-2">
                                                    <div className="flex items-center gap-3 text-[12px] font-black text-[var(--theme-text)] italic leading-none tracking-widest tabular-nums group-hover:text-[var(--theme-primary)] transition-colors">
                                                        <FiCalendar size={14} strokeWidth={3} className="opacity-40" />
                                                        {t.start_date ? new Date(t.start_date).toLocaleDateString() : 'NO_CHRONO'}
                                                    </div>
                                                    <span className="text-[8px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-20 ml-6 italic">START_CHRONO</span>
                                                </div>
                                            </td>
                                            <td className="py-10 text-center">
                                                <div className="relative inline-block group/status">
                                                    <select
                                                        className={`appearance-none px-10 py-3.5 text-[10px] font-black uppercase tracking-[0.4em] rounded-[1.5rem] border-2 cursor-pointer bg-transparent transition-all italic text-center focus:scale-105 outline-none ${statusCfg.classes}`}
                                                        value={t.status}
                                                        onChange={e => changeStatus(t.id, e.target.value)}
                                                    >
                                                        {ALL_STATUSES.filter(s => s !== 'all').map(s => (
                                                            <option key={s} value={s} className="bg-[var(--theme-card)] text-[var(--theme-text)]">{s.toUpperCase().replace('_', ' ')}</option>
                                                        ))}
                                                    </select>
                                                    <FiHash className="absolute left-6 top-1/2 -translate-y-1/2 text-[var(--theme-text)] opacity-20 pointer-events-none" size={12} />
                                                </div>
                                            </td>
                                            <td className="pr-16 py-10">
                                                <div className="flex items-center justify-end gap-3">
                                                    <OperationButton 
                                                        onClick={() => navigate(`/admin/tournaments/${t.id}/edit`)}
                                                        icon={<FiEdit2 />}
                                                        label="MOD_CIRCUIT"
                                                        color="var(--theme-primary)"
                                                    />
                                                    <OperationButton 
                                                        onClick={() => navigate(`/admin/tournaments/${t.id}/registrations`)}
                                                        icon={<FiUsers />}
                                                        label="AUDIT_ATHLETES"
                                                        color="var(--status-success)"
                                                    />
                                                    <OperationButton 
                                                        onClick={() => deleteTournament(t.id)}
                                                        icon={<FiTrash2 />}
                                                        label="ABORT_PROTOCOL"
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mx-2 relative z-10">
                 <TelemetryCard label="NETWORK_ACTIVITY" value="OPTIMAL" icon={<FiActivity />} color="var(--status-success)" />
                 <TelemetryCard label="GLOBAL_SYNC" value="ACTIVE" icon={<FiGlobe />} color="var(--theme-primary)" />
                 <TelemetryCard label="UPLINK_STATUS" value="SECURE" icon={<FiHash />} color="var(--status-warning)" />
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
            
            {/* Tactical Tooltip */}
            <div className="absolute bottom-full mb-3 right-0 px-4 py-2 bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-xl text-[8px] font-black uppercase tracking-widest text-[var(--theme-text)] opacity-0 group-hover/btn:opacity-100 transition-all pointer-events-none translate-y-2 group-hover/btn:translate-y-0 shadow-3xl whitespace-nowrap z-[100] italic">
                 {label}
            </div>
        </button>
    );
}

function TelemetryCard({ label, value, icon, color }) {
    return (
        <div className="bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[3rem] border-2 border-[var(--theme-border)] p-10 shadow-4xl space-y-4 hover:border-[var(--theme-primary)]/40 hover:-translate-y-2 transition-all group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--theme-primary)] opacity-5 rounded-full blur-[40px] -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-[10s]" />
            <div className="flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic opacity-30 leading-none group-hover:text-[var(--theme-primary)] transition-colors group-hover:opacity-60">
                 {React.cloneElement(icon, { size: 16, strokeWidth: 3, className: 'animate-pulse' })} {label}
            </div>
            <div className="flex items-center gap-6 relative z-10">
                 <p className="text-4xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] leading-none" style={{ color: color }}>{value}</p>
                 <div className="flex-1 h-[2px] bg-gradient-to-r from-transparent via-[var(--theme-border)] to-transparent opacity-30" />
                 <FiZap size={20} className="text-[var(--theme-text)] opacity-[0.05] group-hover:opacity-20 animate-pulse" />
            </div>
        </div>
    );
}
