import React from 'react';
import { 
    FiBarChart2, FiUsers, FiAward, FiDollarSign, 
    FiArrowUpRight, FiArrowDownRight, FiZap, FiActivity, FiGlobe, FiTarget, FiHash, FiTerminal, FiCpu, FiTrendingUp
} from 'react-icons/fi';
import { 
    AreaChart, Area, XAxis, YAxis, CartesianGrid, 
    Tooltip, ResponsiveContainer, BarChart, Bar 
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_DATA = [
    { name: 'Jan', users: 400, revenue: 2400 },
    { name: 'Feb', users: 1200, revenue: 5600 },
    { name: 'Mar', users: 2000, revenue: 10400 },
    { name: 'Apr', users: 3100, revenue: 12000 },
    { name: 'May', users: 4800, revenue: 18000 },
];

export default function Analytics() {
    return (
        <div className="space-y-16 pb-32 relative min-h-screen">
            {/* Cinematic Backdrop */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-[80%] h-[80%] bg-[var(--theme-primary)]/5 blur-[180px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[80%] h-[80%] bg-[var(--theme-secondary)]/5 blur-[180px] rounded-full" />
            </div>

            {/* Header: Analytics Nexus */}
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-12 relative z-10 px-2">
                <div className="space-y-8">
                    <div className="flex items-center gap-6 group">
                        <div className="w-16 h-1 bg-[var(--theme-primary)] rounded-full animate-pulse-slow shadow-[0_0_10px_rgba(var(--theme-primary-rgb),0.5)]" />
                        <span className="text-[12px] font-black uppercase tracking-[0.8em] text-[var(--theme-primary)] italic leading-none opacity-80">NEURAL_DECK_v4 // OPTIMAL</span>
                    </div>
                    <h1 className="text-7xl md:text-8xl font-black uppercase tracking-tighter italic leading-[0.8] text-[var(--theme-text)]">Network <br/><span className="text-transparent text-stroke-thin opacity-20">ANALYTICS_v4</span></h1>
                </div>

                <div className="bg-[var(--theme-card)]/80 backdrop-blur-3xl p-8 rounded-[3rem] border-2 border-[var(--theme-border)] shadow-4xl flex items-center gap-10 relative overflow-hidden group">
                    <div className="flex items-center gap-6 px-8 py-3 bg-[var(--status-success-soft)] text-[var(--status-success)] rounded-full text-[11px] font-black uppercase italic border-2 border-[var(--status-success)]/10 shadow-inner group-hover/btn:scale-105 transition-transform duration-500">
                        <div className="w-3 h-3 bg-[var(--status-success)] rounded-full animate-pulse shadow-[0_0_15px_rgba(var(--status-success-rgb),0.6)]" />
                        LIVE_SYNC_STABLE
                    </div>
                    <div className="w-[2px] h-10 bg-gradient-to-b from-transparent via-[var(--theme-border)] to-transparent" />
                    <span className="text-[12px] font-black uppercase italic text-[var(--theme-text-muted)] opacity-30 tracking-widest tabular-nums leading-none">V4.08_ALPHA_ORCHESTRATOR</span>
                </div>
            </header>

            {/* Core Telemetry Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                <StatCard icon={<FiUsers />} label="INTEGRATED_IDENTITIES" value="12,482" trend="+12.4" up color="var(--theme-primary)" delay={0.1} />
                <StatCard icon={<FiAward />} label="DOMAIN_OPERATION_SHARDS" value="158" trend="+4.2" up color="var(--theme-secondary)" delay={0.2} />
                <StatCard icon={<FiDollarSign />} label="REVENUE_BYTESTREAM" value="₹1.42M" trend="-2.1" color="var(--status-error)" delay={0.3} />
                <StatCard icon={<FiZap />} label="NEXUS_SYNC_RATIO" value="99.98%" trend="+0.01" up color="var(--status-success)" delay={0.4} />
            </div>

            {/* Projection Matrices */}
            <div className="grid xl:grid-cols-2 gap-12 relative z-10">
                <ChartContainer title="IDENTITY_EXPANSION_CURVE" subtitle="SHARDS GENERATED ACROSS GLOBAL CLUSTERS">
                    <div className="h-[400px] w-full relative z-10">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={MOCK_DATA}>
                                <defs>
                                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--theme-primary)" stopOpacity={0.4}/>
                                        <stop offset="95%" stopColor="var(--theme-primary)" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="var(--theme-border)" opacity={0.3} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: 'var(--theme-text-muted)', textTransform: 'uppercase', fontStyle: 'italic', opacity: 0.5 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: 'var(--theme-text-muted)', fontStyle: 'italic', opacity: 0.5 }} />
                                <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'var(--theme-primary)', strokeWidth: 2, strokeDasharray: '5 5' }} />
                                <Area type="monotone" dataKey="users" stroke="var(--theme-primary)" strokeWidth={6} fillOpacity={1} fill="url(#colorUsers)" animationDuration={2000} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </ChartContainer>

                <ChartContainer title="REVENUE_TRANSMISSION_PIPELINE" subtitle="PLATFORM CONTRIBUTION & SHARD TRANSACTIONS">
                    <div className="h-[400px] w-full relative z-10">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={MOCK_DATA}>
                                <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="var(--theme-border)" opacity={0.3} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: 'var(--theme-text-muted)', textTransform: 'uppercase', fontStyle: 'italic', opacity: 0.5 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: 'var(--theme-text-muted)', fontStyle: 'italic', opacity: 0.5 }} />
                                <Tooltip cursor={{ fill: 'var(--theme-bg-alt)', opacity: 0.5 }} content={<CustomTooltip />} />
                                <Bar dataKey="revenue" fill="var(--theme-primary)" radius={[15, 15, 0, 0]} barSize={40} animationDuration={2500} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </ChartContainer>
            </div>

            {/* Tactical Feed */}
            <section className="space-y-12 relative z-10">
                 <div className="flex items-center gap-6 px-4">
                     <FiTrendingUp className="text-[var(--theme-primary)] animate-pulse" size={24} strokeWidth={3} />
                     <h3 className="text-[12px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic leading-none opacity-40">STRATEGIC_EVENT_STREAMLOG</h3>
                 </div>
                 <div className="bg-[var(--theme-card)]/80 backdrop-blur-3xl border-2 border-[var(--theme-border)] rounded-[4rem] overflow-hidden shadow-4xl relative group">
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--theme-primary)]/20 to-transparent pointer-events-none" />
                    {[1, 2, 3].map((i, idx) => (
                        <div key={i} className="px-16 py-10 flex items-center justify-between border-b-2 border-dashed border-[var(--theme-border)]/50 last:border-none hover:bg-[var(--theme-bg-alt)]/50 transition-all group/row cursor-crosshair">
                            <div className="flex items-center gap-10">
                                <div className="w-16 h-16 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-[1.5rem] flex items-center justify-center shadow-4xl group-hover/row:scale-110 group-hover/row:rotate-6 transition-all border-4 border-white/5 relative overflow-hidden">
                                    <FiCpu size={28} strokeWidth={2.5} className="relative z-10" />
                                    <div className="absolute inset-0 bg-gradient-to-tr from-[var(--theme-primary)]/20 to-transparent" />
                                </div>
                                <div className="space-y-3">
                                    <h4 className="text-2xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] group-hover/row:text-[var(--theme-primary)] transition-colors leading-none">SIGNATURE_BREACH_V4: #{idx * 412 + 1024}</h4>
                                    <p className="text-[10px] text-[var(--theme-text-muted)] font-black uppercase tracking-[0.3em] opacity-30 italic leading-none flex items-center gap-4">
                                        <span className="text-[var(--theme-primary)]">ORIGIN:</span> US_EAST_CLUSTER_v4 <FiHash className="opacity-20" /> <span className="text-[var(--theme-primary)]">STAMP:</span> 14:02:44_MS
                                    </p>
                                </div>
                            </div>
                            <span className="text-[11px] font-black uppercase tracking-[0.4em] bg-[var(--status-error)] text-white px-8 py-3 rounded-full shadow-4xl shadow-[var(--status-error)]/30 italic group-hover/row:scale-110 active:scale-95 transition-all border-4 border-white/5">CRITICAL_ACTION_REQUIRED</span>
                        </div>
                    ))}
                    <FiTerminal size={400} className="absolute bottom-[-100px] left-[-100px] text-[var(--theme-text)] opacity-[0.015] -rotate-12 pointer-events-none group-hover:rotate-0 transition-transform duration-[15s]" />
                 </div>
            </section>
        </div>
    );
}

