import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    FiUser, FiShield, FiBell, FiLock, 
    FiChevronRight, FiLogOut, FiSettings, FiActivity,
    FiEye, FiEyeOff, FiHash, FiZap, FiCheck, FiSave, FiAlertTriangle, FiPlus, FiArrowRight, FiCpu, FiTerminal
} from 'react-icons/fi';
import { useAuth } from '@/app/providers/AuthProvider';
import { useTheme } from '@/app/providers/ThemeProvider';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/shared/components/Navbar';
import Footer from '@/shared/components/Footer';
import { Helmet } from 'react-helmet-async';

export default function SettingsHome() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const [activeTab, setActiveTab] = useState('profile');
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => setIsSaving(false), 1500);
    };

    const TABS = [
        { id: 'profile', label: 'Identity Facade', icon: FiUser },
        { id: 'security', label: 'Trust & Security', icon: FiLock },
        { id: 'notifications', label: 'Protocol Config', icon: FiBell },
        { id: 'preferences', label: 'System Prefs', icon: FiSettings },
    ];

    return (
        <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] font-body selection:bg-[var(--theme-primary)]/30">
            <Helmet><title>Settings Hub | GzoneSphere</title></Helmet>
            <Navbar />
            
            {/* Cinematic Background Artifacts */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[150px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[150px] rounded-full" />
            </div>

            <main className="max-w-[1400px] mx-auto px-8 lg:px-16 py-32 space-y-24 relative z-10">
                {/* ── HEADER ── */}
                <header className="flex flex-col xl:flex-row xl:items-end justify-between gap-12">
                    <div className="space-y-8">
                        <div className="flex items-center gap-5">
                            <div className="w-14 h-14 bg-[var(--theme-primary)] rounded-[1.5rem] flex items-center justify-center text-white shadow-3xl shadow-[var(--theme-primary)]/30 group">
                                <FiSettings size={28} className="group-hover:rotate-180 transition-transform duration-[2s]" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-primary)] italic">Protocol v4.08_STABLE</span>
                                <span className="text-[10px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] opacity-30 italic leading-none mt-1">Unified System Orchestrator</span>
                            </div>
                        </div>
                        <h1 className="text-7xl md:text-8xl font-black uppercase tracking-tighter italic leading-[0.85] text-[var(--theme-text)]">Settings <br/><span className="text-transparent text-stroke-thin-white opacity-20">COMMAND</span></h1>
                    </div>

                    <div className="bg-[var(--theme-card)] p-8 rounded-[3.5rem] border border-[var(--theme-border)] flex items-center gap-8 shadow-2xl relative overflow-hidden group">
                        <div className="w-20 h-20 bg-[var(--theme-text)] rounded-2xl flex items-center justify-center text-3xl font-black text-[var(--theme-bg)] italic shadow-inner group-hover:scale-110 transition-transform duration-700">
                            {user?.username?.[0]?.toUpperCase() || 'O'}
                        </div>
                        <div className="pr-10 space-y-1">
                            <h2 className="text-3xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] leading-none">@{user?.username || 'USER'}</h2>
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-[var(--status-success)] rounded-full shadow-[0_0_8px_rgba(var(--status-success-rgb),0.5)] animate-pulse" />
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] italic opacity-40">MASTER NODE VERIFIED</p>
                            </div>
                        </div>
                        <FiActivity className="absolute bottom-[-30px] right-[-30px] opacity-[0.03] text-[var(--theme-primary)] -rotate-12 group-hover:rotate-0 transition-transform duration-1000" size={120} />
                    </div>
                </header>

                {/* ── TACTICAL LAYOUT ── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                    
                    {/* LEFT RAIL: CONTEXT COMMANDS (4/12) */}
                    <aside className="lg:col-span-4 space-y-12">
                        {/* TAB NAVIGATION */}
                        <nav className="flex flex-col gap-4 bg-[var(--theme-card)] p-4 rounded-[3.5rem] border border-[var(--theme-border)] shadow-sm">
                            <p className="text-[10px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] p-4 opacity-30 italic leading-none mb-2">DOMAIN_CONTROLS</p>
                            {TABS.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center gap-6 px-8 py-5 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.3em] transition-all italic border-2 ${
                                        activeTab === tab.id 
                                        ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] border-transparent shadow-2xl scale-[1.02]' 
                                        : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] border-transparent hover:bg-[var(--theme-bg-alt)]'
                                    }`}
                                >
                                    <tab.icon size={18} strokeWidth={3} />
                                    {tab.label}
                                </button>
                            ))}
                        </nav>

                        <div className="p-12 bg-[var(--theme-primary)] text-white rounded-[4rem] shadow-4xl shadow-[var(--theme-primary)]/30 relative overflow-hidden group cursor-pointer hover:scale-[1.02] transition-all duration-700">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] -mr-32 -mt-32 group-hover:scale-150 transition-transform duration-[5s]" />
                            <FiShield size={40} className="relative z-10 mb-8" strokeWidth={3} />
                            <h2 className="text-4xl font-black uppercase tracking-tighter italic leading-[0.9] mb-6 relative z-10">BIOMETRIC <br /> TRUTH.</h2>
                            <p className="text-[13px] font-bold leading-relaxed opacity-70 mb-10 max-w-[280px] relative z-10 italic uppercase tracking-wider">Control how your identity shards are verified across the sphere.</p>
                            <button className="w-full py-5 bg-white text-[var(--theme-primary)] rounded-3xl text-[10px] font-black uppercase tracking-[0.4em] hover:bg-black hover:text-white transition-all shadow-xl relative z-10 italic">REVIEW PROTOCOLS</button>
                        </div>

                        <div className="p-12 bg-[var(--theme-bg-alt)] border-2 border-[var(--status-error)]/10 rounded-[4rem] group hover:border-[var(--status-error)]/30 transition-all shadow-inner relative overflow-hidden">
                            <div className="flex items-center gap-4 mb-4">
                                <FiLogOut size={24} className="text-[var(--status-error)]" strokeWidth={3} />
                                <h3 className="text-[12px] font-black uppercase tracking-[0.4em] text-[var(--status-error)] italic leading-none">CRITICAL_ACTION</h3>
                            </div>
                            <p className="text-[11px] font-bold text-[var(--theme-text-muted)] italic leading-relaxed mb-8 uppercase tracking-widest opacity-50">INITIALIZE IMMEDIATE SESSION TERMINAL. THIS WILL ENCRYPT ALL ACTIVE SHARDS.</p>
                            <button 
                                onClick={logout}
                                className="w-full py-6 bg-[var(--status-error)] text-white rounded-3xl text-[11px] font-black uppercase tracking-[0.5em] shadow-3xl shadow-[var(--status-error)]/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-4 italic"
                            >
                                SHUTDOWN SESSION
                            </button>
                            <FiTerminal size={120} className="absolute bottom-[-40px] right-[-40px] opacity-[0.02] text-[var(--status-error)] group-hover:rotate-12 transition-transform duration-1000" />
                        </div>
                    </aside>

                    {/* RIGHT RAIL: SYSTEM PARAMETERS (8/12) */}
                    <div className="lg:col-span-8">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 40 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -40 }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                                className="bg-[var(--theme-card)] rounded-[5rem] border border-[var(--theme-border)] p-12 lg:p-20 shadow-sm space-y-16 relative overflow-hidden"
                            >
                                {activeTab === 'profile' && (
                                    <div className="space-y-16">
                                        <div className="flex items-center justify-between border-b-2 border-[var(--theme-border)]/50 pb-12 border-dashed">
                                            <div className="space-y-3">
                                                <h3 className="text-4xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] leading-none">Identity Facade</h3>
                                                <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] opacity-50 italic">CONFIGURE_VISUAL_TELEMETRY</p>
                                            </div>
                                            <FiUser className="text-[var(--theme-primary)] text-7xl opacity-05" />
                                        </div>

                                        <div className="space-y-12">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between p-10 bg-[var(--theme-bg-alt)] rounded-[3rem] border border-[var(--theme-border)] shadow-inner group/item hover:bg-[var(--theme-card)] transition-all">
                                                <div className="space-y-2">
                                                    <p className="text-lg font-black uppercase tracking-tight italic text-[var(--theme-text)]">Master Alias</p>
                                                    <p className="text-[10px] font-black text-[var(--theme-text-muted)] uppercase tracking-widest italic opacity-40">CAN BE RE-ENCODED EVERY 30 CYCLES</p>
                                                </div>
                                                <div className="mt-6 md:mt-0 px-8 py-3 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl text-[var(--theme-primary)] font-black italic uppercase tracking-widest group-hover/item:border-[var(--theme-primary)]/30 transition-all">
                                                    @{user?.username || 'user'}
                                                </div>
                                            </div>

                                            <div className="flex flex-col md:flex-row md:items-center justify-between p-10 bg-[var(--theme-bg-alt)] rounded-[3rem] border border-[var(--theme-border)] shadow-inner group/item hover:bg-[var(--theme-card)] transition-all">
                                                <div className="space-y-2">
                                                    <p className="text-lg font-black uppercase tracking-tight italic text-[var(--theme-text)]">Stealth Protocol</p>
                                                    <p className="text-[10px] font-black text-[var(--theme-text-muted)] uppercase tracking-widest italic opacity-40">ENCRYPT ACTIVE SHARDS FROM GLOBAL DISCOVERY</p>
                                                </div>
                                                <button className="mt-6 md:mt-0 w-16 h-10 bg-[var(--theme-primary)] p-1.5 rounded-full transition-all relative shadow-2xl shadow-[var(--theme-primary)]/20">
                                                    <div className="w-7 h-7 bg-white rounded-full shadow-lg translate-x-6" />
                                                </button>
                                            </div>

                                            <div className="space-y-8">
                                                <div className="flex items-center gap-4 px-4">
                                                    <FiHash className="text-[var(--theme-primary)]" />
                                                    <p className="text-[11px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] opacity-30 italic leading-none">VISIBILITY_PRESETS</p>
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                                    {['GLOBAL ACCESS', 'VERIFIED NODES', 'PRIVATE HUB'].map(opt => (
                                                        <button key={opt} className={`py-6 rounded-3xl text-[10px] font-black uppercase tracking-widest transition-all italic border-2 ${opt === 'GLOBAL ACCESS' ? 'bg-[var(--theme-primary)] text-white border-transparent shadow-4xl shadow-[var(--theme-primary)]/30' : 'bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] border-[var(--theme-border)] hover:border-[var(--theme-primary)]/30 hover:bg-[var(--theme-card)]'}`}>
                                                            {opt}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'security' && (
                                    <div className="space-y-16">
                                        <div className="flex items-center justify-between border-b-2 border-[var(--theme-border)]/50 pb-12 border-dashed">
                                            <div className="space-y-3">
                                                <h3 className="text-4xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] leading-none">Trust Architecture</h3>
                                                <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] opacity-50 italic">IDENTITY_ENCRYPTION_LAYERS</p>
                                            </div>
                                            <FiLock className="text-[var(--theme-primary)] text-7xl opacity-05" />
                                        </div>

                                        <div className="grid grid-cols-1 gap-8">
                                            <button className="w-full flex items-center justify-between p-10 bg-[var(--theme-bg-alt)] rounded-[3rem] border-2 border-[var(--theme-border)] shadow-inner hover:bg-[var(--theme-card)] hover:border-[var(--theme-primary)]/30 transition-all group/opt">
                                                <div className="flex items-center gap-8">
                                                    <div className="w-16 h-16 bg-[var(--theme-card)] rounded-2xl flex items-center justify-center text-[var(--theme-primary)] border border-[var(--theme-border)] shadow-sm group-hover/opt:rotate-12 transition-transform duration-500">
                                                        <FiLock size={28} strokeWidth={2.5} />
                                                    </div>
                                                    <div className="text-left space-y-2">
                                                        <p className="text-xl font-black uppercase tracking-tight italic text-[var(--theme-text)]">Pulse Verification (MFA)</p>
                                                        <p className="text-[10px] font-black text-[var(--status-success)] uppercase tracking-widest italic animate-pulse">OPTIMAL_SYNC - SECURED</p>
                                                    </div>
                                                </div>
                                                <FiChevronRight size={24} className="text-[var(--theme-text-muted)] group-hover/opt:translate-x-4 transition-all" />
                                            </button>

                                            <button className="w-full flex items-center justify-between p-10 bg-[var(--theme-bg-alt)] rounded-[3rem] border-2 border-[var(--theme-border)] shadow-inner hover:bg-[var(--theme-card)] hover:border-[var(--theme-primary)]/30 transition-all group/opt">
                                                <div className="flex items-center gap-8">
                                                    <div className="w-16 h-16 bg-[var(--theme-card)] rounded-2xl flex items-center justify-center text-[var(--theme-text-muted)] border border-[var(--theme-border)] shadow-sm group-hover/opt:rotate-12 transition-transform duration-500">
                                                        <FiShield size={28} strokeWidth={2.5} />
                                                    </div>
                                                    <div className="text-left space-y-2">
                                                        <p className="text-xl font-black uppercase tracking-tight italic text-[var(--theme-text)]">Recovery Cipher Key</p>
                                                        <p className="text-[10px] font-black text-[var(--theme-text-muted)] uppercase tracking-widest italic opacity-30 leading-none mt-1">NO_BACKUP_DETECTED</p>
                                                    </div>
                                                </div>
                                                <div className="p-3 bg-[var(--theme-primary)] text-white rounded-xl shadow-xl hover:rotate-90 transition-transform">
                                                    <FiPlus size={20} strokeWidth={4} />
                                                </div>
                                            </button>
                                        </div>

                                        <div className="p-10 bg-[var(--status-warning)]/5 rounded-[3.5rem] border border-[var(--status-warning)]/20 flex items-start gap-8 relative overflow-hidden group/warn">
                                            <FiAlertTriangle className="text-[var(--status-warning)] text-4xl mt-1 shrink-0 animate-pulse relative z-10" />
                                            <div className="relative z-10 space-y-3">
                                                <h4 className="text-[12px] font-black uppercase tracking-[0.3em] text-[var(--status-warning)] italic leading-none">PROTOCOL_LOCK_NOTIFICATION</h4>
                                                <p className="text-[12px] font-bold text-[var(--status-warning)] italic leading-relaxed uppercase tracking-wider opacity-60">ONCE A SKILL SHARD HAS BEEN VERIFIED VIA TRUTH PROTOCOL, THE ASSOCIATED FACADE CANNOT BE TERMINATED WITHOUT MANUAL DAO OVERRIDE.</p>
                                            </div>
                                            <FiArrowRight size={150} className="absolute bottom-[-60px] right-[-60px] opacity-[0.03] text-[var(--status-warning)] group-hover:translate-x-4 transition-transform duration-1000" />
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'preferences' && (
                                    <div className="space-y-16">
                                        <div className="flex items-center justify-between border-b-2 border-[var(--theme-border)]/50 pb-12 border-dashed">
                                            <div className="space-y-3">
                                                <h3 className="text-4xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] leading-none">System Engine</h3>
                                                <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] opacity-50 italic">INTERFACE_OPTIMIZATION_V2</p>
                                            </div>
                                            <FiSettings className="text-[var(--theme-primary)] text-7xl opacity-05" />
                                        </div>

                                        <div className="space-y-12">
                                             <div className="flex flex-col md:flex-row md:items-center justify-between p-10 bg-[var(--theme-bg-alt)] rounded-[3rem] border border-[var(--theme-border)] shadow-inner group/item hover:bg-[var(--theme-card)] transition-all">
                                                <div className="space-y-2">
                                                    <p className="text-lg font-black uppercase tracking-tight italic text-[var(--theme-text)]">Chroma Theme</p>
                                                    <p className="text-[10px] font-black text-[var(--theme-text-muted)] uppercase tracking-widest italic opacity-40">DYNAMIC ADAPTIVE VISUAL ENGINE</p>
                                                </div>
                                                <button 
                                                    onClick={toggleTheme}
                                                    className="mt-6 md:mt-0 px-10 py-5 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.4em] hover:bg-[var(--theme-primary)] hover:text-white transition-all shadow-3xl shadow-black/10 italic flex items-center gap-4 group/btn"
                                                >
                                                    ENCODE_{theme === 'dark' ? 'LIGHT' : 'DARK'}_MODE <FiZap className="group-hover/btn:rotate-12 transition-transform" />
                                                </button>
                                            </div>

                                            <div className="flex flex-col md:flex-row md:items-center justify-between p-10 bg-[var(--theme-bg-alt)] rounded-[3rem] border border-[var(--theme-border)] shadow-inner group/item hover:bg-[var(--theme-card)] transition-all">
                                                <div className="space-y-2">
                                                    <p className="text-lg font-black uppercase tracking-tight italic text-[var(--theme-text)]">Animation Frequency</p>
                                                    <p className="text-[10px] font-black text-[var(--theme-text-muted)] uppercase tracking-widest italic opacity-40">MOTION REDUCTION & PERFORMANCE TUNING</p>
                                                </div>
                                                <select className="mt-6 md:mt-0 bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-2xl px-6 py-4 text-[11px] font-black uppercase tracking-widest outline-none focus:border-[var(--theme-primary)]/40 italic cursor-pointer shadow-sm">
                                                    <option>HYPER_IMMERSION</option>
                                                    <option>BALANCED_SYNC</option>
                                                    <option>PERFORMANCE_MODE</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="pt-12 border-t-2 border-[var(--theme-border)]/50 border-dashed flex flex-col md:flex-row items-center justify-between gap-8">
                                    <div className="flex items-center gap-4">
                                        <div className="w-1.5 h-1.5 bg-[var(--status-success)] rounded-full animate-pulse" />
                                        <p className="text-[9px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] italic opacity-40">CLOUD_PERSISTENCE_ENABLED</p>
                                    </div>
                                    <button 
                                        onClick={handleSave}
                                        disabled={isSaving}
                                        className={`w-full md:w-auto flex items-center justify-center gap-6 px-16 py-7 rounded-[2.5rem] text-[12px] font-black uppercase tracking-[0.5em] transition-all italic shadow-4xl ${isSaving ? 'bg-[var(--status-success)] text-white shadow-[var(--status-success)]/30' : 'bg-[var(--theme-primary)] text-white hover:bg-[var(--theme-text)] hover:shadow-black/20 hover:scale-105 active:scale-95'}`}
                                    >
                                        {isSaving ? (
                                            <><FiCheck size={20} strokeWidth={4} /> PARAMS_ENCODED</>
                                        ) : (
                                            <><FiSave size={20} /> SYNC_COMMANDS</>
                                        )}
                                    </button>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
