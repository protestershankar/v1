import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiAlertTriangle, FiChevronLeft, FiCheck, FiTrash2, FiUser, FiGlobe, FiShield, FiCpu, FiZap, FiTarget, FiTerminal } from 'react-icons/fi';
import { useAuth } from '@/app/providers/AuthProvider';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/shared/components/Navbar';
import Footer from '@/shared/components/Footer';
import { Helmet } from 'react-helmet-async';

export default function AccountSettings() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [isSaving, setIsSaving] = useState(false);

    const handleUpdate = () => {
        setIsSaving(true);
        setTimeout(() => setIsSaving(false), 2000);
    };

    return (
        <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] font-body selection:bg-[var(--theme-primary)]/30 pb-32">
            <Helmet><title>Account Configuration | GzoneSphere</title></Helmet>
            <Navbar />
            
            {/* Cinematic Background Artifacts */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[var(--theme-primary)]/5 blur-[120px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[var(--status-error)]/5 blur-[120px] rounded-full" />
            </div>

            <main className="max-w-[1200px] mx-auto px-8 pt-32 space-y-20 relative z-10">
                {/* ── BREADCRUMB + HEADER ── */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
                     <div className="flex items-center gap-8">
                        <button 
                            onClick={() => navigate('/settings')} 
                            className="w-14 h-14 rounded-2xl bg-[var(--theme-card)] border-2 border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/30 transition-all shadow-sm group"
                        >
                            <FiChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <div>
                            <div className="flex items-center gap-4 mb-3">
                                <div className="w-1.5 h-4 bg-[var(--theme-primary)] rounded-full animate-pulse" />
                                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-primary)] italic leading-none">System_Protocol v4.08</span>
                            </div>
                            <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter italic leading-none text-[var(--theme-text)]">Account <br/><span className="text-[var(--theme-text-muted)] opacity-20">Configuration</span></h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-6 px-10 py-4 bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[2rem] shadow-sm italic group">
                        <FiCpu className="text-[var(--theme-primary)] group-hover:rotate-12 transition-transform" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)]">NODE_ACCESS: STABLE</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-12">
                    
                    {/* Master Identity Shard */}
                    <div className="bg-[var(--theme-card)] rounded-[4rem] border-2 border-[var(--theme-border)] p-12 lg:p-16 space-y-12 relative overflow-hidden group shadow-sm hover:shadow-4xl transition-all duration-700">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b-2 border-dashed border-[var(--theme-border)] pb-12 relative z-10">
                            <div className="flex items-center gap-8">
                                <div className="w-20 h-20 bg-[var(--theme-primary)]/10 rounded-[2rem] flex items-center justify-center text-[var(--theme-primary)] border-2 border-[var(--theme-primary)]/20 shadow-inner group-hover:rotate-6 transition-transform">
                                    <FiMail size={32} strokeWidth={2.5} />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] leading-none">Transmission Hub</h3>
                                    <p className="text-[11px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-40 italic leading-none">PRIMARY_USER_CHANNEL</p>
                                </div>
                            </div>
                            <AnimatePresence>
                                {isSaving && (
                                    <motion.div 
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="flex items-center gap-4 px-8 py-3 bg-[var(--status-success)] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest italic shadow-xl shadow-[var(--status-success)]/30"
                                    >
                                        <FiZap className="animate-pulse" /> SYNCHRONIZING_CORE...
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="space-y-12 relative z-10">
                            <div className="space-y-5">
                                <label className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] ml-6 italic leading-none">ENCODED_ADDRESS</label>
                                <div className="relative group/input">
                                    <input
                                        type="email"
                                        defaultValue={user?.email || 'nexus_user@gzonesphere.com'}
                                        className="w-full px-12 py-7 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-[2.5rem] text-[15px] font-black text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-primary)]/40 hover:border-[var(--theme-primary)]/20 transition-all shadow-inner italic"
                                    />
                                    <div className="absolute right-6 top-1/2 -translate-y-1/2">
                                        <button 
                                            onClick={handleUpdate}
                                            className="px-10 py-4 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-3xl text-[11px] font-black uppercase tracking-[0.4em] hover:bg-[var(--theme-primary)] hover:text-white transition-all shadow-xl italic active:scale-95"
                                        >
                                            UPDATE_SHARD
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="p-10 bg-[var(--theme-primary)]/[0.03] rounded-[3.5rem] border-2 border-dashed border-[var(--theme-primary)]/20 space-y-6 relative overflow-hidden group/alert">
                                <div className="flex items-center gap-5 relative z-10">
                                    <div className="w-12 h-12 bg-[var(--theme-card)] rounded-2xl flex items-center justify-center text-[var(--theme-primary)] border border-[var(--theme-border)] shadow-sm">
                                        <FiShield size={24} strokeWidth={2.5} />
                                    </div>
                                    <h4 className="text-[12px] font-black uppercase italic tracking-[0.4em] text-[var(--theme-primary)] leading-none">IDENTITY_PROTECTION_V2</h4>
                                </div>
                                <p className="text-[12px] text-[var(--theme-text-muted)] italic leading-relaxed uppercase tracking-widest opacity-60 font-bold relative z-10 max-w-4xl">
                                    TRANSMISSION_PROTOCOL_OVERRIDE WILL TRIGGER A MANDATORY SECURITY COOLDOWN OF 72 SYSTEM CYCLES. <br /> ALL DOMAIN SHARDS REMAIN OPERATIONAL UNDER LEGACY HEADERS.
                                </p>
                                <FiTarget size={150} className="absolute bottom-[-40px] right-[-40px] opacity-[0.03] text-[var(--theme-primary)] group-hover/alert:scale-110 transition-transform duration-[5s]" />
                            </div>
                        </div>

                        <FiGlobe className="absolute top-[-50px] right-[-50px] w-96 h-96 text-[var(--theme-primary)] opacity-[0.02] group-hover:rotate-90 transition-transform duration-[15s] pointer-events-none" />
                    </div>

                    {/* Connected Protocols */}
                    <div className="bg-[var(--theme-card)] rounded-[4rem] border-2 border-[var(--theme-border)] p-12 lg:p-16 space-y-12 shadow-sm">
                        <div className="flex flex-col items-center space-y-4">
                            <p className="text-[11px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic opacity-40 leading-none">EXTERNAL_IDENTITY_BRIDGES</p>
                            <div className="w-24 h-1 bg-[var(--theme-border)] rounded-full" />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {[
                                { name: 'Google Nexus Cloud', status: 'ACTIVE_BRIDGE', active: true, color: 'var(--status-error)' },
                                { name: 'Discord Command Nexus', status: 'SHARD_OFFLINE', active: false, color: '#7289da' },
                            ].map((proto, i) => (
                                <div key={i} className={`p-10 rounded-[3rem] border-2 transition-all flex items-center justify-between group/bridge ${proto.active ? 'bg-[var(--theme-bg-alt)] border-[var(--theme-primary)]/40 shadow-inner' : 'bg-transparent border-[var(--theme-border)] border-dashed opacity-50 hover:opacity-100 hover:bg-[var(--theme-bg-alt)] cursor-pointer'}`}>
                                    <div className="flex items-center gap-6">
                                        <div className="w-16 h-16 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] flex items-center justify-center text-2xl font-black italic shadow-sm group-hover/bridge:rotate-12 transition-transform" style={{ color: proto.color }}>
                                            {proto.name[0]}
                                        </div>
                                        <div className="space-y-2">
                                            <p className="text-lg font-black uppercase italic text-[var(--theme-text)] leading-none">{proto.name}</p>
                                            <p className={`text-[9px] font-black uppercase tracking-[0.4em] leading-none ${proto.active ? 'text-[var(--theme-primary)]' : 'text-[var(--theme-text-muted)]'}`}>{proto.status}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        {proto.active ? (
                                            <div className="w-10 h-10 bg-[var(--status-success)]/10 border border-[var(--status-success)]/30 rounded-full flex items-center justify-center text-[var(--status-success)] shadow-xl shadow-[var(--status-success)]/10">
                                                <FiCheck size={20} strokeWidth={4} />
                                            </div>
                                        ) : (
                                            <button className="px-6 py-2.5 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-xl text-[9px] font-black uppercase tracking-[0.4em] hover:bg-[var(--theme-primary)] hover:text-white transition-all italic shadow-sm">CONNECT</button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Danger Zone: Protocol Termination */}
                    <div className="bg-[var(--status-error)]/[0.04] rounded-[5rem] border-2 border-[var(--status-error)]/20 p-16 space-y-12 group/danger hover:bg-[var(--status-error)]/[0.06] transition-all relative overflow-hidden shadow-2xl">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 relative z-10">
                            <div className="flex items-center gap-8">
                                <div className="w-20 h-20 bg-[var(--status-error)] text-white rounded-[2rem] flex items-center justify-center shadow-4xl shadow-[var(--status-error)]/30 group-hover/danger:rotate-[-12deg] transition-transform duration-700 border-2 border-white/20">
                                    <FiAlertTriangle size={36} strokeWidth={2.5} />
                                </div>
                                <div className="space-y-3">
                                    <h3 className="text-4xl font-black uppercase tracking-tighter text-[var(--status-error)] italic leading-none">PROTOCOL_FINAL_SHUTDOWN</h3>
                                    <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--status-error)] opacity-50 italic leading-none">IRREVERSIBLE_SYSTEM_TERMINATION</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="relative z-10 border-l-4 border-[var(--status-error)]/30 pl-10 space-y-6">
                            <p className="text-[14px] font-black text-[var(--status-error)] italic leading-relaxed opacity-80 uppercase tracking-widest max-w-5xl">
                                INITIATING ACCOUNT TERMINATION WILL PERMANENTLY PURGE ALL IDENTITY SHARDS, TRUTH_PROTOCOL VERIFICATIONS, AND REPUTATION INDICES FROM THE GZONESPHERE NETWORK GLOBALLY. <br />
                                THIS ACTION CANNOT BE RECOVERED BY DAO GOVERNANCE OR SYSTEM OVERRIDES.
                            </p>
                            <div className="flex flex-wrap gap-10 pt-4">
                                <button className="flex items-center gap-6 px-16 py-8 bg-[var(--status-error)] text-white rounded-[2.5rem] text-[12px] font-black uppercase tracking-[0.5em] hover:scale-105 active:scale-95 transition-all shadow-4xl shadow-[var(--status-error)]/40 italic group/btn">
                                    <FiTrash2 size={24} className="group-hover/btn:rotate-12 transition-transform" /> TERMINATE_GLOBAL_ID
                                </button>
                                <button className="px-16 py-8 bg-transparent border-2 border-[var(--status-error)]/30 text-[var(--status-error)] rounded-[2.5rem] text-[12px] font-black uppercase tracking-[0.5em] hover:bg-[var(--status-error)]/10 transition-all italic">CANCEL_COMMAND</button>
                            </div>
                        </div>

                        <FiTerminal size={400} className="absolute bottom-[-150px] right-[-150px] opacity-[0.02] text-[var(--status-error)] group-hover/danger:rotate-45 transition-transform duration-[15s]" />
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
}
