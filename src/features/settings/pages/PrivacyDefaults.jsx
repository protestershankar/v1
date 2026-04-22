import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { FiShield, FiCheck, FiCpu, FiLock, FiGlobe, FiTarget, FiZap, FiChevronLeft } from 'react-icons/fi';
import { useToast } from '@/shared/components/Toast';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/shared/components/Navbar';
import Footer from '@/shared/components/Footer';

const PRIVACY_OPTIONS = {
    post_visibility: {
        label: 'Default Post Visibility',
        description: 'Who can see your new posts by default',
        options: ['Everyone', 'Followers Only', 'Friends Only', 'Only Me'],
        value: 'Everyone',
    },
    who_can_message: {
        label: 'Who Can Message You',
        description: 'Control who can send you direct messages',
        options: ['Everyone', 'Followers Only', 'Friends Only', 'No One'],
        value: 'Followers Only',
    },
    searchability: {
        label: 'Profile Searchability',
        description: 'Allow your profile to appear in search results',
        options: ['Discoverable', 'Friends Only', 'Hidden'],
        value: 'Discoverable',
    },
    profile_visibility: {
        label: 'Profile Visibility',
        description: 'Who can view your full master profile',
        options: ['Public', 'Registered Users', 'Followers Only'],
        value: 'Public',
    },
    activity_status: {
        label: 'Activity Status',
        description: 'Show when you are online on GzoneSphere',
        options: ['Show to Everyone', 'Show to Friends', 'Always Hidden'],
        value: 'Show to Friends',
    },
};

const TOGGLE_SETTINGS = [
    { key: 'show_in_suggestions', label: 'Appear in "Who to Follow" suggestions', default: true },
    { key: 'allow_friend_requests', label: 'Allow friend requests from anyone', default: true },
    { key: 'show_skill_scores', label: 'Show skill verification scores publicly', default: true },
    { key: 'allow_portfolio_indexing', label: 'Allow portfolio to be indexed by search engines', default: false },
];

