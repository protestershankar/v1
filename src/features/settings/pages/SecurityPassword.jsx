import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { 
    FiLock, FiCheck, FiSmartphone, FiMonitor, FiX, 
    FiChevronLeft, FiShield, FiCpu, FiAlertCircle, FiZap, FiTerminal, FiHash, FiActivity, FiTarget
} from 'react-icons/fi';
import { useToast } from '@/shared/components/Toast';
import Navbar from '@/shared/components/Navbar';
import Footer from '@/shared/components/Footer';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_SESSIONS = [
    { id: 's1', device: 'Chrome on Windows 11', location: 'Mumbai, India', last_active: 'Now', current: true, icon: <FiMonitor size={22} /> },
    { id: 's2', device: 'Safari on iPhone 15', location: 'Mumbai, India', last_active: '2 hours ago', current: false, icon: <FiSmartphone size={22} /> },
];

export default function SecurityPassword() {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [twoFA, setTwoFA] = useState(false);
    const [sessions, setSessions] = useState(MOCK_SESSIONS);
    const [passwordForm, setPasswordForm] = useState({ current: '', new_pass: '', confirm: '' });
    const [saving, setSaving] = useState(false);

    const handlePasswordChange = async () => {
        if (!passwordForm.current) { showToast('Current access key required', 'error'); return; }
        if (passwordForm.new_pass !== passwordForm.confirm) { showToast('New keys do not match synchronization', 'error'); return; }
        if (passwordForm.new_pass.length < 8) { showToast('Key must exceed 8 characters', 'error'); return; }
        setSaving(true);
        await new Promise(r => setTimeout(r, 1500));
        setSaving(false);
        setPasswordForm({ current: '', new_pass: '', confirm: '' });
        showToast('Encryption keys updated successfully', 'success');
    };

    const handleToggle2FA = () => {
        const next = !twoFA;
        setTwoFA(next);
        showToast(next ? '2FA Protocol Initialized' : '2FA Deactivated', next ? 'success' : 'info');
    };

    const handleRevokeSession = (id) => {
        setSessions(prev => prev.filter(s => s.id !== id));
        showToast('Session access revoked', 'success');
    };

    const calculateStrength = () => {
        if (!passwordForm.new_pass) return 0;
        let strength = 0;
        if (passwordForm.new_pass.length > 8) strength += 25;
        if (/[A-Z]/.test(passwordForm.new_pass)) strength += 25;
        if (/[0-9]/.test(passwordForm.new_pass)) strength += 25;
        if (/[^a-zA-Z0-9]/.test(passwordForm.new_pass)) strength += 25;
        return strength;
    };

    return (
        <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] font-body selection:bg-[var(--theme-primary)]/30 pb-32">
            <Helmet><title>Security Nexus | GzoneSphere</title></Helmet>
            <Navbar />

            {/* Cinematic Background Artifacts */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-15%] left-[-10%] w-[800px] h-[800px] bg-[var(--theme-primary)]/5 blur-[160px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-[var(--status-error)]/5 blur-[120px] rounded-full" />
            </div>

            <main className="max-w-[1400px] mx-auto px-8 lg:px-16 pt-32 space-y-24 relative z-10">
                {/* ── BREADCRUMB + HEADER ── */}
                <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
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
                                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-primary)] italic leading-none">Security_Nexus v4.2.08_STABLE</span>
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic leading-[0.85] text-[var(--theme-text)]">Trust & <br/><span className="text-[var(--theme-text-muted)] opacity-20">Encryption</span></h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-6 px-10 py-5 bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[2.5rem] shadow-sm italic group">
                        <FiShield size={24} className="text-[var(--theme-primary)] group-hover:rotate-12 transition-transform" strokeWidth={2.5} />
                        <span className="text-[12px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)]">SYSTEM_INTEGRITY: OPTIMAL</span>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* LEFT RAIL: SETTINGS OVERVIEW (4/12) */}
                    <aside className="lg:col-span-4 space-y-12">
                        {/* 2FA Protocol Shard */}
                        <section className="bg-[var(--theme-card)] rounded-[4rem] border-2 border-[var(--theme-border)] p-12 space-y-10 relative overflow-hidden group shadow-sm hover:shadow-4xl transition-all duration-700">
                            <div className="flex flex-col items-center text-center space-y-8 relative z-10">
                                <div className={`w-24 h-24 rounded-[2rem] border-2 flex items-center justify-center transition-all duration-700 p-4 shadow-inner ${twoFA ? 'bg-[var(--theme-primary)]/10 border-[var(--theme-primary)]/40 text-[var(--theme-primary)]' : 'bg-[var(--theme-bg-alt)] border-[var(--theme-border)] text-[var(--theme-text-muted)]'}`}>
                                    <FiSmartphone size={48} strokeWidth={2} className={twoFA ? 'animate-pulse' : ''} />
                                </div>
                                <div className="space-y-3 px-4">
                                    <h2 className="text-2xl font-black uppercase italic tracking-tighter text-[var(--theme-text)] leading-none">2FA PROTOCOL</h2>
                                    <p className="text-[11px] font-black text-[var(--theme-text-muted)] uppercase tracking-[0.4em] italic opacity-40 leading-relaxed">
                                        PROJECT AN ADDITIONAL VERIFICATION LAYER TO YOUR MASTER IDENTITY.
                                    </p>
                                </div>
                                <button
                                    onClick={handleToggle2FA}
                                    className={`relative w-24 h-12 rounded-full transition-all duration-500 p-2 shadow-inner border-2 ${twoFA ? 'bg-[var(--status-success)]/10 border-[var(--status-success)]/40' : 'bg-[var(--theme-bg-alt)] border-[var(--theme-border)]'}`}
                                >
                                    <div className={`w-6 h-6 bg-white rounded-xl shadow-2xl transition-all duration-500 flex items-center justify-center ${twoFA ? 'translate-x-12 rotate-0 bg-[var(--status-success)] text-white' : 'translate-x-0 rotate-45 text-[var(--theme-text-muted)]'}`}>
                                        {twoFA ? <FiCheck size={16} strokeWidth={4} /> : <FiX size={16} strokeWidth={4} />}
                                    </div>
                                </button>
                            </div>
                            
                            <AnimatePresence>
                                {twoFA && (
                                    <motion.div 
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 20 }}
                                        className="relative z-10 p-6 bg-[var(--status-success)]/5 rounded-3xl border border-[var(--status-success)]/20 text-center"
                                    >
                                        <div className="flex items-center justify-center gap-4 text-[var(--status-success)]">
                                            <FiCpu className="animate-spin-slow" size={18} strokeWidth={3} />
                                            <p className="text-[10px] font-black uppercase tracking-[0.5em] italic leading-none">BIO-SYNC_VERIFIED_V2</p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                            <FiTerminal size={300} className="absolute bottom-[-100px] left-[-100px] opacity-[0.02] text-[var(--theme-text)] rotate-[-12deg] pointer-events-none group-hover:rotate-0 transition-transform duration-[10s]" />
                        </section>

                        {/* Critical Warning */}
                        <div className="p-12 bg-[var(--status-warning)]/[0.04] border-2 border-dashed border-[var(--status-warning)]/30 rounded-[4rem] space-y-6 relative overflow-hidden group/warn">
                            <div className="flex items-center gap-5 relative z-10">
                                <FiAlertCircle className="text-[var(--status-warning)] animate-pulse" size={32} strokeWidth={2.5} />
                                <h4 className="text-[12px] font-black uppercase tracking-[0.5em] text-[var(--status-warning)] italic">SECURITY_NOTICE</h4>
                            </div>
                            <p className="text-[11px] font-black text-[var(--status-warning)] italic leading-relaxed uppercase tracking-widest opacity-60 relative z-10">
                                MASTER IDENTITY KEYS SHOULD BE CHANGED EVERY 90 SYSTEM CYCLES. DO NOT REUSE KEYS ACROSS EXTERNAL DOMAINS.
                            </p>
                            <FiTarget size={150} className="absolute inset-0 m-auto opacity-[0.03] text-[var(--status-warning)] group-hover/warn:scale-125 transition-transform duration-[5s] pointer-events-none" />
                        </div>
                    </aside>

                    {/* RIGHT RAIL: FORMS + SESSIONS (8/12) */}
                    <div className="lg:col-span-8 space-y-16">
                        {/* Change Encryption Key Shard */}
                        <section className="bg-[var(--theme-card)] rounded-[5rem] border-2 border-[var(--theme-border)] p-12 lg:p-20 space-y-16 shadow-sm relative overflow-hidden">
                            <div className="flex items-center justify-between border-b-2 border-dashed border-[var(--theme-border)] pb-12">
                                 <div className="flex items-center gap-8">
                                    <div className="w-16 h-16 bg-[var(--theme-primary)]/10 rounded-2xl flex items-center justify-center text-[var(--theme-primary)] border-2 border-[var(--theme-primary)]/20 shadow-inner">
                                        <FiLock size={32} strokeWidth={2.5} />
                                    </div>
                                    <div className="space-y-2">
                                        <h2 className="text-3xl font-black uppercase italic tracking-tighter text-[var(--theme-text)] leading-none">Access Rotation</h2>
                                        <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] opacity-40 italic leading-none">MASTER_IDENTITY_ENCRYPTION</p>
                                    </div>
                                 </div>
                                 <FiCpu className="text-[var(--theme-text-muted)] opacity-10 animate-spin-slow" size={48} />
                            </div>

                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-16">
                                <div className="space-y-10">
                                    <KeyInput label="CURRENT ACCESS KEY" value={passwordForm.current} onChange={v => setPasswordForm(p => ({...p, current: v}))} />
                                    <div className="space-y-8 pt-8 border-t border-[var(--theme-border)]">
                                        <KeyInput label="NEW SHARD KEY" value={passwordForm.new_pass} onChange={v => setPasswordForm(p => ({...p, new_pass: v}))} />
                                        <KeyInput label="CONFIRM SHARD KEY" value={passwordForm.confirm} onChange={v => setPasswordForm(p => ({...p, confirm: v}))} />
                                    </div>
                                </div>

                                <div className="space-y-12 h-full flex flex-col justify-between">
                                    <div className="p-12 bg-[var(--theme-bg-alt)] rounded-[4rem] border-2 border-[var(--theme-border)] space-y-10 shadow-inner relative overflow-hidden group/item">
                                        <div className="flex items-center justify-between relative z-10">
                                            <h4 className="text-[12px] font-black uppercase tracking-[0.5em] italic text-[var(--theme-text-muted)] opacity-60">KEY_STRENGTH_ANALYSIS</h4>
                                            <FiHash className="text-[var(--theme-primary)] animate-pulse" />
                                        </div>
                                        
                                        <div className="space-y-4 relative z-10">
                                            <div className="h-4 bg-[var(--theme-card)] rounded-full overflow-hidden border border-[var(--theme-border)] p-1 shadow-inner">
                                                <motion.div 
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${calculateStrength()}%` }}
                                                    className={`h-full rounded-2xl transition-all duration-1000 ${
                                                        calculateStrength() < 50 ? 'bg-[var(--status-error)] shadow-[0_0_15px_rgba(var(--status-error-rgb),0.4)]' : 
                                                        calculateStrength() < 100 ? 'bg-[var(--status-warning)] shadow-[0_0_15px_rgba(var(--status-warning-rgb),0.4)]' : 
                                                        'bg-[var(--status-success)] shadow-[0_0_15px_rgba(var(--status-success-rgb),0.4)]'
                                                    }`} 
                                                />
                                            </div>
                                            <div className="flex justify-between text-[11px] font-black uppercase tracking-[0.2em] italic">
                                                <span className={calculateStrength() < 50 ? 'text-[var(--status-error)]' : 'text-[var(--theme-text-muted)] opacity-30'}>WEAK_SHARD</span>
                                                <span className={calculateStrength() === 100 ? 'text-[var(--status-success)]' : 'text-[var(--theme-text-muted)] opacity-30'}>GOD_TIER_KEY</span>
                                            </div>
                                        </div>

                                        <p className="text-[11px] font-bold text-[var(--theme-text-muted)] italic leading-relaxed uppercase tracking-widest opacity-40 relative z-10">
                                            USE A UNIQUE COMBINATION OF ALPHANUMERIC CHARACTERS AND SYMBOLS TO MAXIMIZE THE ENTROPY OF YOUR HUB KEY.
                                        </p>
                                        <FiZap size={150} className="absolute bottom-[-50px] right-[-50px] opacity-[0.02] text-[var(--theme-primary)] group-hover/item:rotate-12 transition-transform duration-[5s]" />
                                    </div>
                                    
                                    <button
                                        onClick={handlePasswordChange}
                                        disabled={saving}
                                        className={`w-full py-8 rounded-[2.5rem] text-[12px] font-black uppercase tracking-[0.5em] transition-all italic shadow-4xl group disabled:opacity-20 active:scale-95 ${saving ? 'bg-[var(--status-success)] text-white' : 'bg-[var(--theme-text)] text-[var(--theme-bg)] hover:bg-[var(--theme-primary)] hover:text-white'}`}
                                    >
                                        {saving ? 'ENCODING NEW KEYS...' : <span className="flex items-center justify-center gap-6"><FiTerminal size={20} strokeWidth={3} className="group-hover:translate-x-2 transition-transform" /> UPDATE ENCRYPTION HUB</span>}
                                    </button>
                                </div>
                            </div>
                        </section>

                        {/* Active Sessions Shard */}
                        <section className="bg-[var(--theme-card)] rounded-[5rem] border-2 border-[var(--theme-border)] p-12 lg:p-20 space-y-12 shadow-sm relative overflow-hidden group/sessions">
                            <div className="flex items-center justify-between border-b-2 border-dashed border-[var(--theme-border)] pb-12">
                                <h2 className="text-3xl font-black uppercase italic tracking-tighter text-[var(--theme-text)]">Active Nexus Connects</h2>
                                <div className="px-8 py-3 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-full text-[10px] font-black uppercase tracking-[0.4em] italic text-[var(--theme-primary)] shadow-inner">
                                    {sessions.length} ACTIVE_CLUSTERS
                                </div>
                            </div>

                            <div className="space-y-6 relative z-10">
                                {sessions.map((session, i) => (
                                    <motion.div 
                                        key={session.id} 
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className={`flex flex-col xl:flex-row xl:items-center justify-between gap-8 p-10 rounded-[3.5rem] border-2 transition-all group/cell ${
                                            session.current 
                                            ? 'bg-[var(--theme-primary)]/[0.04] border-[var(--theme-primary)]/40 shadow-inner' 
                                            : 'bg-[var(--theme-bg-alt)] border-[var(--theme-border)] opacity-60 hover:opacity-100 hover:bg-[var(--theme-card)] hover:border-[var(--theme-primary)]/20 shadow-sm'
                                        }`}
                                    >
                                        <div className="flex items-center gap-8">
                                            <div className={`w-16 h-16 rounded-3xl flex items-center justify-center shadow-xl transition-all duration-700 group-hover/cell:rotate-12 ${
                                                session.current 
                                                ? 'bg-[var(--theme-primary)] text-white shadow-[var(--theme-primary)]/30' 
                                                : 'bg-[var(--theme-card)] text-[var(--theme-text-muted)] border-2 border-[var(--theme-border)] shadow-sm group-hover/cell:bg-[var(--theme-text)] group-hover/cell:text-[var(--theme-bg)] group-hover/cell:border-transparent'
                                            }`}>
                                                {session.icon}
                                            </div>
                                            <div className="space-y-2">
                                                <p className="text-xl font-black uppercase italic tracking-tighter text-[var(--theme-text)] leading-none">{session.device}</p>
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-1.5 h-1.5 rounded-full ${session.current ? 'bg-[var(--status-success)] animate-pulse shadow-[0_0_8px_rgba(var(--status-success-rgb),0.8)]' : 'bg-[var(--theme-text-muted)] opacity-30'}`} />
                                                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-40 italic leading-none">{session.location} // {session.last_active.toUpperCase()}</p>
                                                </div>
                                            </div>
                                        </div>
                                        {session.current ? (
                                            <div className="px-8 py-3 bg-[var(--theme-primary)] text-white text-[10px] font-black uppercase tracking-[0.5em] italic rounded-2xl shadow-xl shadow-[var(--theme-primary)]/30">MASTER_NODE</div>
                                        ) : (
                                            <button 
                                                onClick={() => handleRevokeSession(session.id)} 
                                                className="w-16 h-16 rounded-[1.8rem] bg-[var(--status-error)]/10 text-[var(--status-error)] border-2 border-[var(--status-error)]/20 hover:bg-[var(--status-error)] hover:text-white transition-all flex items-center justify-center shadow-sm group/revoke active:scale-90"
                                            >
                                                <FiX size={24} strokeWidth={4} className="group-hover/revoke:rotate-90 transition-transform duration-500" />
                                            </button>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                            <FiActivity size={300} className="absolute inset-0 m-auto opacity-[0.01] text-[var(--theme-text)] pointer-events-none group-hover/sessions:scale-110 transition-transform duration-[10s]" />
                        </section>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

const KeyInput = ({ label, value, onChange }) => (
    <div className="space-y-4">
        <label className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] ml-6 italic leading-none">{label}</label>
        <div className="relative group/input">
            <input 
                type="password" 
                value={value} 
                onChange={e => onChange(e.target.value)}
                placeholder="••••••••••••••••"
                className="w-full px-12 py-7 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-[2.5rem] text-[16px] font-black tracking-[0.6em] text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-primary)]/50 hover:border-[var(--theme-primary)]/20 transition-all shadow-inner placeholder:opacity-10 placeholder:tracking-tighter" 
            />
            <div className="absolute right-8 top-1/2 -translate-y-1/2 text-[var(--theme-text-muted)] opacity-20 group-hover/input:opacity-50 transition-opacity">
                <FiLock size={20} className="group-focus-within/input:text-[var(--theme-primary)]" strokeWidth={2.5} />
            </div>
        </div>
    </div>
);
