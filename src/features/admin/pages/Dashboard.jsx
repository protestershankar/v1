import React from 'react';
import { Helmet } from 'react-helmet-async';
import { 
    FiDatabase, FiLayers, FiFileText, FiAward, 
    FiMessageSquare, FiUsers, FiTrendingUp, 
    FiArrowUpRight, FiArrowDownRight, FiZap, FiChevronRight,
    FiCpu, FiActivity, FiGlobe, FiTerminal, FiHash, FiShield
} from 'react-icons/fi';
import { useGames } from '@/services/mutators/useGames';
import { useBlogs } from '@/services/mutators/useBlogs';
import { useTournaments } from '@/services/mutators/useTournaments';
import { motion, AnimatePresence } from 'framer-motion';

const RECENT_REGISTRATIONS = [
    { team: 'Global Esports', event: 'VALORANT Winter Showdown', player: 'SkRossi', status: 'Verified', date: '2026-03-01' },
    { team: 'Team Soul', event: 'BGMI Invitational', player: 'Mortal', status: 'Pending', date: '2026-03-02' },
    { team: 'GodLike', event: 'BGMI Invitational', player: 'Jonathan', status: 'Verified', date: '2026-03-03' },
    { team: 'S8UL', event: 'Free Fire Survival', player: 'Sc0utOP', status: 'Pending', date: '2026-03-04' },
    { team: 'Revenant', event: 'VALORANT Winter Showdown', player: 'Forsaken', status: 'Verified', date: '2026-03-05' },
    { team: 'Velocity', event: 'CS2 Masters', player: 'VeLocity', status: 'Verified', date: '2026-03-06' },
    { team: 'Orangutan', event: 'VALORANT Winter Showdown', player: 'Marzil', status: 'Waitlisted', date: '2026-03-07' },
];

const STATUS_COLORS = {
    Verified: 'bg-[var(--status-success-soft)] text-[var(--status-success)] border-[var(--status-success)]/20',
    Pending: 'bg-[var(--status-warning-soft)] text-[var(--status-warning)] border-[var(--status-warning)]/20',
    Waitlisted: 'bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] border-[var(--theme-border)]/50',
};

const StatCard = ({ label, value, delta, deltaLabel, icon, color, subtitle, delay = 0 }) => {
    const isPositive = delta >= 0;
    return (
        <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="p-10 bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[3.5rem] shadow-sm hover:shadow-4xl hover:border-[var(--theme-primary)]/40 hover:translate-y-[-8px] transition-all group overflow-hidden relative backdrop-blur-3xl"
        >
            <div className={`absolute top-0 right-0 w-48 h-48 ${color} opacity-[0.03] -mr-16 -mt-16 rounded-full blur-[60px] group-hover:scale-125 transition-transform duration-[5s] pointer-events-none`} />
            <div className="flex justify-between items-start mb-8 relative z-10">
                <div className={`w-16 h-16 rounded-2xl ${color} text-white flex items-center justify-center shadow-4xl group-hover:rotate-12 transition-transform duration-700 border-2 border-white/5`}>
                    {React.cloneElement(icon, { size: 28, strokeWidth: 2.5 })}
                </div>
                {delta !== undefined && (
                    <div className={`flex items-center gap-2 px-4 py-2 bg-[var(--theme-bg-alt)] rounded-full border-2 border-[var(--theme-border)] text-[10px] font-black italic shadow-inner ${isPositive ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'}`}>
                        {isPositive ? <FiArrowUpRight size={16} strokeWidth={4} /> : <FiArrowDownRight size={16} strokeWidth={4} />}
                        <span className="tabular-nums tracking-widest">{Math.abs(delta)} {deltaLabel}</span>
                    </div>
                )}
            </div>
            <div className="space-y-2 relative z-10">
                <div className="text-6xl font-black text-[var(--theme-text)] italic tracking-tighter leading-none group-hover:text-[var(--theme-primary)] transition-colors">{value}</div>
                <div className="text-[11px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic opacity-40">{label}</div>
            </div>
            {subtitle && <div className="text-[10px] text-[var(--theme-text-muted)] mt-5 font-black uppercase tracking-widest opacity-20 italic flex items-center gap-3"><FiHash className="text-[var(--theme-primary)]" /> {subtitle}</div>}
            
            <FiActivity size={100} className="absolute bottom-[-20px] left-[-20px] opacity-[0.015] text-[var(--theme-text)] pointer-events-none group-hover:rotate-45 transition-transform duration-[8s]" />
        </motion.div>
    );
};

