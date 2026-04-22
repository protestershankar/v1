import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
    FiArrowRight, FiCheckCircle, FiPlus, FiTrash2, 
    FiAward, FiLayers, FiZap, FiCpu, FiShield, FiTarget, FiActivity, FiTerminal, FiHash, FiGlobe
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const FACADE_SCHEMAS = {
    GCreation: {
        title: 'Developer Persona',
        colorClass: 'text-[var(--theme-primary)]',
        fields: [
            { id: 'engine', label: 'PRIMARY_CORE_ENGINE', type: 'select', options: ['Unreal Engine', 'Unity', 'Godot', 'Custom Engine'] },
            { id: 'role', label: 'OPERATIONAL_ROLE', type: 'select', options: ['Gameplay Developer', 'Environment Artist', 'VFX Artist', 'Producer'] },
            { id: 'portfolio_url', label: 'PORTFOLIO_URL', type: 'url', placeholder: 'HTTPS://GITHUB.COM/YOUR-REPO' },
        ],
        skillLabel: 'VERIFIED_TECH_STACK',
    },
    Esports: {
        title: 'Athlete Persona',
        colorClass: 'text-[var(--theme-secondary)]',
        fields: [
            { id: 'game', label: 'PRIMARY_GAME', type: 'select', options: ['Valorant', 'Counter-Strike 2', 'League of Legends', 'Dota 2'] },
            { id: 'ign', label: 'BATTLE_SIGNATURE_ID', type: 'text', placeholder: 'FAKER#1234' },
            { id: 'platform', label: 'PRIMARY_SYNC_PLATFORM', type: 'select', options: ['PC', 'Console', 'Mobile'] },
        ],
        skillLabel: 'VERIFIED_PERFORMANCE_METRICS',
    },
};

