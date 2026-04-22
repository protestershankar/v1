import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useQuery } from '@tanstack/react-query';
import { 
    FiAward, FiArrowLeft, FiSave, FiSend, FiLoader, FiAlertCircle, 
    FiTerminal, FiActivity, FiGlobe, FiLayers, FiHash, FiZap, FiCpu, FiGrid, FiSettings, FiTrash2, FiPlus
} from 'react-icons/fi';
import { useToast } from '@/shared/components/Toast';
import { mockApiService } from '@services/mockApiService';
import { motion, AnimatePresence } from 'framer-motion';

const TABS = ['GENESIS_ROOT', 'MATRIX_FORMAT', 'CHRONO_MAP', 'ALLOCATION', 'MEDIA_SHARD', 'PROTOCOL_STATE'];
const TOURNAMENT_TYPES = ['Esports', 'Art', 'Writing', 'Music', 'General'];
const BRACKET_TYPES = ['Single Elimination', 'Double Elimination', 'Round Robin', 'Swiss', 'Open Submission', 'Leaderboard'];
const STATUS_OPTIONS = ['draft', 'registration_open', 'upcoming', 'live', 'completed', 'cancelled'];

const defaultForm = {
    title: '', slug: '', type: 'Esports', description: '', rules: '',
    bracket_type: 'Single Elimination', team_size: 1, max_participants: 16,
    registration_open: '', registration_close: '', start_date: '', end_date: '',
    prizes: [
        { placement: '1st', label: 'Winner', amount: '', extras: '' },
        { placement: '2nd', label: 'Runner Up', amount: '', extras: '' },
        { placement: '3rd', label: '3rd Place', amount: '', extras: '' },
    ],
    banner_url: '', logo_url: '',
    status: 'draft',
};

