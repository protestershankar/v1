import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
    FiFileText, FiArrowLeft, FiSave, FiSend, FiTerminal, FiActivity, 
    FiGlobe, FiLayers, FiHash, FiZap, FiCpu, FiGrid, FiSettings, FiTrash2, FiPlus, FiImage, FiExternalLink
} from 'react-icons/fi';
import { useToast } from '@/shared/components/Toast';
import { mockApiService } from '@services/mockApiService';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = ['Industry', 'Reviews', 'Technology', 'Esports', 'Game Dev', 'Culture', 'Opinion', 'Guides'];
const STATUS_OPTIONS = ['Draft', 'Published', 'Archived'];

function slugify(str) {
    return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

const defaultForm = {
    title: '', slug: '', featured_image_url: '', category: 'Industry', tags: '',
    author: 'Gzone Admin', body: '', meta_title: '', meta_description: '',
    status: 'Draft', scheduled_at: '',
};

export default function BlogCreate() {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [form, setForm] = useState(defaultForm);
    const [saving, setSaving] = useState(false);

    const set = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

    const handleTitleChange = (e) => {
        const title = e.target.value;
        setForm(prev => ({ ...prev, title, slug: slugify(title) }));
    };

    const handleSave = async (publish = false) => {
        if (!form.title) { showToast('Blog title is required', 'error'); return; }
        setSaving(true);
        try {
            const payload = {
                ...form,
                status: publish ? 'Published' : form.status,
                updated: new Date().toISOString().slice(0, 10),
                likes: 0,
            };
            await mockApiService.addBlog(payload);
            showToast(publish ? 'Blog published!' : 'Draft saved!', 'success');
            navigate('/admin/blogs');
        } catch {
            showToast('Failed to save blog', 'error');
        } finally {
            setSaving(false);
        }
    };

    const inputClass = "w-full bg-[var(--theme-bg-alt)]/50 border-2 border-[var(--theme-border)] rounded-2xl px-6 py-4 text-sm font-black italic text-[var(--theme-text)] outline-none focus:border-[var(--theme-primary)] focus:ring-4 focus:ring-[var(--theme-primary)]/10 transition-all placeholder:text-[var(--theme-text-muted)] placeholder:opacity-20 uppercase tracking-widest animate-[fadeIn_0.5s_ease-out]";
    const labelClass = "block text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] mb-2.5 italic opacity-40 leading-none";

    return (
        <div className="space-y-16 pb-40 relative min-h-screen">
            <Helmet><title>Broadcast Genesis Initiation | GzoneSphere Admin</title></Helmet>
            
            {/* Cinematic Background Artifacts */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[10%] right-[-5%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[180px] rounded-full" />
                <div className="absolute bottom-[5%] left-[-10%] w-[50%] h-[50%] bg-[var(--theme-secondary)]/5 blur-[150px] rounded-full" />
            </div>

            <header className="flex flex-col md:flex-row md:items-end justify-between gap-12 relative z-10 px-2">
                <div className="flex items-center gap-10">
                    <button
                        onClick={() => navigate('/admin/blogs')}
                        className="w-16 h-16 bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[1.8rem] border-2 border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/30 transition-all shadow-4xl hover:scale-110 active:scale-95 group"
                    >
                        <FiArrowLeft size={24} strokeWidth={3} className="group-hover:-translate-x-1 transition-transform" />
                    </button>
                    <div className="space-y-8">
                        <div className="flex items-center gap-6 group">
                            <div className="w-16 h-1 bg-[var(--theme-secondary)] rounded-full animate-pulse-slow shadow-[0_0_15px_rgba(var(--theme-secondary-rgb),0.5)]" />
                            <span className="text-[12px] font-black uppercase tracking-[0.8em] text-[var(--theme-secondary)] italic leading-none opacity-80">v4.08_BROADCAST_GENESIS</span>
                        </div>
                        <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter italic leading-[0.8] text-[var(--theme-text)]">Pulse <br/><span className="text-transparent text-stroke-thin opacity-20">CONSTRUCTION</span></h1>
                    </div>
                </div>

                <div className="flex bg-[var(--theme-card)]/80 backdrop-blur-3xl p-3 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-4xl gap-4 relative z-10">
                    <button onClick={() => handleSave(false)} disabled={saving} className="flex items-center gap-4 px-8 py-5 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] hover:bg-[var(--theme-bg-alt)] hover:text-[var(--theme-text)] transition-all italic leading-none group/save shadow-inner">
                        <FiSave size={16} strokeWidth={3} className="group-hover/save:scale-110 transition-transform" /> SAVE_DRAFT
                    </button>
                    <button onClick={() => handleSave(true)} disabled={saving} className="bg-[var(--theme-text)] text-[var(--theme-bg)] px-10 py-5 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.4em] italic hover:bg-[var(--theme-primary)] hover:text-white hover:scale-105 active:scale-95 transition-all flex items-center gap-4 shadow-4xl border-4 border-white/5 font-black group/pub">
                        <FiSend size={18} strokeWidth={3} className="group-hover/pub:translate-x-1 transition-transform" /> BROADCAST_LIVE
                    </button>
                </div>
            </header>

            <main className="grid grid-cols-1 lg:grid-cols-3 gap-10 relative z-10 mx-2">
                {/* Main Content Forge */}
                <div className="lg:col-span-2 space-y-10">
                    <section className="bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[3.5rem] border-2 border-[var(--theme-border)] p-12 md:p-16 shadow-4xl relative overflow-hidden group/forge">
                        <FiTerminal size={600} className="absolute bottom-[-150px] left-[-250px] text-[var(--theme-text)] opacity-[0.01] -rotate-12 group-hover/forge:rotate-0 transition-transform duration-[20s] pointer-events-none" />
                        <div className="space-y-12 relative z-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-4">
                                    <label className={labelClass}>BROADCAST_TITLE_SIGNATURE *</label>
                                    <input className={inputClass} value={form.title} onChange={handleTitleChange} placeholder="ENTER_HEADLINE_PULSE..." />
                                </div>
                                <div className="space-y-4 opacity-60">
                                    <label className={labelClass}>SHARD_SLUG (AUTO_GENS)</label>
                                    <input className={inputClass} value={form.slug} onChange={e => set('slug', e.target.value)} placeholder="AUTO-GENERATED-FROM-TITLE" />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center mb-2">
                                    <label className={labelClass}>TRANSMISSION_PAYLOAD (BODY)</label>
                                    <span className="text-[10px] font-black text-[var(--theme-primary)] opacity-40 uppercase italic tabular-nums">{form.body.length}_BITS</span>
                                </div>
                                <textarea className={`${inputClass} min-h-[600px] py-8 resize-none font-mono tracking-normal normal-case opacity-90`} value={form.body} onChange={e => set('body', e.target.value)}
                                    placeholder="INITIATING_CORE_LOG_STREAM...
 
# HEADER_01
Establishing mission objectives...
 
## HEADER_02
Defining modular parameters...
 
**BOLD_STATE**, *ITALIC_SHARD*
 
- NODE_ALPHA
- NODE_BETA
 
> TRANSMISSION_OVERRIDE_ACTIVE" />
                            </div>
                        </div>
                    </section>

                    {/* SEO Deck */}
                    <section className="bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[3rem] border-2 border-[var(--theme-border)] p-12 shadow-4xl space-y-10">
                        <div className="flex items-center gap-6">
                            <FiGlobe size={24} className="text-[var(--theme-primary)] opacity-40" />
                            <h3 className="text-xl font-black italic text-[var(--theme-text)] uppercase tracking-tighter opacity-40">SEARCH_ENGINE_OPTIMIZATION_SYNC</h3>
                        </div>
                        <div className="grid grid-cols-1 gap-10">
                            <div className="space-y-4">
                                <label className={labelClass}>META_TITLE_SHARD <span className="text-[var(--theme-primary)] opacity-40">{(form.meta_title || form.title).length}/60_STAMP</span></label>
                                <input className={inputClass} value={form.meta_title} onChange={e => set('meta_title', e.target.value)} placeholder={`${form.title || 'BROADCAST_PULSE'} | GZONESPHERE`} />
                            </div>
                            <div className="space-y-4">
                                <label className={labelClass}>META_DESC_PAYLOAD <span className="text-[var(--theme-primary)] opacity-40">{form.meta_description.length}/160_STAMP</span></label>
                                <textarea className={`${inputClass} min-h-[120px] py-6 resize-none italic`} value={form.meta_description} onChange={e => set('meta_description', e.target.value)} placeholder="ENTER_COMPELLING_SEARCH_PROTOCOL..." />
                            </div>
                        </div>
                    </section>
                </div>

                {/* Tactical Sidebar */}
                <div className="space-y-10">
                    {/* Status Orchestration */}
                    <section className="bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[3rem] border-2 border-[var(--theme-border)] p-10 shadow-4xl space-y-10 group/status">
                        <h3 className="text-[11px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic leading-none opacity-40 flex items-center gap-4 group-hover/status:text-[var(--theme-primary)] transition-colors"><FiActivity /> PUBLISH_PROTOCOL</h3>
                        <div className="space-y-6">
                            <div className="space-y-4">
                                <label className={labelClass}>PROTOCOL_STATE</label>
                                <div className="space-y-3">
                                    {STATUS_OPTIONS.map(s => (
                                        <button key={s} onClick={() => set('status', s)}
                                            className={`w-full px-8 py-4 rounded-[1.5rem] border-2 text-left text-[11px] font-black uppercase tracking-[0.4em] transition-all italic leading-none flex items-center justify-between ${form.status === s ? 'border-[var(--theme-primary)] bg-[var(--theme-primary-soft)] text-[var(--theme-primary)] shadow-4xl' : 'border-[var(--theme-border)] text-[var(--theme-text-muted)] opacity-40 hover:opacity-100'}`}>
                                            {s.toUpperCase()}
                                            {form.status === s && <FiHash className="animate-pulse" />}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-4">
                                <label className={labelClass}>CHRONO_SCHEDULED_STAMP</label>
                                <input type="datetime-local" className={inputClass} value={form.scheduled_at} onChange={e => set('scheduled_at', e.target.value)} />
                            </div>
                        </div>
                    </section>

                    {/* Metadata Forge */}
                    <section className="bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[3rem] border-2 border-[var(--theme-border)] p-10 shadow-4xl space-y-10">
                        <h3 className="text-[11px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic leading-none opacity-40 flex items-center gap-4"><FiLayers /> TRANSMISSION_DEETS</h3>
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <label className={labelClass}>DOMAIN_DOMAIN_SYNC</label>
                                <select className={inputClass} value={form.category} onChange={e => set('category', e.target.value)}>
                                    {CATEGORIES.map(c => <option key={c} value={c} className="bg-[var(--theme-card)]">{c.toUpperCase()}_DOMAIN</option>)}
                                </select>
                            </div>
                            <div className="space-y-4">
                                <label className={labelClass}>OPERATIVE_SIGNATURE (AUTHOR)</label>
                                <input className={inputClass} value={form.author} onChange={e => set('author', e.target.value)} />
                            </div>
                            <div className="space-y-4">
                                <label className={labelClass}>TAG_SHARDS (CSV_PROTO)</label>
                                <input className={inputClass} value={form.tags} onChange={e => set('tags', e.target.value)} placeholder="GAMING, ESPORTS, 2026..." />
                            </div>
                        </div>
                    </section>

                    {/* Media Shard Forge */}
                    <section className="bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[3rem] border-2 border-[var(--theme-border)] p-10 shadow-4xl space-y-8 group/media">
                        <h3 className="text-[11px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic leading-none opacity-40 flex items-center gap-4 group-hover/media:text-[var(--theme-primary)] transition-colors"><FiImage /> MEDIA_INTELLIGENCE</h3>
                        <div className="space-y-6">
                            <div className="space-y-4">
                                <label className={labelClass}>FEATURED_PULSE_UPLINK (URL)</label>
                                <input className={inputClass} value={form.featured_image_url} onChange={e => set('featured_image_url', e.target.value)} placeholder="HTTPS://IMAGE_SHARD_LINK.PNG" />
                                <AnimatePresence>
                                    {form.featured_image_url && (
                                        <motion.div 
                                            initial={{ opacity: 0, scale: 0.9 }} 
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="mt-6 w-full h-[200px] rounded-[2rem] border-2 border-[var(--theme-border)] overflow-hidden shadow-4xl group/preview"
                                        >
                                            <img src={form.featured_image_url} alt="shard_preview" className="w-full h-full object-cover group-hover/preview:scale-110 transition-transform duration-[5s]" onError={e => e.target.style.display = 'none'} />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-bg)]/80 to-transparent flex items-end p-6">
                                                 <span className="text-[8px] font-black uppercase tracking-[0.4em] text-white italic opacity-40">UPLINK_STABLE_v4</span>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </section>

                    {/* Strategic Operations Area */}
                    <div className="space-y-4 p-4 bg-[var(--theme-bg-alt)]/50 rounded-[3.5rem] border-2 border-[var(--theme-border)] shadow-inner">
                        <button onClick={() => handleSave(false)} disabled={saving} className="w-full bg-[var(--theme-card)]/80 text-[var(--theme-text-muted)] border-2 border-[var(--theme-border)] py-6 rounded-[2rem] text-[10px] font-black uppercase tracking-[0.5em] italic flex items-center justify-center gap-6 hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/30 hover:bg-[var(--theme-card)] transition-all shadow-4xl group/draft_btn">
                            <FiSave size={18} strokeWidth={3} className="group-hover/draft_btn:scale-110 transition-transform" /> SAVE_DRAFT_SHARD
                        </button>
                        <button onClick={() => handleSave(true)} disabled={saving} className="w-full bg-[var(--theme-text)] text-[var(--theme-bg)] py-7 rounded-[2.2rem] text-[11px] font-black uppercase tracking-[0.6em] italic flex items-center justify-center gap-6 hover:bg-[var(--theme-primary)] hover:text-white hover:scale-[1.02] active:scale-95 transition-all shadow-4xl border-4 border-white/5 group/pub_btn">
                            <FiSend size={20} strokeWidth={3} className="group-hover/pub_btn:translate-x-2 transition-transform" /> INITIATE_BROADCAST
                        </button>
                    </div>
                </div>
            </main>

            {/* Global Telemetry Artifacts */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mx-2 relative z-10">
                 <TelemetryCard label="GENESIS_SYST_HEALTH" value="OPTIMAL" icon={<FiCpu />} color="var(--status-success)" />
                 <TelemetryCard label="TRANS_THROUGHPUT" value="4.8 GB/S" icon={<FiGlobe />} color="var(--theme-primary)" />
                 <TelemetryCard label="METADATA_COMPLIANCE" value="100%" icon={<FiSettings />} color="var(--status-warning)" />
                 <TelemetryCard label="PULSE_SYNC_STAMP" value="v4.0_NEW" icon={<FiHash />} color="var(--theme-secondary)" />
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