const FacadeInitialization = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const persona = location.state?.persona || 'General';
    const schema = FACADE_SCHEMAS[persona] || { 
        title: 'Network Persona', 
        colorClass: 'text-[var(--theme-primary)]', 
        fields: [{ id: 'bio', label: 'IDENTITY_BRIEFING', type: 'textarea', placeholder: 'DESCRIBE YOUR CONTRIBUTION TO THE SPHERE.' }],
        skillLabel: 'VERIFIED_TRACES'
    };

    const [form, setForm] = useState({});
    const [skills, setSkills] = useState([]);
    const [newSkill, setNewSkill] = useState('');

    const addSkill = () => {
        if (newSkill && !skills.includes(newSkill)) {
            setSkills([...skills, newSkill]);
            setNewSkill('');
        }
    };

    const handleComplete = () => {
        navigate('/onboarding/sub-profiles');
    };

    const removeSkill = (s) => setSkills(skills.filter(sk => sk !== s));

    return (
        <div className="min-h-screen bg-[var(--theme-bg)] flex flex-col items-center justify-center py-32 px-6 relative overflow-hidden selection:bg-[var(--theme-primary)]/30">
            {/* Cinematic Background Artifacts */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-[var(--theme-primary)]/5 blur-[180px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-[var(--theme-secondary)]/5 blur-[150px] rounded-full" />
            </div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.98, y: 50 }} 
                animate={{ opacity: 1, scale: 1, y: 0 }} 
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-5xl w-full space-y-20 relative z-10"
            >
                <header className="space-y-10 text-center md:text-left px-4">
                    <div className="inline-flex items-center gap-6 px-8 py-3 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] text-[11px] font-black uppercase tracking-[0.6em] rounded-full border-2 border-[var(--theme-primary)]/20 italic shadow-4xl animate-pulse-slow">
                        <FiCpu className="animate-spin-slow" strokeWidth={3} /> IDENTITY_PROTOCOL_INITIALIZATION // v4.08
                    </div>
                    <div className="space-y-6">
                        <h1 className="text-7xl md:text-[9rem] font-black uppercase tracking-tighter italic leading-[0.8] text-[var(--theme-text)]">
                            INITIALIZE <br />
                            <span className="text-transparent text-stroke-thin opacity-20">{schema.title.split(' ')[0]}.</span>
                        </h1>
                        <p className="text-[var(--theme-text-muted)] font-black uppercase tracking-[0.4em] text-[12px] italic opacity-40 max-w-2xl leading-relaxed">Verification protocol for primary artifacts and navigational skills within the {schema.title} network hub.</p>
                    </div>
                </header>

                <div className="space-y-16 bg-[var(--theme-card)]/80 backdrop-blur-3xl border-2 border-[var(--theme-border)] p-12 md:p-24 rounded-[5rem] shadow-4xl relative overflow-hidden group">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
                        {schema.fields.map(field => (
                            <div key={field.id} className="space-y-4">
                                <label className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic opacity-30 leading-none ml-2">{field.label}</label>
                                {field.type === 'select' ? (
                                    <div className="relative group/sel">
                                        <select 
                                            className="w-full bg-[var(--theme-bg-alt)]/50 border-2 border-[var(--theme-border)] px-10 py-6 rounded-[2rem] font-black text-[14px] uppercase tracking-widest outline-none focus:border-[var(--theme-primary)]/40 hover:border-[var(--theme-primary)]/20 transition-all appearance-none italic cursor-pointer shadow-inner"
                                            onChange={e => setForm({...form, [field.id]: e.target.value})}
                                        >
                                            <option value="" className="bg-[var(--theme-card)]">SELECT_{field.label.split('_')[0]}</option>
                                            {field.options.map(opt => <option key={opt} value={opt} className="bg-[var(--theme-card)]">{opt.toUpperCase()}</option>)}
                                        </select>
                                        <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--theme-primary)] opacity-40 group-hover/sel:opacity-100 transition-opacity">
                                            <FiLayers size={22} strokeWidth={3} />
                                        </div>
                                    </div>
                                ) : field.type === 'textarea' ? (
                                    <textarea 
                                        className="w-full bg-[var(--theme-bg-alt)]/50 border-2 border-[var(--theme-border)] px-10 py-7 rounded-[3rem] font-black text-[14px] uppercase tracking-widest outline-none focus:border-[var(--theme-primary)]/40 hover:border-[var(--theme-primary)]/20 transition-all h-56 italic placeholder:opacity-10 shadow-inner resize-none"
                                        placeholder={field.placeholder}
                                        onChange={e => setForm({...form, [field.id]: e.target.value})}
                                    />
                                ) : (
                                    <input 
                                        type={field.type}
                                        className="w-full bg-[var(--theme-bg-alt)]/50 border-2 border-[var(--theme-border)] px-10 py-6 rounded-[2rem] font-black text-[14px] uppercase tracking-widest outline-none focus:border-[var(--theme-primary)]/40 hover:border-[var(--theme-primary)]/20 transition-all italic placeholder:opacity-10 shadow-inner"
                                        placeholder={field.placeholder}
                                        onChange={e => setForm({...form, [field.id]: e.target.value})}
                                    />
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="space-y-8 pt-10 relative z-10 border-t-2 border-dashed border-[var(--theme-border)]/50">
                        <label className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic opacity-30 flex items-center gap-5 leading-none ml-2">
                            <FiAward className="text-[var(--theme-primary)]" size={20} strokeWidth={3} /> {schema.skillLabel}
                        </label>
                        <div className="flex gap-6">
                            <div className="flex-1 relative">
                                <FiHash className="absolute left-8 top-1/2 -translate-y-1/2 text-[var(--theme-primary)] opacity-30" size={22} strokeWidth={3} />
                                <input 
                                    type="text"
                                    value={newSkill}
                                    onChange={e => setNewSkill(e.target.value)}
                                    className="w-full bg-[var(--theme-bg-alt)]/50 border-2 border-[var(--theme-border)] pl-16 pr-10 py-6 rounded-[2rem] font-black text-[14px] uppercase tracking-widest outline-none focus:border-[var(--theme-primary)]/40 hover:border-[var(--theme-primary)]/20 transition-all italic placeholder:opacity-20 shadow-inner"
                                    placeholder="APPEND_DATA_TAGS (E.G. UNREAL, UNITY_v4)"
                                    onKeyPress={e => e.key === 'Enter' && addSkill()}
                                />
                            </div>
                            <button onClick={addSkill} className="w-20 h-20 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-[2rem] flex items-center justify-center shadow-4xl hover:bg-[var(--theme-primary)] hover:text-white hover:scale-110 active:scale-95 transition-all border-4 border-white/5">
                                <FiPlus size={36} strokeWidth={4} />
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-4 pt-4">
                            <AnimatePresence>
                                {skills.map((s, idx) => (
                                    <motion.div 
                                        key={s} 
                                        initial={{ opacity: 0, x: -20, scale: 0.8 }}
                                        animate={{ opacity: 1, x: 0, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        transition={{ delay: idx * 0.05 }}
                                        className="px-8 py-3 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] text-[11px] font-black uppercase tracking-[0.3em] rounded-2xl flex items-center gap-6 border-2 border-[var(--theme-primary)]/10 italic group/chip shadow-xl backdrop-blur-md"
                                    >
                                        <FiZap size={14} className="animate-pulse" strokeWidth={3} />
                                        {s} 
                                        <FiTrash2 className="cursor-pointer hover:text-[var(--status-error)] transition-colors ml-4 opacity-40 group-hover/chip:opacity-100" onClick={() => removeSkill(s)} strokeWidth={3} />
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>

                    <div className="pt-16 flex flex-col md:flex-row items-center justify-between gap-12 relative z-10 border-t-2 border-dashed border-[var(--theme-border)]/50">
                        <div className="flex items-center gap-8">
                             <div className="w-16 h-16 bg-[var(--status-success-soft)] rounded-[1.5rem] flex items-center justify-center text-[var(--status-success)] border-2 border-[var(--status-success)]/10 shadow-inner">
                                <FiCheckCircle size={32} strokeWidth={3} className="animate-pulse" />
                             </div>
                             <div className="space-y-2">
                                 <p className="text-[12px] font-black uppercase tracking-[0.6em] text-[var(--status-success)] italic leading-none">IDENTITY_SYNK_COMPLETE</p>
                                 <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic leading-none">GzoneSphere Truth Protocol / v4.08_STABLE</p>
                             </div>
                        </div>
                        <button
                            onClick={handleComplete}
                            className="w-full md:w-auto px-20 py-8 bg-[var(--theme-text)] text-[var(--theme-bg)] text-[13px] font-black uppercase tracking-[0.6em] rounded-[2.5rem] shadow-4xl hover:bg-[var(--theme-primary)] hover:text-white hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-8 italic group/btn border-4 border-white/5 font-black"
                        >
                            ENCODE_IDENTITY_TRACE <FiArrowRight className="group-hover/btn:translate-x-4 transition-transform shadow-xl" strokeWidth={5} />
                        </button>
                    </div>
                    
                    {/* Background Artifacts */}
                    <FiTerminal size={500} className="absolute bottom-[-100px] left-[-100px] text-[var(--theme-primary)] opacity-[0.015] -rotate-12 group-hover:rotate-0 transition-transform duration-[12s] pointer-events-none" />
                    <FiGlobe size={400} className="absolute top-[-50px] right-[-50px] text-[var(--theme-primary)] opacity-[0.01] animate-spin-slow pointer-events-none" />
                </div>
            </motion.div>
        </div>
    );
};

export default FacadeInitialization;
