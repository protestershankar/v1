import React, { useState } from 'react';
import { 
    FiActivity, FiRefreshCw, FiChevronDown, FiChevronUp, 
    FiSearch, FiFilter, FiShield, FiCpu, FiHash, FiTerminal, FiZap, FiGlobe, FiDatabase
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';

const MOCK_LOGS = [
    { id: 'log1', admin_id: 'a1b2', admin_name: 'viper_strike', action: 'PUBLISH_GAME', entity_type: 'game', entity_id: 'game-valorant', old_value: { status: 'draft' }, new_value: { status: 'published' }, ip_address: '103.21.44.1', created_at: '2026-04-07T09:15:00Z' },
    { id: 'log2', admin_id: 'a1b2', admin_name: 'viper_strike', action: 'APPROVE_REGISTRATION', entity_type: 'tournament_registration', entity_id: 'reg1-uuid', old_value: { status: 'pending' }, new_value: { status: 'approved' }, ip_address: '103.21.44.1', created_at: '2026-04-07T09:00:00Z' },
    { id: 'log3', admin_id: 'a1b2', admin_name: 'viper_strike', action: 'CREATE_TOURNAMENT', entity_type: 'tournament', entity_id: 't1-valorant-uuid', old_value: null, new_value: { title: 'VALORANT WINTER SHOWDOWN II', status: 'draft' }, ip_address: '103.21.44.1', created_at: '2026-04-06T15:30:00Z' },
    { id: 'log4', admin_id: 'a1b2', admin_name: 'viper_strike', action: 'UPDATE_BLOG', entity_type: 'blog', entity_id: 'blog3-uuid', old_value: { status: 'draft' }, new_value: { status: 'published', published_at: '2026-02-10T10:00:00Z' }, ip_address: '103.21.44.1', created_at: '2026-04-06T10:00:00Z' },
    { id: 'log5', admin_id: 'a1b2', admin_name: 'viper_strike', action: 'DELETE_USER', entity_type: 'user', entity_id: 'u-spam-001', old_value: { username: 'spam_user_123', status: 'active' }, new_value: { status: 'banned' }, ip_address: '103.21.44.1', created_at: '2026-04-05T18:00:00Z' },
];

const ACTION_COLORS = (action) => {
    if (action.startsWith('DELETE') || action.startsWith('BAN') || action.startsWith('REJECT')) return 'bg-[var(--status-error)] text-white shadow-[0_0_15px_rgba(var(--status-error-rgb),0.3)]';
    if (action.startsWith('CREATE')) return 'bg-[var(--status-success)] text-white shadow-[0_0_15px_rgba(var(--status-success-rgb),0.3)]';
    if (action.startsWith('PUBLISH')) return 'bg-[var(--theme-primary)] text-white shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.3)]';
    return 'bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] border-2 border-[var(--theme-border)]';
};

const ALL_ACTIONS = ['all', 'CREATE', 'UPDATE', 'DELETE', 'PUBLISH', 'APPROVE', 'REJECT', 'BAN'];
const ALL_ENTITIES = ['all', 'game', 'blog', 'tournament', 'tournament_registration', 'user', 'community'];

export default function AuditLogs() {
    const [expanded, setExpanded] = useState(null);
    const [search, setSearch] = useState('');
    const [actionFilter, setActionFilter] = useState('all');
    const [entityFilter, setEntityFilter] = useState('all');
    const [refreshing, setRefreshing] = useState(false);

    const refresh = () => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 800);
    };

    const filtered = MOCK_LOGS.filter(l => {
        const matchesSearch = !search ||
            l.action.toLowerCase().includes(search.toLowerCase()) ||
            l.entity_type.toLowerCase().includes(search.toLowerCase()) ||
            l.admin_name.toLowerCase().includes(search.toLowerCase());
        const matchesAction = actionFilter === 'all' || l.action.startsWith(actionFilter);
        const matchesEntity = entityFilter === 'all' || l.entity_type === entityFilter;
        return matchesSearch && matchesAction && matchesEntity;
    });

    return (
        <div className="space-y-16 pb-40 relative min-h-screen">
            <Helmet><title>Forensic Ledger Hub | GzoneSphere Admin</title></Helmet>
            
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[10%] right-[-5%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[180px] rounded-full" />
                <div className="absolute bottom-[5%] left-[-10%] w-[50%] h-[50%] bg-[var(--theme-secondary)]/5 blur-[150px] rounded-full" />
            </div>

            {/* Header: Forensic Ledger */}
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-12 relative z-10 px-2">
                <div className="space-y-8">
                    <div className="flex items-center gap-6 group">
                        <div className="w-16 h-1 bg-[var(--theme-primary)] rounded-full animate-pulse-slow shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.5)]" />
                        <span className="text-[12px] font-black uppercase tracking-[0.8em] text-[var(--theme-primary)] italic leading-none opacity-80">v4.08_SECURITY_PROTOCOLS</span>
                    </div>
                    <div className="flex items-center gap-10">
                        <div className="w-20 h-20 bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[2rem] border-2 border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-primary)] shadow-4xl animate-pulse">
                            <FiShield size={32} strokeWidth={2.5} />
                        </div>
                        <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter italic leading-[0.8] text-[var(--theme-text)]">Audit <br/><span className="text-transparent text-stroke-thin opacity-20">FORENSICS</span></h1>
                    </div>
                </div>

                <div className="flex items-center gap-6 relative z-10">
                    <div className="bg-[var(--theme-card)]/80 backdrop-blur-3xl p-4 rounded-[2.5rem] border-2 border-[var(--theme-border)] flex items-center gap-8 shadow-4xl group/stat hover:border-[var(--theme-primary)]/30 transition-all">
                        <div className="px-8 py-3 bg-[var(--status-success-soft)] text-[var(--status-success)] rounded-full text-[10px] font-black uppercase italic border-2 border-[var(--status-success)]/10 shadow-inner group-hover/stat:scale-105 transition-all">
                            LEGAL_READY_SYNC
                        </div>
                        <button
                            onClick={refresh}
                            className="w-16 h-16 rounded-[1.2rem] bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-all shadow-inner group"
                        >
                            <FiRefreshCw size={24} strokeWidth={3} className={refreshing ? 'animate-spin text-[var(--theme-primary)]' : 'group-hover:rotate-180 transition-transform duration-700'} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Tactical Search & Filter Hub */}
            <div className="flex flex-wrap gap-6 bg-[var(--theme-card)]/80 backdrop-blur-3xl p-6 rounded-[3.5rem] border-2 border-[var(--theme-border)] shadow-4xl relative z-10 mx-2 overflow-hidden group/forge">
                <FiTerminal size={600} className="absolute bottom-[-150px] right-[-250px] text-[var(--theme-text)] opacity-[0.01] rotate-12 group-hover/forge:-rotate-0 transition-transform duration-[20s] pointer-events-none" />
                
                <div className="flex items-center gap-6 bg-[var(--theme-bg-alt)]/50 border-2 border-[var(--theme-border)] rounded-[2rem] px-10 flex-1 min-w-[300px] h-20 group focus-within:border-[var(--theme-primary)]/30 transition-all shadow-inner relative z-10">
                    <FiSearch size={24} strokeWidth={3} className="text-[var(--theme-text-muted)] opacity-30 group-focus-within:opacity-100 group-focus-within:text-[var(--theme-primary)] transition-all" />
                    <input
                        type="text"
                        placeholder="SEARCH ACTION_CLUSTER, ENTITY_NAME, OR ADMIN_ALIAS..."
                        className="bg-transparent text-[12px] font-black uppercase tracking-[0.2em] text-[var(--theme-text)] outline-none flex-1 italic placeholder:text-[var(--theme-text-muted)] placeholder:opacity-20 transition-all"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
                
                <div className="flex gap-4 relative z-10">
                    <div className="relative group/sel">
                        <select
                            className="h-20 px-10 pr-16 text-[10px] font-black uppercase tracking-[0.3em] border-2 border-[var(--theme-border)] rounded-[2rem] bg-[var(--theme-bg-alt)]/50 text-[var(--theme-text)] outline-none cursor-pointer appearance-none min-w-[220px] focus:border-[var(--theme-primary)]/30 hover:border-[var(--theme-primary)]/20 transition-all italic leading-none shadow-inner"
                            value={actionFilter}
                            onChange={e => setActionFilter(e.target.value)}
                        >
                            {ALL_ACTIONS.map(a => (
                                <option key={a} value={a} className="bg-[var(--theme-card)] text-[var(--theme-text)]">
                                    {a === 'all' ? 'Σ ALL_ACTIONS' : `Δ ${a}`}
                                </option>
                            ))}
                        </select>
                        <FiChevronDown className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--theme-text-muted)] opacity-30 group-hover/sel:opacity-100 transition-all" size={20} />
                    </div>
                    <div className="relative group/sel">
                        <select
                            className="h-20 px-10 pr-16 text-[10px] font-black uppercase tracking-[0.3em] border-2 border-[var(--theme-border)] rounded-[2rem] bg-[var(--theme-bg-alt)]/50 text-[var(--theme-text)] outline-none cursor-pointer appearance-none min-w-[220px] focus:border-[var(--theme-primary)]/30 hover:border-[var(--theme-primary)]/20 transition-all italic leading-none shadow-inner"
                            value={entityFilter}
                            onChange={e => setEntityFilter(e.target.value)}
                        >
                            {ALL_ENTITIES.map(e => (
                                <option key={e} value={e} className="bg-[var(--theme-card)] text-[var(--theme-text)]">
                                    {e === 'all' ? 'Φ ALL_ENTITIES' : `Θ ${e.toUpperCase()}`}
                                </option>
                            ))}
                        </select>
                        <FiChevronDown className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--theme-text-muted)] opacity-30 group-hover/sel:opacity-100 transition-all" size={20} />
                    </div>
                </div>
            </div>

            {/* Forensic Entry Matrix */}
            <div className="space-y-6 mx-2 relative z-10">
                <AnimatePresence mode="popLayout">
                    {filtered.length === 0 ? (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="py-48 text-center bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[4rem] border-2 border-[var(--theme-border)] shadow-4xl flex flex-col items-center justify-center space-y-10 group/null overflow-hidden"
                        >
                            <FiActivity size={120} strokeWidth={1} className="text-[var(--theme-primary)] opacity-10 animate-pulse group-hover:scale-110 transition-transform duration-[5s]" />
                            <div className="space-y-4">
                                <p className="text-4xl font-black uppercase italic tracking-tighter text-[var(--theme-text)]">Zero Correlation Detected</p>
                                <p className="text-[11px] font-black uppercase tracking-[0.8em] text-[var(--theme-text-muted)] opacity-30 italic leading-none">NO_MATCHING_LOGS_IDENTIFIED_IN_CURRENT_SYNC_CYCLE</p>
                            </div>
                        </motion.div>
                    ) : filtered.map((log, idx) => (
                        <motion.div 
                            key={log.id} 
                            layout
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="bg-[var(--theme-card)]/80 backdrop-blur-3xl border-2 border-[var(--theme-border)] rounded-[3rem] overflow-hidden group hover:border-[var(--theme-primary)]/40 hover:-translate-y-1 transition-all shadow-4xl relative"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--theme-primary)] opacity-5 rounded-full blur-[40px] -mr-16 -mt-16" />
                            
                            {/* Main row */}
                            <div className="flex flex-col md:flex-row md:items-center gap-12 p-10 md:p-12 relative z-10">
                                <div className="flex items-center gap-8 min-w-[280px] shrink-0">
                                    <div className="w-16 h-16 bg-[var(--theme-bg-alt)]/80 rounded-2xl flex items-center justify-center text-[var(--theme-text-muted)] italic font-black text-xl border-2 border-[var(--theme-border)] shadow-inner group-hover:text-[var(--theme-primary)] transition-colors">
                                        <FiHash strokeWidth={3} />
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] opacity-40 italic leading-none">STAMP_CYCLE</p>
                                        <p className="text-[15px] font-black text-[var(--theme-text)] uppercase tracking-tighter italic leading-none">{new Date(log.created_at).toLocaleString().toUpperCase()}</p>
                                    </div>
                                </div>

                                <div className="flex-1 flex flex-wrap items-center gap-10">
                                    <div className={`px-8 py-3 text-[10px] font-black uppercase tracking-[0.5em] rounded-full shrink-0 italic leading-none transition-all ${ACTION_COLORS(log.action)}`}>
                                        {log.action}
                                    </div>

                                    <div className="min-w-0 space-y-2">
                                        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] opacity-40 italic leading-none">ENTITY_CLUSTER</p>
                                        <div className="flex items-center gap-6">
                                            <span className="text-xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic group-hover:text-[var(--theme-primary)] transition-all">{log.entity_type}</span>
                                            <div className="w-1.5 h-1.5 bg-[var(--theme-primary)]/40 rounded-full animate-pulse shadow-[0_0_8px_var(--theme-primary)]" />
                                            <span className="text-[11px] font-black text-[var(--theme-text-muted)] opacity-40 font-mono tracking-[0.3em] uppercase">{log.entity_id}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-10 shrink-0">
                                    <div className="text-right space-y-2">
                                        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] opacity-40 italic leading-none">AUTH_COMMAND</p>
                                        <p className="text-[16px] font-black text-[var(--theme-primary)] uppercase italic leading-none tracking-tighter hover:scale-105 transition-transform cursor-pointer">@{log.admin_name}</p>
                                    </div>
                                    <button
                                        onClick={() => setExpanded(expanded === log.id ? null : log.id)}
                                        className={`w-16 h-16 rounded-[1.5rem] transition-all flex items-center justify-center shadow-4xl group-hover:scale-110 active:scale-95 border-2 ${expanded === log.id ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] border-[var(--theme-text)]' : 'bg-[var(--theme-bg-alt)]/80 text-[var(--theme-text-muted)] border-[var(--theme-border)] hover:border-[var(--theme-primary)]/30 hover:text-[var(--theme-primary)]'}`}
                                    >
                                        {expanded === log.id ? <FiChevronUp size={24} strokeWidth={3} /> : <FiChevronDown size={24} strokeWidth={3} />}
                                    </button>
                                </div>
                            </div>

                            {/* Forensic Payload Diff */}
                            <AnimatePresence>
                                {expanded === log.id && (
                                    <motion.div 
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.5, ease: "circOut" }}
                                        className="border-t-2 border-dashed border-[var(--theme-border)]/50 bg-[var(--theme-bg-alt)]/30"
                                    >
                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 divide-y lg:divide-y-0 lg:divide-x-2 lg:divide-dashed divide-[var(--theme-border)]/50">
                                            <div className="p-12 space-y-8">
                                                <div className="flex items-center gap-4 bg-[var(--status-error-soft)] w-fit px-6 py-2 rounded-full border-2 border-[var(--status-error)]/10 shadow-inner">
                                                    <div className="w-2.5 h-2.5 bg-[var(--status-error)] rounded-full animate-pulse" />
                                                    <p className="text-[10px] font-black text-[var(--status-error)] uppercase tracking-[0.5em] italic leading-none">PRE_SYNC_STATE</p>
                                                </div>
                                                <div className="bg-[var(--theme-card)]/80 p-10 rounded-[2.5rem] border-2 border-[var(--theme-border)] font-mono text-[12px] leading-relaxed shadow-inner overflow-x-auto relative group/code">
                                                     <FiDatabase className="absolute top-8 right-8 text-[var(--theme-text-muted)] opacity-[0.05] group-hover/code:opacity-20 transition-opacity" size={100} />
                                                     <pre className="text-[var(--theme-text-muted)] whitespace-pre-wrap break-all italic opacity-60 relative z-10 selection:bg-[var(--status-error)] selection:text-white">
                                                        {log.old_value ? JSON.stringify(log.old_value, null, 4) : '// NULL_VALUE_EXCEPTION_NODATA'}
                                                    </pre>
                                                </div>
                                            </div>
                                            <div className="p-12 space-y-8">
                                                <div className="flex items-center gap-4 bg-[var(--status-success-soft)] w-fit px-6 py-2 rounded-full border-2 border-[var(--status-success)]/10 shadow-inner">
                                                    <div className="w-2.5 h-2.5 bg-[var(--status-success)] rounded-full animate-pulse shadow-[0_0_10px_var(--status-success)]" />
                                                    <p className="text-[10px] font-black text-[var(--status-success)] uppercase tracking-[0.5em] italic leading-none">POST_SYNC_STATE</p>
                                                </div>
                                                <div className="bg-[var(--theme-card)]/80 p-10 rounded-[2.5rem] border-2 border-[var(--theme-border)] font-mono text-[12px] leading-relaxed shadow-inner overflow-x-auto relative group/code">
                                                     <FiZap className="absolute top-8 right-8 text-[var(--theme-primary)] opacity-[0.05] group-hover/code:opacity-20 transition-opacity" size={100} />
                                                     <pre className="text-[var(--theme-primary)] whitespace-pre-wrap break-all italic relative z-10 selection:bg-[var(--theme-primary)] selection:text-white">
                                                        {log.new_value ? JSON.stringify(log.new_value, null, 4) : '// NULL_VALUE_EXCEPTION_NODATA'}
                                                    </pre>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="p-12 bg-[var(--theme-card)]/40 border-t-2 border-dashed border-[var(--theme-border)]/50 flex flex-col md:flex-row items-center justify-between gap-10">
                                            <div className="flex flex-wrap items-center gap-12">
                                                <div className="flex flex-col gap-2">
                                                    <span className="text-[9px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] opacity-30 italic leading-none">ORIGIN_IP_PROTOCOL</span>
                                                    <span className="text-[12px] font-black text-[var(--theme-text-muted)] italic tracking-widest leading-none flex items-center gap-3">
                                                        <FiGlobe className="text-[var(--theme-primary)] opacity-40" /> {log.ip_address}
                                                    </span>
                                                </div>
                                                <div className="flex flex-col gap-2 border-l-2 border-dashed border-[var(--theme-border)]/50 pl-12">
                                                    <span className="text-[9px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] opacity-30 italic leading-none">COMMAND_NODE_ID</span>
                                                    <span className="text-[12px] font-black text-[var(--theme-text-muted)] italic tracking-widest leading-none flex items-center gap-3">
                                                        <FiCpu className="text-[var(--theme-primary)] opacity-40" /> {log.admin_id.toUpperCase()}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-2">
                                                 <span className="text-[9px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] opacity-30 italic leading-none">IMMUTABLE_SHARD_HASH</span>
                                                 <span className="text-[10px] font-black text-[var(--theme-primary)] italic uppercase tracking-[0.3em] leading-none">{log.id.toUpperCase()}</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mx-2 relative z-10">
                 <TelemetryCard label="LEDGER_SYST_HEALTH" value="OPTIMAL" icon={<FiActivity />} color="var(--status-success)" />
                 <TelemetryCard label="FORENSIC_ACCURACY" value="100%" icon={<FiShield />} color="var(--theme-primary)" />
                 <TelemetryCard label="SYNC_FREQUENCY" value="REAL_TIME" icon={<FiZap />} color="var(--status-warning)" />
                 <TelemetryCard label="IMMUTABILITY_STAMP" value="v4.0_GEN" icon={<FiHash />} color="var(--theme-secondary)" />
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