function slugify(str) {
    return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default function TournamentEdit() {
    const navigate = useNavigate();
    const { id } = useParams();
    const { showToast } = useToast();
    const [activeTab, setActiveTab] = useState(0);
    const [form, setForm] = useState(defaultForm);
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    const { data: tournament, isLoading } = useQuery({
        queryKey: ['admin', 'tournaments'],
        queryFn: mockApiService.getAllTournaments,
        select: (all) => all.find(t => String(t.id) === String(id)),
        staleTime: 1000 * 60 * 5,
    });

    useEffect(() => {
        if (tournament && (!form || form.id !== tournament.id)) {
            setForm({ ...defaultForm, ...tournament, prizes: tournament.prizes || defaultForm.prizes });
        }
    }, [tournament, form]);

    const set = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

    const handleTitleChange = (e) => {
        const title = e.target.value;
        setForm(prev => ({ ...prev, title, slug: slugify(title) }));
    };

    const updatePrize = (idx, key, val) => {
        setForm(prev => ({
            ...prev,
            prizes: prev.prizes.map((p, i) => i === idx ? { ...p, [key]: val } : p),
        }));
    };

    const addPrize = () => {
        if (form.prizes.length >= 5) return;
        setForm(prev => ({
            ...prev,
            prizes: [...prev.prizes, { placement: `${prev.prizes.length + 1}th`, label: '', amount: '', extras: '' }],
        }));
    };

    const removePrize = (idx) => {
        setForm(prev => ({ ...prev, prizes: prev.prizes.filter((_, i) => i !== idx) }));
    };

    const handleSave = async (publish = false) => {
        if (!form.title) { showToast('Tournament title is required', 'error'); return; }
        setSaving(true);
        try {
            const payload = { ...form, status: publish ? 'upcoming' : form.status };
            await mockApiService.updateTournament(Number(id) || id, payload);
            showToast(publish ? 'Tournament published!' : 'Changes saved!', 'success');
            navigate('/admin/tournaments');
        } catch {
            showToast('Failed to update tournament', 'error');
        } finally {
            setSaving(false);
        }
    };

    const inputClass = "w-full bg-[var(--theme-bg-alt)]/50 border-2 border-[var(--theme-border)] rounded-2xl px-6 py-4 text-sm font-black italic text-[var(--theme-text)] outline-none focus:border-[var(--theme-primary)] focus:ring-4 focus:ring-[var(--theme-primary)]/10 transition-all placeholder:text-[var(--theme-text-muted)] placeholder:opacity-20 uppercase tracking-widest tabular-nums animate-[fadeIn_0.5s_ease-out]";
    const labelClass = "block text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] mb-2.5 italic opacity-40 leading-none";

    if (loading) return (
        <div className="flex flex-col items-center justify-center h-[60vh] gap-10">
            <div className="w-24 h-24 border-4 border-dashed border-[var(--theme-primary)] rounded-full animate-spin-slow border-t-transparent shadow-[0_0_30px_rgba(var(--theme-primary-rgb),0.2)]" />
            <p className="text-[12px] font-black uppercase tracking-[0.8em] text-[var(--theme-primary)] italic animate-pulse">RECONSTRUCTING_MATRIX...</p>
        </div>
    );

    if (notFound) return (
        <div className="flex flex-col items-center justify-center h-[60vh] gap-12 bg-[var(--theme-card)]/40 backdrop-blur-3xl rounded-[5rem] border-4 border-dashed border-[var(--status-error)]/20 mx-2 shadow-inner">
            <FiAlertCircle size={80} className="text-[var(--status-error)] opacity-20 animate-bounce" strokeWidth={3} />
            <div className="text-center space-y-4">
                <h3 className="text-3xl font-black italic text-[var(--theme-text)] uppercase tracking-tighter opacity-80 leading-none">NODE_NOT_LOCATED</h3>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-40 italic">MATRIX_SEARCH_RETURNED_NULL_0X_ARENA</p>
            </div>
            <button
                onClick={() => navigate('/admin/tournaments')}
                className="bg-[var(--theme-text)] text-[var(--theme-bg)] px-12 py-6 rounded-full text-[10px] font-black uppercase tracking-[0.5em] italic hover:scale-105 active:scale-95 transition-all flex items-center gap-6 shadow-4xl border-4 border-white/5 font-black"
            >
                <FiArrowLeft size={18} strokeWidth={3} /> RETURN_TO_NEXUS
            </button>
        </div>
    );

    return (
        <div className="space-y-16 pb-40 relative min-h-screen">
            <Helmet><title>Matrix Modification — {form.title} | GzoneSphere Admin</title></Helmet>
            
            {/* Cinematic Background Artifacts */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[10%] right-[-5%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[180px] rounded-full" />
                <div className="absolute bottom-[5%] left-[-10%] w-[50%] h-[50%] bg-[var(--theme-secondary)]/5 blur-[150px] rounded-full" />
            </div>

            <header className="flex flex-col md:flex-row md:items-end justify-between gap-12 relative z-10 px-2">
                <div className="flex items-center gap-10">
                    <button
                        onClick={() => navigate('/admin/tournaments')}
                        className="w-16 h-16 bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[1.8rem] border-2 border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/30 transition-all shadow-4xl hover:scale-110 active:scale-95 group"
                    >
                        <FiArrowLeft size={24} strokeWidth={3} className="group-hover:-translate-x-1 transition-transform" />
                    </button>
                    <div className="space-y-8">
                        <div className="flex items-center gap-6 group">
                            <div className="w-16 h-1 bg-[var(--theme-primary)] rounded-full animate-pulse-slow shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.5)]" />
                            <span className="text-[12px] font-black uppercase tracking-[0.8em] text-[var(--theme-primary)] italic leading-none opacity-80">v4.08_MATRIX_MODIFICATION</span>
                        </div>
                        <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter italic leading-[0.8] text-[var(--theme-text)]">Edit <br/><span className="text-transparent text-stroke-thin opacity-20">STRUCTURE</span></h1>
                    </div>
                </div>

                <div className="flex bg-[var(--theme-card)]/80 backdrop-blur-3xl p-3 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-4xl gap-4 relative z-10">
                    <button onClick={() => handleSave(false)} disabled={saving} className="flex items-center gap-4 px-8 py-5 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] hover:bg-[var(--theme-bg-alt)] hover:text-[var(--theme-text)] transition-all italic leading-none group/save shadow-inner">
                        <FiSave size={16} strokeWidth={3} className="group-hover/save:scale-110 transition-transform" /> {saving ? 'SYNCING...' : 'SYNC_CHANGES'}
                    </button>
                    <button onClick={() => handleSave(true)} disabled={saving} className="bg-[var(--theme-text)] text-[var(--theme-bg)] px-10 py-5 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.4em] italic hover:bg-[var(--theme-primary)] hover:text-white hover:scale-105 active:scale-95 transition-all flex items-center gap-4 shadow-4xl border-4 border-white/5 font-black group/pub">
                        <FiSend size={18} strokeWidth={3} className="group-hover/pub:translate-x-1 transition-transform" /> FORCE_PUBLISH
                    </button>
                </div>
            </header>

            {/* Tactical Status Artifact */}
            <div className="mx-2 flex items-center gap-6 bg-[var(--theme-card)]/50 backdrop-blur-xl border-2 border-[var(--theme-border)] rounded-[2.5rem] px-8 py-4 shadow-4xl relative z-10 w-fit">
                <span className="text-[9px] font-black uppercase tracking-[0.8em] text-[var(--theme-text-muted)] italic opacity-30 leading-none">CURRENT_PROTOCOL_STATE:</span>
                <span className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] italic shadow-inner border-2 ${
                    form.status === 'live' ? 'bg-[var(--status-success-soft)] text-[var(--status-success)] border-[var(--status-success)]/10 animate-pulse' :
                    form.status === 'completed' ? 'bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] border-[var(--theme-border)] opacity-60' :
                    form.status === 'cancelled' ? 'bg-[var(--status-error-soft)] text-[var(--status-error)] border-[var(--status-error)]/10 grayscale' :
                    form.status === 'registration_open' ? 'bg-[var(--theme-primary-soft)] text-[var(--theme-primary)] border-[var(--theme-primary)]/10' :
                    'bg-[var(--status-warning-soft)] text-[var(--status-warning)] border-[var(--status-warning)]/10'
                }`}>
                    {form.status?.replace(/_/g, ' ')}
                </span>
            </div>

            {/* Tactical Discovery Sub-Bridge (Tabs) */}
            <div className="flex flex-wrap gap-2 bg-[var(--theme-bg-alt)]/50 backdrop-blur-xl rounded-[3rem] p-3 border-2 border-[var(--theme-border)] shadow-inner relative z-10 mx-2 overflow-x-auto no-scrollbar">
                {TABS.map((tab, i) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(i)}
                        className={`flex-1 min-w-[140px] px-8 py-5 rounded-[2rem] text-[10px] font-black uppercase tracking-[0.4em] transition-all italic leading-none border-2 ${activeTab === i ? 'bg-[var(--theme-card)] text-[var(--theme-primary)] border-[var(--theme-border)] shadow-4xl' : 'text-[var(--theme-text-muted)] border-transparent opacity-40 hover:opacity-100 hover:text-[var(--theme-text)] hover:bg-[var(--theme-bg-alt)]'}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <main className="bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[4rem] border-2 border-[var(--theme-border)] p-12 md:p-20 shadow-4xl relative z-10 mx-2 group/main min-h-[600px] flex flex-col justify-between overflow-hidden">
                <FiTerminal size={800} className="absolute bottom-[-150px] right-[-250px] text-[var(--theme-text)] opacity-[0.015] -rotate-12 group-hover/main:rotate-0 transition-transform duration-[20s] pointer-events-none" />
                
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-16 relative z-10"
                    >
                        {/* BASIC INFO */}
                        {activeTab === 0 && (
                            <div className="grid grid-cols-1 gap-12 max-w-5xl">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="space-y-4">
                                        <label className={labelClass}>GZONESPHERE_TITLE_SIGNATURE *</label>
                                        <input className={inputClass} value={form.title} onChange={handleTitleChange} placeholder="E.G. NEURAL_CHALLENGE_2026" />
                                    </div>
                                    <div className="space-y-4 opacity-60">
                                        <label className={labelClass}>NODE_SLUG (MOD_RESTRICTED)</label>
                                        <input className={inputClass} value={form.slug} onChange={e => set('slug', e.target.value)} placeholder="NEURAL-CHALLENGE-2026" />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className={labelClass}>CIRCUIT_DOMAIN_CLASS</label>
                                    <select className={inputClass} value={form.type} onChange={e => set('type', e.target.value)}>
                                        {TOURNAMENT_TYPES.map(t => <option key={t} value={t} className="bg-[var(--theme-card)]">{t.toUpperCase()}_SYNC</option>)}
                                    </select>
                                </div>
                                <div className="space-y-4">
                                    <label className={labelClass}>MISSION_OBJECTIVE (DESC)</label>
                                    <textarea className={`${inputClass} min-h-[160px] py-6 resize-none`} value={form.description} onChange={e => set('description', e.target.value)} placeholder="DEFINE_THE_MISSION_PARAMETERS..." />
                                </div>
                                <div className="space-y-4">
                                    <label className={labelClass}>PROTOCOL_RULES</label>
                                    <textarea className={`${inputClass} min-h-[200px] py-6 resize-none`} value={form.rules} onChange={e => set('rules', e.target.value)} placeholder="ESTABLISH_GZONESPHERE_LAW..." />
                                </div>
                            </div>
                        )}

                        {/* FORMAT */}
                        {activeTab === 1 && (
                            <div className="grid grid-cols-1 gap-12 max-w-4xl">
                                <div className="space-y-4">
                                    <label className={labelClass}>BRACKET_TREE_TOPOLOGY</label>
                                    <select className={inputClass} value={form.bracket_type} onChange={e => set('bracket_type', e.target.value)}>
                                        {BRACKET_TYPES.map(t => <option key={t} value={t} className="bg-[var(--theme-card)]">{t.toUpperCase().replace(' ', '_')}</option>)}
                                    </select>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="space-y-4">
                                        <label className={labelClass}>SQUAD_NODE_QUOTA</label>
                                        <input type="number" min={1} max={10} className={inputClass} value={form.team_size} onChange={e => set('team_size', parseInt(e.target.value))} />
                                    </div>
                                    <div className="space-y-4">
                                        <label className={labelClass}>MAX_OPERATIVE_LIMIT</label>
                                        <input type="number" min={2} max={256} className={inputClass} value={form.max_participants} onChange={e => set('max_participants', parseInt(e.target.value))} />
                                        <p className="text-[9px] font-black text-[var(--theme-primary)] mt-3 uppercase tracking-widest italic opacity-40 leading-none">STRUCTURAL_MOD_MAY_AFFECT_LIVE_PROTOCOLS</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* SCHEDULE */}
                        {activeTab === 2 && (
                            <div className="grid grid-cols-1 gap-12 max-w-4xl">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="space-y-4">
                                        <label className={labelClass}>REG_GATE_OPEN_STAMP</label>
                                        <input type="datetime-local" className={inputClass} value={form.registration_open} onChange={e => set('registration_open', e.target.value)} />
                                    </div>
                                    <div className="space-y-4">
                                        <label className={labelClass}>REG_GATE_CLOSE_STAMP</label>
                                        <input type="datetime-local" className={inputClass} value={form.registration_close} onChange={e => set('registration_close', e.target.value)} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 p-10 bg-[var(--theme-bg-alt)]/50 rounded-[3rem] border-2 border-[var(--theme-border)] shadow-inner">
                                    <div className="space-y-4">
                                        <label className={labelClass}>MISSION_COMMENCE_CHRONO</label>
                                        <input type="datetime-local" className={inputClass} value={form.start_date} onChange={e => set('start_date', e.target.value)} />
                                    </div>
                                    <div className="space-y-4">
                                        <label className={labelClass}>MISSION_TERMINATE_CHRONO</label>
                                        <input type="datetime-local" className={inputClass} value={form.end_date} onChange={e => set('end_date', e.target.value)} />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* PRIZES */}
                        {activeTab === 3 && (
                            <div className="space-y-10 max-w-5xl">
                                <div className="flex justify-between items-center border-b-2 border-dashed border-[var(--theme-border)] pb-8">
                                    <h3 className="text-xl font-black italic text-[var(--theme-text)] uppercase tracking-tighter opacity-40">RESOURCE_ALLOCATION_MATRIX</h3>
                                    {form.prizes.length < 5 && (
                                        <button onClick={addPrize} className="flex items-center gap-3 px-8 py-3 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-[var(--theme-primary)] hover:text-white transition-all shadow-4xl italic group/add">
                                            <FiPlus size={14} strokeWidth={3} className="group-hover/add:rotate-90 transition-transform" /> ADD_PLACEMENT_NODE
                                        </button>
                                    )}
                                </div>
                                <div className="grid grid-cols-1 gap-6">
                                    {form.prizes.map((prize, idx) => (
                                        <div key={idx} className="p-8 bg-[var(--theme-bg-alt)]/30 backdrop-blur-3xl rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-inner space-y-6 relative overflow-hidden group/prize">
                                            <div className="flex items-center justify-between relative z-10">
                                                <span className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-primary)] italic leading-none opacity-40 flex items-center gap-4"><FiAward size={14} /> ALLOCATION_NODE_0{idx + 1}</span>
                                                {idx >= 3 && (
                                                    <button onClick={() => removePrize(idx)} className="w-10 h-10 rounded-xl bg-[var(--status-error-soft)] text-[var(--status-error)] flex items-center justify-center hover:bg-[var(--status-error)] hover:text-white transition-all shadow-4xl group/del">
                                                        <FiTrash2 size={16} />
                                                    </button>
                                                )}
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                                                <div className="space-y-3">
                                                    <label className={labelClass}>NODE_LABEL</label>
                                                    <input className={inputClass} value={prize.label} onChange={e => updatePrize(idx, 'label', e.target.value)} placeholder="WINNER" />
                                                </div>
                                                <div className="space-y-3">
                                                    <label className={labelClass}>ASSET_VALUATION</label>
                                                    <input className={inputClass} value={prize.amount} onChange={e => updatePrize(idx, 'amount', e.target.value)} placeholder="₹50K+_CREDITS" />
                                                </div>
                                                <div className="space-y-3">
                                                    <label className={labelClass}>EXTRAS (CERT/ID)</label>
                                                    <input className={inputClass} value={prize.extras} onChange={e => updatePrize(idx, 'extras', e.target.value)} placeholder="TROPHY, SHARD_NFT" />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* MEDIA */}
                        {activeTab === 4 && (
                            <div className="grid grid-cols-1 gap-12 max-w-4xl">
                                <div className="space-y-6">
                                    <label className={labelClass}>GZONESPHERE_BANNER_UPLINK (URL)</label>
                                    <input className={inputClass} value={form.banner_url} onChange={e => set('banner_url', e.target.value)} placeholder="HTTPS://TRANSMISSION_LINK.PNG" />
                                    <AnimatePresence>
                                        {form.banner_url && (
                                            <motion.img 
                                                initial={{ opacity: 0, scale: 0.9 }} 
                                                animate={{ opacity: 1, scale: 1 }} 
                                                src={form.banner_url} alt="banner_preview" className="mt-6 w-full h-[240px] object-cover rounded-[3rem] border-2 border-[var(--theme-border)] shadow-4xl" onError={e => e.target.style.display = 'none'} 
                                            />
                                        )}
                                    </AnimatePresence>
                                </div>
                                <div className="space-y-6">
                                    <label className={labelClass}>IDENTITY_LOGO_SHARD (URL)</label>
                                    <input className={inputClass} value={form.logo_url} onChange={e => set('logo_url', e.target.value)} placeholder="HTTPS://IDENTITY_KEY.SVG" />
                                    <AnimatePresence>
                                        {form.logo_url && (
                                            <motion.div 
                                                initial={{ opacity: 0, scale: 0.9 }} 
                                                animate={{ opacity: 1, scale: 1 }}
                                                className="mt-6 w-32 h-32 rounded-[2rem] bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] shadow-4xl flex items-center justify-center p-4"
                                            >
                                                <img src={form.logo_url} alt="logo_preview" className="w-full h-full object-contain" onError={e => e.target.style.display = 'none'} />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        )}

                        {/* STATUS */}
                        {activeTab === 5 && (
                            <div className="space-y-12 max-w-4xl">
                                <div className="space-y-6">
                                    <label className={labelClass}>PROTOCOL_STATE_MODIFICATION</label>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                        {STATUS_OPTIONS.map(s => (
                                            <button
                                                key={s}
                                                onClick={() => set('status', s)}
                                                className={`p-10 rounded-[2.5rem] border-2 text-[10px] font-black uppercase tracking-[0.4em] transition-all italic leading-none shadow-inner ${form.status === s ? 'border-[var(--theme-primary)] bg-[var(--theme-primary-soft)] text-[var(--theme-primary)] scale-105 shadow-4xl' : 'border-[var(--theme-border)] bg-[var(--theme-bg-alt)]/20 text-[var(--theme-text-muted)] opacity-40 hover:opacity-100 hover:border-[var(--theme-primary)]/30'}`}
                                            >
                                                {s.replace(/_/g, ' ')}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                
                                <div className="p-12 bg-[var(--theme-primary-soft)] rounded-[3.5rem] border-2 border-[var(--theme-primary)]/10 shadow-inner relative overflow-hidden group/summary">
                                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[var(--theme-primary)] opacity-[0.03] rounded-full blur-[80px] -mr-32 -mt-32" />
                                    <h4 className="text-[12px] font-black uppercase tracking-[0.6em] text-[var(--theme-primary)] mb-8 italic leading-none flex items-center gap-4"><FiActivity /> MATRIX_MOD_SUMMARY_v4.0</h4>
                                    <div className="space-y-4 text-[13px] font-black uppercase italic tracking-tighter text-[var(--theme-text)] opacity-80 leading-tight">
                                        <p className="flex justify-between border-b-2 border-dashed border-[var(--theme-border)] pb-2"><span>IDENT_TITLE:</span> <span className="text-[var(--theme-primary)]">{form.title || 'NULL_NODE'}</span></p>
                                        <p className="flex justify-between border-b-2 border-dashed border-[var(--theme-border)] pb-2"><span>DOMAIN_CLASS:</span> <span>{form.type.toUpperCase()}</span></p>
                                        <p className="flex justify-between border-b-2 border-dashed border-[var(--theme-border)] pb-2"><span>TOPOLOGY_SPEC:</span> <span>{form.bracket_type.replace(' ', '_').toUpperCase()} · {form.team_size}v{form.team_size} · MAX_{form.max_participants}</span></p>
                                        <p className="flex justify-between border-b-2 border-dashed border-[var(--theme-border)] pb-2"><span>PROTOCOL_STATE:</span> <span className="text-[var(--status-warning)]">{form.status.toUpperCase()}</span></p>
                                        <p className="flex justify-between"><span>ALLOC_NODES:</span> <span>0{form.prizes?.filter(p => p.amount).length || 0}_ALLOCATED</span></p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>

                {/* Nav Buttons */}
                <div className="flex justify-between mt-20 relative z-10 pt-10 border-t-2 border-dashed border-[var(--theme-border)]/50">
                    <button
                        onClick={() => setActiveTab(prev => Math.max(0, prev - 1))}
                        disabled={activeTab === 0}
                        className="flex items-center gap-6 px-10 py-6 rounded-[2rem] text-[10px] font-black uppercase tracking-[0.4em] italic text-[var(--theme-text-muted)] border-2 border-[var(--theme-border)] hover:bg-[var(--theme-bg-alt)] hover:text-[var(--theme-text)] transition-all disabled:opacity-10 group/prev"
                    >
                         <FiArrowLeft size={18} strokeWidth={3} className="group-hover/prev:-translate-x-1 transition-transform" /> PREV_GATE
                    </button>
                    {activeTab < TABS.length - 1 ? (
                        <button onClick={() => setActiveTab(prev => prev + 1)} className="bg-[var(--theme-text)] text-[var(--theme-bg)] px-12 py-6 rounded-[2rem] text-[10px] font-black uppercase tracking-[0.4em] italic hover:bg-[var(--theme-primary)] hover:text-white hover:scale-105 active:scale-95 transition-all flex items-center gap-6 shadow-4xl group/next">
                            NEXT_PROTOCOL <FiZap size={18} strokeWidth={3} className="group-hover/next:scale-125 transition-transform" />
                        </button>
                    ) : (
                        <button onClick={() => handleSave(false)} disabled={saving} className="bg-[var(--theme-primary)] text-white px-12 py-6 rounded-[2rem] text-[10px] font-black uppercase tracking-[0.4em] italic hover:scale-105 active:scale-95 transition-all flex items-center gap-6 shadow-4xl group/init">
                            <FiSave size={18} strokeWidth={3} className="group-hover/init:scale-110 transition-transform" /> {saving ? 'SYNCING...' : 'FORCE_SYNC_ALL'}
                        </button>
                    )}
                </div>
            </main>

            {/* Global Telemetry Artifacts */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mx-2 relative z-10">
                 <TelemetryCard label="MOD_SYST_HEALTH" value="OPTIMAL" icon={<FiCpu />} color="var(--status-success)" />
                 <TelemetryCard label="STRUCT_COMPLIANCE" value="100%" icon={<FiGlobe />} color="var(--theme-primary)" />
                 <TelemetryCard label="NODE_RELIABILITY" value="SECURE" icon={<FiSettings />} color="var(--status-warning)" />
                 <TelemetryCard label="MOD_STAMP_0X" value="v4.0_EDIT" icon={<FiHash />} color="var(--theme-secondary)" />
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