export default function PrivacyDefaults() {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [settings, setSettings] = useState(() => {
        const s = {};
        Object.entries(PRIVACY_OPTIONS).forEach(([key, val]) => { s[key] = val.value; });
        return s;
    });
    const [toggles, setToggles] = useState(() => {
        const t = {};
        TOGGLE_SETTINGS.forEach(ts => { t[ts.key] = ts.default; });
        return t;
    });
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        setSaving(true);
        await new Promise(r => setTimeout(r, 1200));
        setSaving(false);
        showToast('Privacy protocol synchronized!', 'success');
    };

    return (
        <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] font-body selection:bg-[var(--theme-primary)]/30 pb-32">
            <Helmet><title>Privacy Protocol | GzoneSphere</title></Helmet>
            <Navbar />

            {/* Cinematic Background Artifacts */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[150px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[150px] rounded-full" />
            </div>

            <main className="max-w-[1200px] mx-auto px-8 lg:px-16 pt-32 space-y-20 relative z-10">
                {/* ── HEADER ── */}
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
                                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-primary)] italic leading-none">Privacy_Secure v2.4</span>
                            </div>
                            <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter italic leading-none text-[var(--theme-text)]">Domain <br/><span className="text-[var(--theme-text-muted)] opacity-20">Privacy Controls</span></h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-6 px-10 py-4 bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[2rem] shadow-sm italic group">
                        <FiShield className="text-[var(--theme-primary)] group-hover:rotate-12 transition-transform" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)]">ENCRYPTION: ACTIVE</span>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                    {/* LEFT RAIL: CONTEXT (4/12) */}
                    <aside className="lg:col-span-4 space-y-12">
                        <div className="p-10 bg-[var(--theme-primary)] text-white rounded-[4rem] shadow-4xl shadow-[var(--theme-primary)]/30 relative overflow-hidden group cursor-pointer hover:scale-[1.02] transition-all duration-700">
                             <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] -mr-32 -mt-32 group-hover:scale-150 transition-transform duration-[5s]" />
                             <FiLock size={36} className="relative z-10 mb-8" strokeWidth={3} />
                             <h2 className="text-4xl font-black uppercase tracking-tighter italic leading-[0.9] mb-6 relative z-10 text-white">STEALTH_ <br /> SHARDING.</h2>
                             <p className="text-[12px] font-bold leading-relaxed opacity-70 mb-10 max-w-[240px] relative z-10 italic uppercase tracking-wider text-white">CONTROL_HOW_YOUR_IDENTITY_PROJECTS_ACROSS_THE_GZONESPHERE_CHANNELS.</p>
                             <button className="w-full py-5 bg-white text-[var(--theme-primary)] rounded-3xl text-[10px] font-black uppercase tracking-[0.4em] hover:bg-black hover:text-white transition-all shadow-xl relative z-10 italic">REVIEW_PROTOCOLS</button>
                        </div>

                        <div className="p-12 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-[4rem] group shadow-inner relative overflow-hidden">
                             <div className="flex items-center gap-4 mb-4">
                                <FiGlobe size={24} className="text-[var(--theme-primary)]" strokeWidth={3} />
                                <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-[var(--theme-primary)] italic leading-none">GLOBAL_SYNC</h3>
                             </div>
                             <p className="text-[11px] font-bold text-[var(--theme-text-muted)] italic leading-relaxed uppercase tracking-widest opacity-50">MANAGE_HOW_YOUR_DOMAIN_TELEMETRY_INTERACTS_WITH_EXTERNAL_NODES_AND_SEARCH_BRIDGES.</p>
                        </div>
                    </aside>

                    {/* RIGHT RAIL: CONTROLS (8/12) */}
                    <div className="lg:col-span-8 space-y-12">
                        {/* Dropdown Tactical Controls */}
                        <div className="bg-[var(--theme-card)] rounded-[4rem] border-2 border-[var(--theme-border)] shadow-sm overflow-hidden p-12 lg:p-16 space-y-12">
                            <h3 className="text-[11px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic opacity-40 leading-none mb-4 px-4">TRANSMISSION_VISIBILITY</h3>
                            <div className="space-y-6">
                                {Object.entries(PRIVACY_OPTIONS).map(([key, config]) => (
                                    <div key={key} className="bg-[var(--theme-bg-alt)] rounded-[2.5rem] border-2 border-[var(--theme-border)] p-10 group/item hover:bg-[var(--theme-card)] hover:border-[var(--theme-primary)]/30 transition-all shadow-inner">
                                        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-8">
                                            <div className="space-y-2">
                                                <p className="text-lg font-black uppercase italic tracking-tight text-[var(--theme-text)] leading-none">{config.label}</p>
                                                <p className="text-[10px] font-black text-[var(--theme-text-muted)] uppercase tracking-widest italic opacity-40 leading-none">{config.description.toUpperCase()}</p>
                                            </div>
                                            <select
                                                value={settings[key]}
                                                onChange={e => setSettings(prev => ({ ...prev, [key]: e.target.value }))}
                                                className="xl:w-[280px] bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-2xl px-6 py-4 text-[11px] font-black uppercase tracking-widest outline-none focus:border-[var(--theme-primary)]/40 italic cursor-pointer shadow-sm group-hover/item:border-[var(--theme-primary)]/30 transition-all"
                                            >
                                                {config.options.map(opt => <option key={opt}>{opt.toUpperCase()}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Toggle Switches */}
                        <div className="bg-[var(--theme-card)] rounded-[4rem] border-2 border-[var(--theme-border)] shadow-sm overflow-hidden p-12 lg:p-16 space-y-12">
                            <h3 className="text-[11px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic opacity-40 leading-none mb-4 px-4">PRIVACY_PROTOCOLS</h3>
                            <div className="space-y-8">
                                {TOGGLE_SETTINGS.map(ts => (
                                    <div key={ts.key} className="flex items-center justify-between gap-10 p-4 hover:bg-[var(--theme-bg-alt)] rounded-[2rem] transition-all group/toggle">
                                        <p className="text-sm font-black uppercase italic tracking-widest text-[var(--theme-text)] opacity-60 group-hover/toggle:opacity-100 transition-opacity">{ts.label}</p>
                                        <button
                                            onClick={() => setToggles(prev => ({ ...prev, [ts.key]: !prev[ts.key] }))}
                                            className={`relative flex-shrink-0 w-20 h-10 rounded-full transition-all duration-500 p-2 shadow-inner border-2 ${toggles[ts.key] ? 'bg-[var(--theme-primary)] border-[var(--theme-primary)]/40' : 'bg-[var(--theme-bg-alt)] border-[var(--theme-border)]'}`}
                                        >
                                            <span className={`absolute top-1.5 w-6 h-6 bg-white rounded-xl shadow-2xl transition-all duration-500 ${toggles[ts.key] ? 'translate-x-10 rotate-0' : 'translate-x-0 rotate-45'}`} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Save Action */}
                        <div className="pt-12 border-t-2 border-[var(--theme-border)]/50 border-dashed flex justify-end">
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className={`flex items-center justify-center gap-6 px-16 py-7 rounded-[2.5rem] text-[12px] font-black uppercase tracking-[0.5em] transition-all italic shadow-4xl group ${saving ? 'bg-[var(--status-success)] text-white shadow-[var(--status-success)]/30' : 'bg-[var(--theme-text)] text-[var(--theme-bg)] hover:bg-[var(--theme-primary)] hover:text-white hover:scale-105 active:scale-95'}`}
                            >
                                {saving ? 'SYNCHRONIZING_CORE...' : <><FiCheck size={20} strokeWidth={4} /> SAVE_PRIVACY_PARAMS</>}
                            </button>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
