import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight, FiShield, FiCode, FiTv, FiUsers, FiBriefcase, FiZap, FiCpu, FiTarget, FiActivity, FiGlobe } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const PERSONAS = [
    {
        id: 'GCreation',
        title: 'BUILDER_CORE',
        subtitle: 'ENGINE & ASSETS',
        desc: 'For coders, artists, designers, and sound engineers building the next era of play.',
        icon: <FiCode size={24} />,
        color: 'var(--theme-primary)',
        accent: 'rgba(var(--theme-primary-rgb), 0.1)'
    },
    {
        id: 'Esports',
        title: 'GZONESPHERE_ELITE',
        subtitle: 'COMPETITORS',
        desc: 'For pro players, coaches, managers, and analytical scouts chasing glory.',
        icon: <FiShield size={24} />,
        color: 'var(--status-error)',
        accent: 'var(--status-error-soft)'
    },
    {
        id: 'ContentCreators',
        title: 'VISION_HUB',
        subtitle: 'TALENT & MEDIA',
        desc: 'For casters, influencers, and creative storytellers entertaining the world.',
        icon: <FiTv size={24} />,
        color: 'var(--theme-secondary)',
        accent: 'var(--theme-secondary-soft)'
    },
    {
        id: 'Community',
        title: 'NETWORK_OPS',
        subtitle: 'MODS & GROWTH',
        desc: 'For growth leads, moderators, and community builders managing digital ecosystems.',
        icon: <FiUsers size={24} />,
        color: 'var(--status-success)',
        accent: 'var(--status-success-soft)'
    },
    {
        id: 'Founders',
        title: 'SYSTEM_VAULT',
        subtitle: 'FOUNDERS & OPS',
        desc: 'For studio heads, investors, and business developers steering industry growth.',
        icon: <FiBriefcase size={24} />,
        color: 'var(--theme-text)',
        accent: 'rgba(255, 255, 255, 0.05)'
    },
    {
        id: 'General',
        title: 'NEXUS_SCOUT',
        subtitle: 'ENTHUSIASTS',
        desc: 'For casual players, reviewers, and collectors exploring the GzoneSphere.',
        icon: <FiZap size={24} />,
        color: 'var(--status-warning)',
        accent: 'var(--status-warning-soft)'
    },
];

const AccountTypeSelect = () => {
    const navigate = useNavigate();
    const [selected, setSelected] = useState(null);

    const handleContinue = () => {
        if (selected) {
            navigate('/onboarding/profile-setup', { state: { persona: selected } });
        }
    };

    return (
        <div className="min-h-screen bg-[var(--theme-bg)] flex flex-col items-center justify-center py-32 px-8 font-body relative overflow-hidden">
            
            {/* Cinematic Background Artifacts */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[150px] rounded-full" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[150px] rounded-full" />
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl w-full text-center mb-24 relative z-10"
            >
                <div className="inline-flex items-center gap-4 px-6 py-2.5 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] text-[11px] font-black uppercase tracking-[0.5em] rounded-full border border-[var(--theme-primary)]/20 mb-12 italic shadow-2xl">
                    <FiActivity size={14} className="animate-pulse" /> PROTOCOL INITIALIZATION // STEP 02
                </div>
                <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 italic leading-[0.85] text-[var(--theme-text)]">
                    SELECT YOUR <br />
                    <span className="opacity-10 text-stroke-thin">PRIMARY_DOMAIN.</span>
                </h1>
                <p className="text-[var(--theme-text-muted)] max-w-2xl mx-auto font-bold text-lg italic opacity-60 leading-relaxed">
                    This determines your first verified facade. You can unlock and toggle more domains later as your reputation grows within the truth protocol.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl w-full relative z-10">
                {PERSONAS.map((p, idx) => (
                    <motion.div
                        key={p.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05, duration: 0.5 }}
                        onClick={() => setSelected(p.id)}
                        className={`p-10 rounded-[3.5rem] border-2 cursor-pointer transition-all duration-700 relative overflow-hidden group
                            ${selected === p.id 
                                ? 'bg-[var(--theme-card)] border-[var(--theme-primary)] shadow-4xl shadow-[var(--theme-primary)]/20' 
                                : 'bg-[var(--theme-card)]/40 border-[var(--theme-border)] hover:border-[var(--theme-primary)]/30'}`}
                    >
                        <AnimatePresence>
                            {selected === p.id && (
                                <motion.div 
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="absolute top-10 right-10 z-20"
                                >
                                    <div className="w-10 h-10 bg-[var(--theme-primary)] text-white rounded-2xl flex items-center justify-center shadow-4xl animate-pulse">
                                        <FiTarget size={20} strokeWidth={3} />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div 
                            className="w-20 h-20 rounded-3xl flex items-center justify-center mb-12 transition-all duration-700 group-hover:scale-110 group-hover:rotate-12 shadow-4xl relative z-10"
                            style={{ backgroundColor: p.color, color: 'white' }}
                        >
                            {p.icon}
                        </div>

                        <div className="space-y-4 relative z-10">
                            <h3 className="text-3xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none group-hover:text-[var(--theme-primary)] transition-colors">{p.title}</h3>
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.color }} />
                                <p className="text-[11px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic opacity-40 leading-none">{p.subtitle}</p>
                            </div>
                            <p className="text-[13px] text-[var(--theme-text-muted)] leading-relaxed font-bold italic opacity-60 group-hover:opacity-100 transition-opacity pt-4 border-t-2 border-dashed border-[var(--theme-border)]/50">
                                {p.desc}
                            </p>
                        </div>
                        
                        {/* Decorative Background Icon */}
                        <div className="absolute bottom-[-40px] right-[-40px] opacity-[0.02] transform rotate-12 group-hover:scale-125 transition-transform duration-[5s] pointer-events-none text-[var(--theme-text)]">
                            {React.cloneElement(p.icon, { size: 180 })}
                        </div>
                    </motion.div>
                ))}
            </div>

            <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-32 w-full max-w-4xl flex items-center justify-center relative z-10"
            >
                <button
                    disabled={!selected}
                    onClick={handleContinue}
                    className={`px-24 py-8 rounded-[3rem] text-[13px] font-black uppercase tracking-[0.4em] transition-all flex items-center gap-8 italic shadow-4xl
                        ${selected 
                            ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] hover:bg-[var(--theme-primary)] hover:text-white hover:scale-105 active:scale-95 shadow-[var(--theme-primary)]/30' 
                            : 'bg-[var(--theme-card)] text-[var(--theme-text-muted)] opacity-20 cursor-not-allowed grayscale'}`}
                >
                    INITIALIZE FACADE SYNC <FiArrowRight className="group-hover:translate-x-3 transition-transform" strokeWidth={4} />
                </button>
            </motion.div>
            
            <FiCpu size={400} className="absolute top-[40%] left-[-150px] opacity-[0.01] text-[var(--theme-primary)] -rotate-12 pointer-events-none" />
            <FiGlobe size={400} className="absolute bottom-[20%] right-[-150px] opacity-[0.01] text-[var(--theme-primary)] rotate-12 pointer-events-none" />
        </div>
    );
};

export default AccountTypeSelect;
