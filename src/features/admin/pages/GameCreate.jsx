import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
    FiLayers, FiArrowLeft, FiSave, FiSend, FiPlus, FiTrash2, FiEye, FiGrid, FiMonitor, FiCpu, 
    FiGlobe, FiActivity, FiTerminal, FiHash, FiZap, FiDribbble, FiSmartphone, FiVideo, FiMic, FiShield, FiStar
} from 'react-icons/fi';
import { useToast } from '@/shared/components/Toast';
import { mockApiService } from '@services/mockApiService';
import { motion, AnimatePresence } from 'framer-motion';

const TABS = ['Basic Info', 'Story', 'Gameplay', 'Media', 'System Req', 'Reviews', 'Store & Extras', 'SEO', 'Preview'];
const PLATFORMS = ['PC', 'PS4', 'PS5', 'Xbox One', 'Xbox Series X', 'Nintendo Switch', 'Mobile', 'VR'];
const GENRES = ['Action', 'Adventure', 'RPG', 'Strategy', 'Simulation', 'Sports', 'Racing', 'Horror', 'Puzzle', 'Platformer', 'Fighting', 'Indie'];

function slugify(str) {
    return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

const defaultForm = {
    title: '', slug: '', logo_url: '', banner_url: '', short_description: '',
    platforms: [], genres: [], tags: '', developer: '', publisher: '',
    release_date: '', featured: false,
    storyline: '',
    mechanics: '', modes: '', controls: '',
    screenshots: [], trailers: [], soundtracks: [],
    min_os: '', min_cpu: '', min_gpu: '', min_ram: '', min_storage: '', min_directx: '',
    rec_os: '', rec_cpu: '', rec_gpu: '', rec_ram: '', rec_storage: '', rec_directx: '',
    expert_reviews: [], aggregate_score: '', metacritic: '', opencritic: '',
    dlc: [], editions: [], purchase_links: [],
    meta_title: '', meta_description: '', og_image_url: '',
    status: 'Draft',
};

export default function GameCreate() {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [activeTab, setActiveTab] = useState(0);
    const [form, setForm] = useState(defaultForm);
    const [saving, setSaving] = useState(false);

    const set = useCallback((key, value) => setForm(prev => ({ ...prev, [key]: value })), []);

    const handleTitleChange = (e) => {
        const title = e.target.value;
        setForm(prev => ({ ...prev, title, slug: slugify(title) }));
    };

    const togglePlatform = (p) => {
        setForm(prev => ({
            ...prev,
            platforms: prev.platforms.includes(p) ? prev.platforms.filter(x => x !== p) : [...prev.platforms, p],
        }));
    };

    const toggleGenre = (g) => {
        setForm(prev => ({
            ...prev,
            genres: prev.genres.includes(g) ? prev.genres.filter(x => x !== g) : [...prev.genres, g],
        }));
    };

    const addListItem = (field, item) => setForm(prev => ({ ...prev, [field]: [...prev[field], item] }));
    const removeListItem = (field, idx) => setForm(prev => ({ ...prev, [field]: prev[field].filter((_, i) => i !== idx) }));
    const updateListItem = (field, idx, key, val) => setForm(prev => ({
        ...prev,
        [field]: prev[field].map((item, i) => i === idx ? { ...item, [key]: val } : item),
    }));

    const handleSave = async (publish = false) => {
        if (!form.title) { showToast('Game title is required', 'error'); return; }
        setSaving(true);
        try {
            const payload = { ...form, status: publish ? 'Published' : 'Draft', date: new Date().toISOString().slice(0, 10) };
            await mockApiService.addGame(payload);
            showToast(publish ? 'Game published successfully!' : 'Draft saved!', 'success');
            navigate('/admin/games');
        } catch {
            showToast('Failed to save game', 'error');
        } finally {
            setSaving(false);
        }
    };

    const inputClass = "w-full bg-[var(--theme-bg-alt)]/50 border-2 border-[var(--theme-border)] rounded-2xl px-6 py-4 text-sm font-black italic text-[var(--theme-text)] outline-none focus:border-[var(--theme-primary)] focus:ring-4 focus:ring-[var(--theme-primary)]/10 transition-all placeholder:text-[var(--theme-text-muted)] placeholder:opacity-20 uppercase tracking-widest";
    const labelClass = "block text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] mb-2.5 italic opacity-40 leading-none";

    return (
        <div className="space-y-16 pb-40 relative min-h-screen">
            <Helmet><title>Create Game Post | GzoneSphere Admin</title></Helmet>
            
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[10%] right-[-5%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[180px] rounded-full" />
                <div className="absolute bottom-[5%] left-[-10%] w-[50%] h-[50%] bg-[var(--theme-secondary)]/5 blur-[150px] rounded-full" />
            </div>

            <header className="flex flex-col md:flex-row md:items-end justify-between gap-12 relative z-10 px-2">
                <div className="flex items-center gap-10">
                    <button
                        onClick={() => navigate('/admin/games')}
                        className="w-16 h-16 bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[1.8rem] border-2 border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/30 transition-all shadow-4xl hover:scale-110 active:scale-95 group"
                    >
                        <FiArrowLeft size={24} strokeWidth={3} className="group-hover:-translate-x-1 transition-transform" />
                    </button>
                    <div className="space-y-8">
                        <div className="flex items-center gap-6 group">
                            <div className="w-16 h-1 bg-[var(--theme-secondary)] rounded-full animate-pulse-slow shadow-[0_0_15px_rgba(var(--theme-secondary-rgb),0.5)]" />
                            <span className="text-[12px] font-black uppercase tracking-[0.8em] text-[var(--theme-secondary)] italic leading-none opacity-80">v4.08_GZONESPHERE_GENESIS</span>
                        </div>
                        <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter italic leading-[0.8] text-[var(--theme-text)]">New <br/><span className="text-transparent text-stroke-thin opacity-20">CONSTRUCTION</span></h1>
                    </div>
                </div>

                <div className="flex bg-[var(--theme-card)]/80 backdrop-blur-3xl p-3 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-4xl gap-4 relative z-10">
                    <button onClick={() => handleSave(false)} disabled={saving} className="flex items-center gap-4 px-8 py-5 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] hover:bg-[var(--theme-bg-alt)] hover:text-[var(--theme-text)] transition-all italic leading-none group/save shadow-inner">
                        <FiSave size={16} strokeWidth={3} className="group-hover/save:scale-110 transition-transform" /> {saving ? 'SYNCING...' : 'SAVE_DRAFT'}
                    </button>
                    <button onClick={() => handleSave(true)} disabled={saving} className="bg-[var(--theme-text)] text-[var(--theme-bg)] px-10 py-5 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.4em] italic hover:bg-[var(--theme-primary)] hover:text-white hover:scale-105 active:scale-95 transition-all flex items-center gap-4 shadow-4xl border-4 border-white/5 font-black group/pub">
                        <FiSend size={18} strokeWidth={3} className="group-hover/pub:translate-x-1 transition-transform" /> INITIATE_GZONESPHERE
                    </button>
                </div>
            </header>

            <div className="flex flex-wrap gap-2 mb-10 bg-[var(--theme-bg-alt)]/50 backdrop-blur-3xl rounded-[3rem] p-2 border-2 border-[var(--theme-border)] shadow-inner relative z-10 mx-2 overflow-x-auto no-scrollbar">
                {TABS.map((tab, i) => (
                    <button key={tab} onClick={() => setActiveTab(i)}
                        className={`flex-shrink-0 px-8 py-4 rounded-[2rem] text-[10px] font-black uppercase tracking-[0.4em] transition-all italic leading-none ${activeTab === i ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] shadow-4xl scale-105' : 'text-[var(--theme-text-muted)] opacity-40 hover:opacity-100 hover:bg-[var(--theme-bg-alt)]'}`}>
                        {tab.replace(' ', '_')}
                    </button>
                ))}
            </div>

            <main className="bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[4rem] border-2 border-[var(--theme-border)] p-12 md:p-16 shadow-4xl relative z-10 mx-2 overflow-hidden group/forge">
                <FiTerminal size={600} className="absolute bottom-[-150px] left-[-250px] text-[var(--theme-text)] opacity-[0.01] -rotate-12 group-hover/forge:rotate-0 transition-transform duration-[20s] pointer-events-none" />
                
                <AnimatePresence mode="wait">
                    <motion.div 
                        key={activeTab}
                        initial={{ opacity: 0, scale: 0.98, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 1.02, y: -20 }}
                        transition={{ duration: 0.4, ease: "circOut" }}
                        className="relative z-10"
                    >
                        {activeTab === 0 && (
                            <div className="space-y-12">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="space-y-4">
                                        <label className={labelClass}>GZONESPHERE_SIGNATURE_TITLE *</label>
                                        <input className={inputClass} value={form.title} onChange={handleTitleChange} placeholder="ENTER_GAME_NAME..." />
                                    </div>
                                    <div className="space-y-4 opacity-70">
                                        <label className={labelClass}>SHARD_SLUG (AUTO_GEN)</label>
                                        <input className={inputClass} value={form.slug} onChange={e => set('slug', e.target.value)} placeholder="AUTO-GENERATED" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="space-y-4">
                                        <label className={labelClass}>VECTOR_LOGO_UPLINK (URL)</label>
                                        <input className={inputClass} value={form.logo_url} onChange={e => set('logo_url', e.target.value)} placeholder="HTTPS://LOGO_SHARD_LINK" />
                                    </div>
                                    <div className="space-y-4">
                                        <label className={labelClass}>CINEMATIC_BANNER_UPLINK (URL)</label>
                                        <input className={inputClass} value={form.banner_url} onChange={e => set('banner_url', e.target.value)} placeholder="HTTPS://BANNER_SHARD_LINK" />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className={labelClass}>SYNOPSIS_BITSTREAM (SHORT DESC)</label>
                                    <textarea className={inputClass} rows={3} value={form.short_description} onChange={e => set('short_description', e.target.value)} placeholder="INITIATING_CORE_SUMMARY..." />
                                </div>
                                <div className="space-y-8">
                                    <div className="space-y-4">
                                        <label className={labelClass}>NODE_COMPATIBILITY (PLATFORMS)</label>
                                        <div className="flex flex-wrap gap-3">
                                            {PLATFORMS.map(p => (
                                                <button key={p} onClick={() => togglePlatform(p)}
                                                    className={`px-6 py-3 rounded-[1.2rem] text-[9px] font-black uppercase tracking-[0.3em] border-2 transition-all italic leading-none ${form.platforms.includes(p) ? 'bg-[var(--theme-primary)] text-white border-[var(--theme-primary)] shadow-4xl scale-110' : 'bg-transparent text-[var(--theme-text-muted)] border-[var(--theme-border)] opacity-40 hover:opacity-100 hover:border-[var(--theme-primary)]/30'}`}>
                                                    {p.replace(' ', '_')}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <label className={labelClass}>ARCHETYPE_SYST (GENRES)</label>
                                        <div className="flex flex-wrap gap-3">
                                            {GENRES.map(g => (
                                                <button key={g} onClick={() => toggleGenre(g)}
                                                    className={`px-6 py-3 rounded-[1.2rem] text-[9px] font-black uppercase tracking-[0.3em] border-2 transition-all italic leading-none ${form.genres.includes(g) ? 'bg-[var(--theme-secondary)] text-white border-[var(--theme-secondary)] shadow-4xl scale-110' : 'bg-transparent text-[var(--theme-text-muted)] border-[var(--theme-border)] opacity-40 hover:opacity-100 hover:border-[var(--theme-secondary)]/30'}`}>
                                                    {g.toUpperCase()}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                                    <div className="space-y-4">
                                        <label className={labelClass}>ARCHITECT (DEVELOPER)</label>
                                        <input className={inputClass} value={form.developer} onChange={e => set('developer', e.target.value)} />
                                    </div>
                                    <div className="space-y-4">
                                        <label className={labelClass}>BROADCASTER (PUBLISHER)</label>
                                        <input className={inputClass} value={form.publisher} onChange={e => set('publisher', e.target.value)} />
                                    </div>
                                    <div className="space-y-4">
                                        <label className={labelClass}>GENESIS_STAMP (RELEASE DATE)</label>
                                        <input type="date" className={inputClass} value={form.release_date} onChange={e => set('release_date', e.target.value)} />
                                    </div>
                                </div>
                                <div className="p-8 bg-[var(--theme-primary-soft)] rounded-[2.5rem] border-2 border-[var(--theme-primary)]/20 flex items-center gap-6 group/feat shadow-inner">
                                    <div onClick={() => set('featured', !form.featured)} className={`w-14 h-14 rounded-2xl flex items-center justify-center cursor-pointer transition-all border-2 ${form.featured ? 'bg-[var(--theme-primary)] text-white border-[var(--theme-primary)] shadow-4xl scale-110' : 'bg-[var(--theme-card)] border-[var(--theme-border)] text-[var(--theme-text-muted)] opacity-40 hover:opacity-100'}`}>
                                        <FiStar size={24} fill={form.featured ? 'currentColor' : 'none'} strokeWidth={3} className={form.featured ? 'animate-pulse' : ''} />
                                    </div>
                                    <div className="flex flex-col">
                                         <label className="text-[14px] font-black text-[var(--theme-primary)] italic uppercase tracking-tighter cursor-pointer" onClick={() => set('featured', !form.featured)}>SET_CORE_FEATURED</label>
                                         <p className="text-[10px] font-black text-[var(--theme-text-muted)] uppercase tracking-widest opacity-40 italic">HIGHLIGHT_STAMP_v4_GLOBAL_MOD</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 1 && (
                            <div className="space-y-8">
                                <label className={labelClass}>LORE_BITSTREAM (STORYLINE)</label>
                                <textarea className={`${inputClass} min-h-[500px] py-10 font-mono tracking-normal normal-case opacity-90`} value={form.storyline} onChange={e => set('storyline', e.target.value)}
                                    placeholder="INITIATING_LORE_STREAM...
 
# ACT_01
Establishing temporal parameters...
 
## FACTION_OMEGA
Developing narrative nodes..." />
                            </div>
                        )}

                        {activeTab === 2 && (
                            <div className="space-y-12">
                                <div className="space-y-4">
                                    <label className={labelClass}>CORE_OPERATIONAL_LOGIC (MECHANICS)</label>
                                    <textarea className={inputClass} rows={5} value={form.mechanics} onChange={e => set('mechanics', e.target.value)} />
                                </div>
                                <div className="space-y-4">
                                    <label className={labelClass}>OPERATIONAL_MODES</label>
                                    <textarea className={inputClass} rows={5} value={form.modes} onChange={e => set('modes', e.target.value)} />
                                </div>
                                <div className="space-y-4">
                                    <label className={labelClass}>INPUT_PROTOCOLS (CONTROLS)</label>
                                    <textarea className={inputClass} rows={4} value={form.controls} onChange={e => set('controls', e.target.value)} />
                                </div>
                            </div>
                        )}

                        {activeTab === 3 && (
                            <div className="space-y-16">
                                <div className="space-y-8">
                                    <div className="flex justify-between items-center bg-[var(--theme-bg-alt)]/50 p-6 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-inner">
                                        <span className={labelClass.replace('mb-2.5', 'mb-0')}>VISUAL_SHARDS (SCREENSHOTS)</span>
                                        <button onClick={() => addListItem('screenshots', { url: '', caption: '', order: form.screenshots.length + 1 })}
                                            className="px-6 py-3 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-xl text-[10px] font-black uppercase tracking-[0.4em] italic leading-none hover:bg-[var(--theme-primary)] hover:text-white transition-all flex items-center gap-4 shadow-4xl">
                                            <FiPlus size={14} strokeWidth={3} /> ADD_SHARD
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-1 gap-6">
                                        {form.screenshots.map((ss, idx) => (
                                            <div key={idx} className="flex gap-6 items-start bg-[var(--theme-card)] p-6 rounded-[2rem] border-2 border-[var(--theme-border)] shadow-4xl group/shard hover:border-[var(--theme-primary)]/30 transition-all">
                                                <div className="flex-1 space-y-4">
                                                    <input className={inputClass} value={ss.url} onChange={e => updateListItem('screenshots', idx, 'url', e.target.value)} placeholder="IMAGE_SHARD_URL" />
                                                    <input className={inputClass} value={ss.caption} onChange={e => updateListItem('screenshots', idx, 'caption', e.target.value)} placeholder="SHARD_CAPTION" />
                                                </div>
                                                <button onClick={() => removeListItem('screenshots', idx)} className="w-16 h-16 bg-[var(--status-error-soft)] text-[var(--status-error)] rounded-2xl flex items-center justify-center hover:bg-[var(--status-error)] hover:text-white transition-all border-2 border-[var(--status-error)]/10"><FiTrash2 size={24} strokeWidth={3} /></button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-8 border-t-2 border-dashed border-[var(--theme-border)]/50 pt-16">
                                    <div className="flex justify-between items-center bg-[var(--theme-bg-alt)]/50 p-6 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-inner">
                                        <span className={labelClass.replace('mb-2.5', 'mb-0')}>CHRONO_TRAILERS</span>
                                        <button onClick={() => addListItem('trailers', { url: '', title: '', platform: 'YouTube' })}
                                            className="px-6 py-3 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-xl text-[10px] font-black uppercase tracking-[0.4em] italic leading-none hover:bg-[var(--theme-secondary)] hover:text-white transition-all flex items-center gap-4 shadow-4xl">
                                            <FiVideo size={14} strokeWidth={3} /> ADD_SEQUENCE
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-1 gap-6">
                                        {form.trailers.map((tr, idx) => (
                                            <div key={idx} className="flex gap-6 items-start bg-[var(--theme-card)] p-6 rounded-[2rem] border-2 border-[var(--theme-border)] shadow-4xl group/trailer hover:border-[var(--theme-secondary)]/30 transition-all">
                                                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
                                                    <input className={`${inputClass} md:col-span-2`} value={tr.url} onChange={e => updateListItem('trailers', idx, 'url', e.target.value)} placeholder="VIDEO_SHARD_URL" />
                                                    <input className={inputClass} value={tr.title} onChange={e => updateListItem('trailers', idx, 'title', e.target.value)} placeholder="SEQUENCE_TITLE" />
                                                </div>
                                                <button onClick={() => removeListItem('trailers', idx)} className="w-16 h-16 bg-[var(--status-error-soft)] text-[var(--status-error)] rounded-2xl flex items-center justify-center hover:bg-[var(--status-error)] hover:text-white transition-all border-2 border-[var(--status-error)]/10"><FiTrash2 size={24} strokeWidth={3} /></button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 4 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                                {[['MINIMUM_SPEC_NODE', 'min'], ['RECOM_SPEC_NODE', 'rec']].map(([label, prefix]) => (
                                    <div key={prefix} className="space-y-12">
                                        <h3 className="text-xl font-black uppercase tracking-tighter italic text-[var(--theme-primary)] opacity-60 flex items-center gap-6"><FiCpu /> {label}</h3>
                                        <div className="space-y-6">
                                            {['os', 'cpu', 'gpu', 'ram', 'storage', 'directx'].map(field => (
                                                <div key={field} className="space-y-4">
                                                    <label className={labelClass}>{field.toUpperCase()}_UNIT</label>
                                                    <input className={inputClass} value={form[`${prefix}_${field}`]} onChange={e => set(`${prefix}_${field}`, e.target.value)} />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 5 && (
                            <div className="space-y-16">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                                    <div className="space-y-4">
                                        <label className={labelClass}>AGGREGATE_SCORE (0-10)</label>
                                        <input type="number" min={0} max={10} step={0.1} className={inputClass} value={form.aggregate_score} onChange={e => set('aggregate_score', e.target.value)} />
                                    </div>
                                    <div className="space-y-4">
                                        <label className={labelClass}>METACRITIC_SCORE</label>
                                        <input type="number" min={0} max={100} className={inputClass} value={form.metacritic} onChange={e => set('metacritic', e.target.value)} />
                                    </div>
                                    <div className="space-y-4">
                                        <label className={labelClass}>OPENCRITIC_SCORE</label>
                                        <input type="number" min={0} max={100} className={inputClass} value={form.opencritic} onChange={e => set('opencritic', e.target.value)} />
                                    </div>
                                </div>
                                <div className="space-y-8 border-t-2 border-dashed border-[var(--theme-border)]/50 pt-16">
                                    <div className="flex justify-between items-center bg-[var(--theme-bg-alt)]/50 p-6 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-inner">
                                        <span className={labelClass.replace('mb-2.5', 'mb-0')}>EXPERT_ADJUDICATION (REVIEWS)</span>
                                        <button onClick={() => addListItem('expert_reviews', { source: '', quote: '', rating: '', url: '' })}
                                            className="px-6 py-3 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-xl text-[10px] font-black uppercase tracking-[0.4em] italic leading-none hover:bg-[var(--theme-primary)] hover:text-white transition-all flex items-center gap-4 shadow-4xl">
                                            <FiPlus size={14} strokeWidth={3} /> ADD_JUDGMENT
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-1 gap-6">
                                        {form.expert_reviews.map((rev, idx) => (
                                            <div key={idx} className="p-10 bg-[var(--theme-card)] rounded-[3rem] border-2 border-[var(--theme-border)] shadow-4xl space-y-8 group/review hover:border-[var(--theme-primary)]/30 transition-all">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-[10px] font-black uppercase tracking-[0.6em] text-[var(--theme-primary)] italic opacity-40">PROTOCOL_JUDGMENT_#{idx + 1}</span>
                                                    <button onClick={() => removeListItem('expert_reviews', idx)} className="w-12 h-12 bg-[var(--status-error-soft)] text-[var(--status-error)] rounded-xl flex items-center justify-center hover:bg-[var(--status-error)] hover:text-white transition-all border-2 border-[var(--status-error)]/5"><FiTrash2 size={20} strokeWidth={3} /></button>
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    <input className={inputClass} value={rev.source} onChange={e => updateListItem('expert_reviews', idx, 'source', e.target.value)} placeholder="SOURCE_IGN..." />
                                                    <input className={inputClass} value={rev.rating} onChange={e => updateListItem('expert_reviews', idx, 'rating', e.target.value)} placeholder="RATING_v4..." />
                                                </div>
                                                <input className={inputClass} value={rev.quote} onChange={e => updateListItem('expert_reviews', idx, 'quote', e.target.value)} placeholder="JUDGMENT_BITSTREAM..." />
                                                <input className={inputClass} value={rev.url} onChange={e => updateListItem('expert_reviews', idx, 'url', e.target.value)} placeholder="SOURCE_LINK_UPLINK" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 6 && (
                            <div className="space-y-16">
                                <div className="space-y-8">
                                    <div className="flex justify-between items-center bg-[var(--theme-bg-alt)]/50 p-6 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-inner">
                                        <span className={labelClass.replace('mb-2.5', 'mb-0')}>DLC_EXPANSIONS</span>
                                        <button onClick={() => addListItem('dlc', { name: '', price: '', release_date: '' })} className="px-6 py-3 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-xl text-[10px] font-black uppercase tracking-[0.4em] italic leading-none hover:bg-[var(--theme-primary)] hover:text-white transition-all flex items-center gap-4 shadow-4xl"><FiPlus size={14} strokeWidth={3} /> ADD_SUB_SHARD</button>
                                    </div>
                                    <div className="grid grid-cols-1 gap-6">
                                        {form.dlc.map((d, idx) => (
                                            <div key={idx} className="flex gap-6 items-start bg-[var(--theme-card)] p-8 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-4xl group/dlc hover:border-[var(--theme-primary)]/30 transition-all">
                                                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
                                                    <input className={`${inputClass} md:col-span-1`} value={d.name} onChange={e => updateListItem('dlc', idx, 'name', e.target.value)} placeholder="DLC_SIGNATURE" />
                                                    <input className={inputClass} value={d.price} onChange={e => updateListItem('dlc', idx, 'price', e.target.value)} placeholder="UNIT_VAL" />
                                                    <input type="date" className={inputClass} value={d.release_date} onChange={e => updateListItem('dlc', idx, 'release_date', e.target.value)} />
                                                </div>
                                                <button onClick={() => removeListItem('dlc', idx)} className="w-14 h-14 bg-[var(--status-error-soft)] text-[var(--status-error)] rounded-xl flex items-center justify-center hover:bg-[var(--status-error)] hover:text-white transition-all border-2 border-[var(--status-error)]/5"><FiTrash2 size={20} strokeWidth={3} /></button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-8 border-t-2 border-dashed border-[var(--theme-border)]/50 pt-16">
                                    <div className="flex justify-between items-center bg-[var(--theme-bg-alt)]/50 p-6 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-inner">
                                        <span className={labelClass.replace('mb-2.5', 'mb-0')}>TRANSACTION_UPLINKS (STORES)</span>
                                        <button onClick={() => addListItem('purchase_links', { platform: '', url: '', price: '' })} className="px-6 py-3 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-xl text-[10px] font-black uppercase tracking-[0.4em] italic leading-none hover:bg-[var(--theme-secondary)] hover:text-white transition-all flex items-center gap-4 shadow-4xl"><FiPlus size={14} strokeWidth={3} /> ADD_STORE_NODE</button>
                                    </div>
                                    <div className="grid grid-cols-1 gap-6">
                                        {form.purchase_links.map((pl, idx) => (
                                            <div key={idx} className="flex gap-6 items-start bg-[var(--theme-card)] p-8 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-4xl group/link hover:border-[var(--theme-secondary)]/30 transition-all">
                                                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
                                                    <input className={inputClass} value={pl.platform} onChange={e => updateListItem('purchase_links', idx, 'platform', e.target.value)} placeholder="STORE_NAME" />
                                                    <input className={inputClass} value={pl.price} onChange={e => updateListItem('purchase_links', idx, 'price', e.target.value)} placeholder="UNIT_VAL" />
                                                    <input className={inputClass} value={pl.url} onChange={e => updateListItem('purchase_links', idx, 'url', e.target.value)} placeholder="STORE_UPLINK" />
                                                </div>
                                                <button onClick={() => removeListItem('purchase_links', idx)} className="w-14 h-14 bg-[var(--status-error-soft)] text-[var(--status-error)] rounded-xl flex items-center justify-center hover:bg-[var(--status-error)] hover:text-white transition-all border-2 border-[var(--status-error)]/5"><FiTrash2 size={20} strokeWidth={3} /></button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 7 && (
                            <div className="space-y-12">
                                <div className="space-y-4">
                                    <label className={labelClass}>META_TITLE_SHARD</label>
                                    <input className={inputClass} value={form.meta_title} onChange={e => set('meta_title', e.target.value)} />
                                    <p className="text-[10px] font-black text-[var(--theme-primary)] opacity-40 uppercase italic tracking-widest">{(form.meta_title || '').length}/60_STAMP_RECOMMENDED</p>
                                </div>
                                <div className="space-y-4">
                                    <label className={labelClass}>META_DESC_PAYLOAD</label>
                                    <textarea className={`${inputClass} min-h-[150px] py-10 italic`} rows={4} value={form.meta_description} onChange={e => set('meta_description', e.target.value)} />
                                    <p className="text-[10px] font-black text-[var(--theme-primary)] opacity-40 uppercase italic tracking-widest">{(form.meta_description || '').length}/160_STAMP_RECOMMENDED</p>
                                </div>
                                <div className="space-y-4">
                                    <label className={labelClass}>OG_VISUAL_SHARD (OG IMAGE URL)</label>
                                    <input className={inputClass} value={form.og_image_url} onChange={e => set('og_image_url', e.target.value)} />
                                </div>
                            </div>
                        )}

                        {activeTab === 8 && (
                            <div className="flex flex-col items-center gap-16">
                                <div className="flex items-center gap-6">
                                    <FiEye size={24} className="text-[var(--theme-primary)] animate-pulse" />
                                    <h3 className="text-xl font-black italic text-[var(--theme-text)] uppercase tracking-[0.4em] opacity-40">GZONESPHERE_BIT_PREVIEW</h3>
                                </div>
                                <div className="w-full max-w-2xl bg-[var(--theme-bg)] rounded-[4rem] overflow-hidden shadow-6xl border-4 border-[var(--theme-border)] group/card hover:border-[var(--theme-primary)] transition-all">
                                    <div className="relative h-[400px]">
                                        {form.banner_url ? (
                                            <img src={form.banner_url} alt="Banner" className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-[10s]" />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-[var(--theme-primary)]/20 to-[var(--theme-secondary)]/20 flex items-center justify-center">
                                                <FiLayers size={100} className="text-[var(--theme-text)] opacity-[0.05]" />
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-bg)] via-[var(--theme-bg)]/40 to-transparent flex flex-col justify-end p-16">
                                            {form.featured && <span className="text-[12px] font-black uppercase tracking-[0.8em] text-[var(--status-warning)] mb-6 block drop-shadow-lg">★ CORE_FEATURED</span>}
                                            <h3 className="text-6xl md:text-8xl font-black text-[var(--theme-text)] mb-4 italic tracking-tighter uppercase leading-[0.8]">{form.title || 'ARCHETYPE_NULL'}</h3>
                                            <div className="flex items-center gap-6 text-[11px] font-black text-[var(--theme-text-muted)] uppercase tracking-[0.4em] italic opacity-60">
                                                <span>{form.developer || 'UNKNOWN_ARCHITECT'}</span>
                                                <div className="w-2 h-2 bg-[var(--theme-primary)] rounded-full" />
                                                <span>{form.release_date || 'TBA_STAMP'}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-16 space-y-12">
                                        <p className="text-2xl font-black text-[var(--theme-text)]/70 italic leading-tight uppercase tracking-tighter ">{form.short_description || 'INITIATING_CORE_SUMMARY...'}</p>
                                        <div className="flex flex-wrap gap-4">
                                            {form.genres.slice(0, 4).map(g => (
                                                <span key={g} className="px-6 py-2.5 bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] text-[10px] font-black uppercase tracking-[0.4em] rounded-full border-2 border-[var(--theme-border)] italic leading-none">{g}</span>
                                            ))}
                                        </div>
                                        <div className="pt-12 border-t-4 border-dashed border-[var(--theme-border)] flex items-center justify-between">
                                            <div className="flex gap-4">
                                                {form.platforms.slice(0, 3).map(p => (
                                                    <div key={p} className="p-4 bg-[var(--theme-primary)] text-white rounded-2xl shadow-4xl hover:scale-110 transition-transform cursor-help" title={p}>
                                                         {p === 'PC' ? <FiMonitor /> : <FiLayers />}
                                                    </div>
                                                ))}
                                            </div>
                                            {form.aggregate_score && (
                                                <div className="flex flex-col items-end">
                                                    <span className="text-[10px] font-black text-[var(--theme-primary)] uppercase tracking-[0.4em] italic opacity-60 mb-2">SCORE_INTENSITY</span>
                                                    <span className="text-6xl font-black text-[var(--theme-text)] italic tracking-tighter leading-none">{form.aggregate_score}<span className="text-2xl opacity-20">/10</span></span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>

                <div className="mt-20 pt-16 border-t-4 border-dashed border-[var(--theme-border)] flex justify-between relative z-10">
                    <button 
                        onClick={() => setActiveTab(prev => Math.max(0, prev - 1))} 
                        disabled={activeTab === 0} 
                        className="px-12 py-6 bg-[var(--theme-bg-alt)]/50 text-[var(--theme-text-muted)] rounded-[2rem] text-[10px] font-black uppercase tracking-[0.6em] italic border-2 border-[var(--theme-border)] hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/30 transition-all disabled:opacity-20 shadow-inner group/prev"
                    >
                        <FiArrowLeft size={16} strokeWidth={3} className="inline mr-4 group-hover/prev:-translate-x-2 transition-transform" /> PREV_SEQUENCE
                    </button>
                    {activeTab < TABS.length - 1 ? (
                        <button 
                            onClick={() => setActiveTab(prev => prev + 1)} 
                            className="px-12 py-6 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-[2rem] text-[10px] font-black uppercase tracking-[0.6em] italic border-4 border-white/5 hover:bg-[var(--theme-primary)] hover:text-white hover:scale-[1.05] active:scale-95 transition-all shadow-4xl group/next"
                        >
                            NEXT_SEQUENCE <FiArrowLeft size={16} strokeWidth={3} className="inline ml-4 rotate-180 group-hover/next:translate-x-2 transition-transform" />
                        </button>
                    ) : (
                        <button 
                            onClick={() => handleSave(true)} 
                            disabled={saving} 
                            className="px-16 py-7 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-[2.5rem] text-[12px] font-black uppercase tracking-[0.6em] italic border-2 border-[var(--theme-border)] hover:bg-[var(--theme-primary)] hover:text-white hover:scale-[1.05] active:scale-95 transition-all shadow-6xl border-4 border-white/5 group/init"
                        >
                            <FiSend size={20} strokeWidth={3} className="inline mr-4 group-hover/init:translate-x-2 transition-transform" /> INITIATE_GZONESPHERE_GLOBAL
                        </button>
                    )}
                </div>
            </main>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mt-20 mx-2 relative z-10">
                 <TelemetryCard label="GENESIS_SYST_HEALTH" value="OPTIMAL" icon={<FiCpu />} color="var(--status-success)" />
                 <TelemetryCard label="RESOURCE_ALLOCATION" value="DYNAMIC" icon={<FiGrid />} color="var(--theme-primary)" />
                 <TelemetryCard label="METADATA_COMPLIANCE" value="100%" icon={<FiHash />} color="var(--status-warning)" />
                 <TelemetryCard label="PULSE_SYNC_STAMP" value="v4.0_GEN" icon={<FiZap />} color="var(--theme-secondary)" />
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