function StatCard({ icon, label, value, trend, up, color, delay = 0 }) {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="p-12 bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[4.5rem] shadow-sm hover:shadow-4xl hover:border-[var(--theme-primary)]/40 hover:-translate-y-2 transition-all group overflow-hidden relative backdrop-blur-3xl"
        >
            <div className={`absolute top-0 right-0 w-32 h-32 opacity-[0.03] -mr-10 -mt-10 rounded-full blur-[60px] group-hover:scale-150 transition-transform duration-[5s] pointer-events-none`} style={{ backgroundColor: color }} />
            <div className="flex items-center justify-between mb-10 relative z-10">
                <div className="w-18 h-18 bg-[var(--theme-bg-alt)]/50 border-2 border-[var(--theme-border)] rounded-[1.8rem] flex items-center justify-center text-[var(--theme-text-muted)] group-hover:bg-[var(--theme-primary)] group-hover:text-white group-hover:rotate-12 transition-all duration-700 shadow-inner group-hover:shadow-4xl group-hover:border-white/20">
                    {React.cloneElement(icon, { size: 30, strokeWidth: 2.5 })}
                </div>
                <div className={`flex items-center gap-2 px-5 py-2 rounded-full text-[11px] font-black italic border-2 shadow-inner tabular-nums ${up ? 'text-[var(--status-success)] bg-[var(--status-success-soft)] border-[var(--status-success)]/10' : 'text-[var(--status-error)] bg-[var(--status-error-soft)] border-[var(--status-error)]/10'}`}>
                    {up ? <FiArrowUpRight strokeWidth={4} /> : <FiArrowDownRight strokeWidth={4} />} {trend}%
                </div>
            </div>
            <div className="space-y-3 relative z-10">
                <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic opacity-30 leading-none ml-1">{label}</p>
                <h3 className="text-5xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] leading-none group-hover:text-[var(--theme-primary)] transition-colors">{value}</h3>
            </div>
            <FiActivity size={100} className="absolute bottom-[-20px] left-[-20px] text-[var(--theme-text)] opacity-[0.015] pointer-events-none group-hover:rotate-45 transition-transform duration-[10s]" />
        </motion.div>
    );
}