const Dashboard = () => {
    const { data: games = [] } = useGames();
    const { data: blogs = [] } = useBlogs();
    const { data: tournaments = [] } = useTournaments();

    const publishedGames = games.filter(g => g.status === 'Published').length;
    const publishedBlogs = blogs.filter(b => b.status === 'Published').length;
    const activeTournaments = tournaments.filter(t => ['upcoming', 'UPCOMING', 'live', 'ONGOING'].includes(t.status)).length;

    const topGames = [...games].sort((a, b) => (b.view_count || 0) - (a.view_count || 0)).slice(0, 5);

    return (
        <div className="space-y-16 pb-32 relative min-h-screen">
            <Helmet><title>Command Deck | Admin Nexus</title></Helmet>
            
            {/* Cinematic Background Artifacts */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-[80%] h-[80%] bg-[var(--theme-primary)]/5 blur-[180px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[80%] h-[80%] bg-[var(--theme-primary)]/5 blur-[180px] rounded-full" />
            </div>

            <header className="flex flex-col md:flex-row md:items-end justify-between gap-10 relative z-10 px-2">
                <div className="space-y-6">
                    <div className="flex items-center gap-6 group">
                        <div className="w-12 h-1 bg-[var(--theme-primary)] rounded-full animate-pulse-slow" />
                        <span className="text-[11px] font-black uppercase tracking-[0.8em] text-[var(--theme-primary)] italic">CORE_OPERATIONS // v4.08_STABLE</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-[0.8] text-[var(--theme-text)]">Command <br /><span className="text-transparent text-stroke-thin opacity-20">NEXUS_v4</span></h1>
                </div>
                <div className="flex items-center gap-8 bg-[var(--theme-card)]/80 backdrop-blur-3xl p-6 md:p-8 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-4xl group">
                    <div className="text-right space-y-2">
                        <p className="text-[11px] font-black text-[var(--theme-text-muted)] uppercase tracking-[0.4em] opacity-30 italic leading-none">SYSTEM_UPTIME</p>
                        <p className="text-[13px] font-black text-[var(--theme-primary)] italic leading-none tracking-widest tabular-nums italic">99.982% // OPTIMAL_SYNC</p>
                    </div>
                    <div className="w-16 h-16 rounded-[1.25rem] bg-[var(--theme-primary)]/10 flex items-center justify-center text-[var(--theme-primary)] shadow-inner border border-[var(--theme-primary)]/20 group-hover:rotate-[360deg] transition-transform duration-[2s]">
                        <FiZap size={32} className="animate-pulse" strokeWidth={3} />
                    </div>
                </div>
            </header>

            {/* Forensic KPI Pulse */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8 relative z-10">
                <StatCard label="MASTER_NODE_CITIZENS" value="1,284" delta={47} deltaLabel="SYMBOLS" icon={<FiUsers />} color="bg-[var(--theme-primary)]" delay={0.1} />
                <StatCard label="DOMAIN_SHARDS_PUBLISHED" value={publishedGames} delta={2} deltaLabel="APPENDED" icon={<FiLayers />} color="bg-[var(--theme-secondary)]" delay={0.2} />
                <StatCard label="TRUTH_PROTOCOL_ENTRIES" value={publishedBlogs} delta={5} deltaLabel="VERIFIED" icon={<FiFileText />} color="bg-[var(--theme-primary)]" delay={0.3} />
                <StatCard label="ACTIVE_TOURNAMENT_BUNDLES" value={activeTournaments} delta={1} deltaLabel="SYNCING" icon={<FiAward />} color="bg-[var(--status-warning)]" delay={0.4} />
                <StatCard label="CORE_BURST_THROUGHPUT" value="3.8k" delta={284} deltaLabel="TRACES" icon={<FiMessageSquare />} color="bg-[var(--status-success)]" delay={0.5} />
                <StatCard label="SECURITY_FABRIC_HEALTH" value="OPTIMAL" icon={<FiShield />} color="bg-[var(--status-success)]" subtitle="GLOBAL NODE CONSRNSUS SYNCED" delay={0.6} />
            </div>

            {/* Tactical Data Grid */}
            <div className="grid xl:grid-cols-12 gap-12 relative z-10">
                {/* Left: Forensic Analytics Streams */}
                <div className="xl:col-span-8 space-y-12">
                    <div className="rounded-[4rem] overflow-hidden border-2 border-[var(--theme-border)] bg-[var(--theme-card)] shadow-4xl relative group">
                        <div className="px-12 py-10 border-b-2 border-dashed border-[var(--theme-border)] flex items-center justify-between bg-[var(--theme-bg-alt)]/30">
                            <h3 className="text-[12px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic leading-none opacity-40 flex items-center gap-6"><FiTrendingUp className="text-[var(--theme-primary)] animate-pulse" /> IDENTITY_PROJECTION_MATRIX</h3>
                            <button className="text-[9px] font-black uppercase tracking-widest text-[var(--theme-primary)] italic hover:scale-110 transition-transform">EXPAND_FULL_LOGS</button>
                        </div>
                        <div className="overflow-x-auto scrollbar-none">
                            <table className="w-full text-left">
                                <tbody className="divide-y-2 divide-dashed divide-[var(--theme-border)]/50">
                                    {topGames.map((g, i) => (
                                        <tr key={g.id} className="hover:bg-[var(--theme-bg-alt)] transition-all cursor-crosshair group/row">
                                            <td className="px-12 py-7 text-[12px] font-black text-[var(--theme-text-muted)] opacity-20 italic tabular-nums">#{i + 1}</td>
                                            <td className="px-6 py-7 font-black text-2xl italic text-[var(--theme-text)] tracking-tighter group-hover/row:text-[var(--theme-primary)] transition-colors">
                                                {g.title.toUpperCase()}
                                            </td>
                                            <td className="px-12 py-7 text-right">
                                                <span className="text-[10px] font-black uppercase tracking-[0.3em] px-6 py-2 rounded-full border-2 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] border-[var(--theme-primary)]/10 italic shadow-inner">{g.status.toUpperCase()}</span>
                                            </td>
                                            <td className="px-12 py-7 text-right text-[14px] font-black text-[var(--theme-text-muted)] italic opacity-40 group-hover/row:opacity-100 transition-opacity tabular-nums tracking-tighter">{(g.view_count || 12450).toLocaleString()} <span className="text-[9px] tracking-widest leading-none ml-2">VISUALS_SYNC</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="rounded-[4rem] overflow-hidden border-2 border-[var(--theme-border)] bg-[var(--theme-card)] shadow-4xl group">
                        <div className="px-12 py-10 border-b-2 border-dashed border-[var(--theme-border)] flex items-center justify-between bg-[var(--theme-bg-alt)]/30">
                            <h3 className="text-[12px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic leading-none opacity-40 flex items-center gap-6"><FiTerminal className="text-[var(--theme-primary)]" /> SECURE_REGISTRATION_BYTESTREAM</h3>
                            <span className="px-4 py-1.5 bg-[var(--status-success-soft)] text-[var(--status-success)] rounded-full text-[9px] font-black uppercase italic animate-pulse">LIVE_FEED</span>
                        </div>
                        <div className="overflow-x-auto scrollbar-none">
                            <table className="w-full text-left">
                                <thead className="bg-[var(--theme-bg-alt)]/50 border-b-2 border-dashed border-[var(--theme-border)]">
                                    <tr>
                                        {['DOMAIN_ENTITY', 'GZONESPHERE_CONTEXT', 'MASTER_SIGNATURE', 'STATUS', 'STAMP'].map(h => (
                                            <th key={h} className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic leading-none">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y-2 divide-dashed divide-[var(--theme-border)]/50">
                                    {RECENT_REGISTRATIONS.map((reg, i) => (
                                        <tr key={i} className="hover:bg-[var(--theme-bg-alt)] transition-all group/row">
                                            <td className="px-10 py-7 font-black italic text-xl text-[var(--theme-text)] group-hover/row:text-[var(--theme-primary)] transition-colors tracking-tighter">{reg.team.toUpperCase()}</td>
                                            <td className="px-10 py-7 text-[12px] font-bold italic text-[var(--theme-text-muted)] opacity-60 tracking-tight">{reg.event.toUpperCase()}</td>
                                            <td className="px-10 py-7 text-[11px] font-black italic text-[var(--theme-text-muted)] opacity-30 group-hover/row:opacity-60 transition-opacity uppercase tracking-widest">@{reg.player}</td>
                                            <td className="px-10 py-7">
                                                <span className={`px-6 py-2 rounded-full text-[10px] font-black uppercase border-2 italic tracking-[0.3em] transition-all group-hover/row:scale-105 inline-block shadow-inner ${STATUS_COLORS[reg.status] || 'bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] border-[var(--theme-border)]'}`}>
                                                    {reg.status.toUpperCase()}
                                                </span>
                                            </td>
                                            <td className="px-10 py-7 text-[11px] font-black text-[var(--theme-text-muted)] opacity-20 italic tabular-nums tracking-widest">{reg.date}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Right: Operational Status & System Telemetry */}
                <div className="xl:col-span-4 space-y-12">
                    {/* Core Diagnostic */}
                    <div className="p-12 bg-[var(--theme-text)] rounded-[4.5rem] text-[var(--theme-bg)] shadow-4xl relative overflow-hidden group/diag border-4 border-white/5">
                       <div className="absolute top-0 right-0 w-80 h-80 bg-[var(--theme-primary)] opacity-10 rounded-full blur-[100px] -mr-40 -mt-40 group-hover/diag:scale-150 transition-transform duration-[10s] pointer-events-none" />
                       <div className="relative z-10 space-y-12">
                            <div className="flex items-center justify-between">
                                <h3 className="font-black uppercase tracking-[0.4em] text-[11px] opacity-40 italic flex items-center gap-4"><FiCpu className="text-[var(--theme-primary)]" /> CORE_DIAGNOSTIC_v4</h3>
                                <div className="flex items-center gap-4 px-6 py-2 bg-white/5 rounded-full border-2 border-white/5 group-hover/diag:border-[var(--theme-primary)]/40 transition-all">
                                    <span className="text-[10px] font-black uppercase italic text-[var(--status-success)] tracking-widest">STABLE</span>
                                    <div className="w-2.5 h-2.5 bg-[var(--status-success)] rounded-full animate-pulse shadow-[0_0_15px_rgba(var(--status-success-rgb),0.8)]" />
                                </div>
                            </div>
                            <div className="space-y-6">
                                {[
                                    ['IDENTITY_ORACLE', 'ENCRYPTED_TRACE // LIVE', 'OPTIMAL', 'var(--status-success)'],
                                    ['DOMAIN_SYNC_LOBBY', '1,284 CONCURRENT_NODES', 'NOMINAL', 'var(--status-success)'],
                                    ['GZONESPHERE_ENGAGEMENT', 'STANDBY // READ_READY', 'READY', 'var(--theme-primary)'],
                                    ['TRUTH_ARCHIVE', 'CYPHER_LOCKED_v4', 'SECURED', 'var(--status-success)']
                                ].map(([label, val, status, color]) => (
                                    <div key={label} className="p-6 bg-white/5 rounded-[2rem] border-2 border-white/5 hover:border-[var(--theme-primary)]/20 transition-all cursor-default group/item">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40 italic group-hover/item:text-[var(--theme-primary)] transition-colors">{label}</span>
                                            <span className="text-[9px] font-black uppercase italic tracking-widest" style={{ color }}>{status}</span>
                                        </div>
                                        <span className="text-sm font-black uppercase italic tracking-widest text-white/90">{val}</span>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full py-7 bg-[var(--theme-primary)] text-white rounded-[2.2rem] text-[12px] font-black uppercase tracking-[0.6em] shadow-4xl italic hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-6 border-4 border-white/5 font-black group/btn">
                                INITIATE_FULL_VALIDATION <FiActivity className="group-hover/btn:animate-ping" strokeWidth={3} />
                            </button>
                       </div>
                       <FiHash size={250} className="absolute bottom-[-50px] right-[-50px] text-white/5 -rotate-12 group-hover/diag:rotate-12 transition-transform duration-[15s] pointer-events-none" />
                    </div>

                    {/* Bandwidth Pulse */}
                    <div className="p-12 bg-[var(--theme-card)]/80 backdrop-blur-3xl border-2 border-[var(--theme-border)] rounded-[4.5rem] shadow-4xl space-y-12 relative overflow-hidden group/tele">
                         <div className="flex items-center justify-between relative z-10">
                            <h3 className="font-black uppercase tracking-[0.4em] text-[12px] text-[var(--theme-text-muted)] italic opacity-40 flex items-center gap-5"><FiGlobe className="text-[var(--theme-primary)]" /> GLOBAL_UPLINK</h3>
                            <FiActivity size={32} className="text-[var(--theme-primary)] animate-pulse" strokeWidth={3} />
                        </div>
                        <div className="space-y-10 relative z-10">
                            {[
                                { label: 'LATENCY_PULSE', value: '14ms', progress: 85, color: 'var(--status-success)' },
                                { label: 'BANDWIDTH_BURST', value: '4.2GB/s', progress: 42, color: 'var(--theme-primary)' },
                                { label: 'ERROR_RATIO_SYNC', value: '0.001%', progress: 12, color: 'var(--status-error)' }
                            ].map(item => (
                                <div key={item.label} className="space-y-4">
                                    <div className="flex justify-between text-[11px] font-black italic uppercase tracking-[0.3em]">
                                        <span className="text-[var(--theme-text-muted)] opacity-40">{item.label}</span>
                                        <span style={{ color: item.color }}>{item.value}</span>
                                    </div>
                                    <div className="h-2.5 w-full bg-[var(--theme-bg-alt)] rounded-full overflow-hidden shadow-inner border-2 border-[var(--theme-border)] p-0.5">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: `${item.progress}%` }}
                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                            style={{ backgroundColor: item.color }}
                                            className="h-full rounded-full shadow-[0_0_15px_rgba(0,0,0,0.2)]"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <FiTerminal size={300} className="absolute bottom-[-100px] left-[-100px] opacity-[0.015] text-[var(--theme-text)] pointer-events-none group-hover/tele:rotate-45 transition-transform duration-[20s]" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