function ChartContainer({ title, subtitle, children }) {
    return (
        <div className="p-16 bg-[var(--theme-card)]/80 backdrop-blur-3xl border-2 border-[var(--theme-border)] rounded-[5rem] shadow-4xl space-y-16 relative overflow-hidden group">
            <div className="space-y-4 relative z-10 ml-2">
                <h3 className="text-4xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none group-hover:text-[var(--theme-primary)] transition-colors">{title}</h3>
                <div className="flex items-center gap-6">
                    <p className="text-[11px] text-[var(--theme-text-muted)] font-black uppercase tracking-[0.4em] italic opacity-30 leading-none">{subtitle}</p>
                    <div className="h-px grow bg-gradient-to-r from-[var(--theme-border)] to-transparent opacity-30" />
                </div>
            </div>
            {children}
            <FiHash size={400} className="absolute bottom-[-50px] right-[-50px] text-[var(--theme-text)] opacity-[0.01] -rotate-12 group-hover:rotate-12 transition-transform duration-[20s] pointer-events-none" />
        </div>
    );
}

function CustomTooltip({ active, payload }) {
    if (active && payload && payload.length) {
        return (
            <div className="bg-[var(--theme-text)] text-[var(--theme-bg)] p-8 rounded-[2rem] shadow-[0_40px_80px_-10px_rgba(0,0,0,0.5)] italic border-none relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-1 bg-[var(--theme-primary)]" />
                <p className="text-[11px] font-black uppercase tracking-[0.4em] opacity-40 mb-6 italic leading-none">{payload[0].payload.name.toUpperCase()} RE-SYNC_CYCLE</p>
                <div className="space-y-4">
                    {payload.map((entry, i) => (
                        <div key={i} className="flex items-center justify-between gap-10">
                            <div className="flex items-center gap-4">
                                <div className="w-3 h-3 rounded-full animate-pulse shadow-4xl" style={{ backgroundColor: entry.color || entry.fill || 'var(--theme-primary)' }} />
                                <span className="text-[10px] font-black uppercase tracking-widest opacity-60 italic">{entry.name.toUpperCase()}</span>
                            </div>
                            <span className="text-lg font-black italic tracking-tighter tabular-nums leading-none">
                                {entry.value.toLocaleString()}
                            </span>
                        </div>
                    ))}
                </div>
                <FiZap size={100} className="absolute bottom-[-10px] left-[-10px] text-white opacity-[0.05] -rotate-12 pointer-events-none" />
            </div>
        );
    }
    return null;
}
