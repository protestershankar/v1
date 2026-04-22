import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { motion } from 'framer-motion';

const SUB_PROFILE_TYPES = [
    { 
        type: 'dev',      
        label: 'Dev_Engine',         
        icon: '🎮', 
        desc: 'Build worlds, code logic, and engineer the next generation of digital experiences.',
        shards: 'Core Graphics, Networking, AI'
    },
    { 
        type: 'esports',  
        label: 'Combat_Nexus',    
        icon: '🏆', 
        desc: 'Compete at the highest level. Track match stats and build your pro player reputation.',
        shards: 'VOD Analysis, Seeding, Tournaments'
    },
    { 
        type: 'content',  
        label: 'Broadcast_Shard',     
        icon: '📹', 
        desc: 'Stream, create, and engage. Showcase your portfolio to brands and fans alike.',
        shards: 'Broadcasting, Social, Branding'
    },
    { 
        type: 'business', 
        label: 'Business_Protocol',    
        icon: '📊', 
        desc: 'Mange teams, scout talent, and navigate the economics of the gaming industry.',
        shards: 'Hiring, Finance, Operations'
    },
    { 
        type: 'art',      
        label: 'Visual_Burst',         
        icon: '🎨', 
        desc: 'Character design, environments, and concept art. Your canvas, your rules.',
        shards: '3D Modeling, UI/UX, Lighting'
    },
    { 
        type: 'writing',  
        label: 'Lore_Blocks', 
        icon: '✍️', 
        desc: 'Craft stories, scripts, and journalistic deep-dives into the sphere world.',
        shards: 'Scripting, Blogging, Lore'
    },
    { 
        type: 'music',    
        label: 'Sonic_Landscapes',         
        icon: '🎵', 
        desc: 'Soundscapes, soundtracks, and foley. Define the acoustic identity of the sphere.',
        shards: 'Scoring, Sound Design, Voice'
    },
];

const SubProfileSelect = () => {
    const navigate = useNavigate();
    const [selected, setSelected] = useState([]);

    const toggle = (type) => {
        setSelected(prev =>
            prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
        );
    };

    const handleContinue = () => {
        navigate('/onboarding/complete');
    };

    return (
        <div className="min-h-screen bg-[var(--theme-bg)] flex flex-col items-center justify-center py-32 px-6 font-body selection:bg-[var(--theme-primary)]/30">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl w-full text-center mb-20"
            >
                <div className="inline-flex items-center gap-3 px-6 py-2 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] text-[10px] font-black uppercase tracking-[0.5em] rounded-full border border-[var(--theme-primary)]/20 mb-10 italic">
                    PROTOCOL INITIALIZATION // STEP 04
                </div>
                <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 italic leading-[0.9]">
                    INITIALIZE YOUR <br />
                    <span className="text-[var(--theme-text)] opacity-20">DOMAIN SHARDS.</span>
                </h1>
                <p className="text-[var(--theme-text-muted)] max-w-xl mx-auto font-medium italic uppercase tracking-widest text-[11px] leading-relaxed">
                    Select the specialized facades that define your expertise. <br/>
                    Activation grants access to domain-specific hub operations.
                </p>
            </motion.div>

            {/* ── 3-3-1 Responsive Grid ── */}
            <div className="max-w-6xl w-full space-y-4 mb-20">
                {/* First Two Rows (3 each) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SUB_PROFILE_TYPES.slice(0, 6).map(({ type, label, icon, desc, shards }, idx) => (
                        <SubProfileTypeCard 
                            key={type}
                            type={type}
                            label={label}
                            icon={icon}
                            desc={desc}
                            shards={shards}
                            delay={idx * 0.05}
                            isActive={selected.includes(type)}
                            onClick={() => toggle(type)}
                        />
                    ))}
                </div>

                {/* Last Row (Centered 1) */}
                <div className="flex justify-center">
                    <div className="w-full lg:w-1/3">
                        <SubProfileTypeCard 
                            type={SUB_PROFILE_TYPES[6].type}
                            label={SUB_PROFILE_TYPES[6].label}
                            icon={SUB_PROFILE_TYPES[6].icon}
                            desc={SUB_PROFILE_TYPES[6].desc}
                            shards={SUB_PROFILE_TYPES[6].shards}
                            delay={0.35}
                            isActive={selected.includes(SUB_PROFILE_TYPES[6].type)}
                            onClick={() => toggle(SUB_PROFILE_TYPES[6].type)}
                        />
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center gap-8">
                <button
                    disabled={selected.length === 0}
                    onClick={handleContinue}
                    className={`px-24 py-8 bg-[var(--theme-primary)] text-white text-[12px] font-black uppercase tracking-[0.4em] rounded-[2.5rem] shadow-3xl transition-all flex items-center gap-8 italic
                        ${selected.length > 0 ? 'hover:scale-105 active:scale-95 shadow-[var(--theme-primary)]/40' : 'opacity-10 cursor-not-allowed grayscale'}`}
                >
                    ACTIVATE {selected.length} SHARDS <FiArrowRight strokeWidth={4} className="group-hover:translate-x-2 transition-transform" />
                </button>
                <p className="text-[9px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] opacity-30 italic">Domain sync may take several cycles to propagate globally.</p>
            </div>
        </div>
    );
};

const SubProfileTypeCard = ({ type, label, icon, desc, shards, delay, isActive, onClick }) => (
    <motion.button
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay }}
        onClick={onClick}
        className={`w-full flex flex-col p-10 rounded-[3rem] border-2 text-left transition-all duration-500 group relative overflow-hidden h-[340px]
            ${isActive
                ? 'bg-[var(--theme-text)] text-[var(--theme-text-inverse)] border-[var(--theme-text)] shadow-3xl scale-[1.02]'
                : 'bg-[var(--theme-card)] border-[var(--theme-border)] hover:border-[var(--theme-primary)]/20 hover:bg-[var(--theme-bg-alt)]'}`}
    >
        <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="flex items-start justify-between">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl transition-transform duration-700 group-hover:scale-110 group-hover:rotate-6
                    ${isActive ? 'bg-white/10' : 'bg-[var(--theme-bg-alt)]'}`}>
                    {icon}
                </div>
                {isActive && (
                    <div className="p-3 bg-[var(--status-success)] text-white rounded-full shadow-2xl">
                        <FiCheckCircle strokeWidth={3} />
                    </div>
                )}
            </div>

            <div className="space-y-4">
                <div>
                    <h3 className={`text-xl font-black uppercase tracking-tighter italic ${isActive ? 'text-white' : 'text-[var(--theme-text)]'}`}>{label}</h3>
                    <p className={`text-[10px] font-black uppercase tracking-[0.2em] opacity-40 italic`}>{type} shard</p>
                </div>
                <p className={`text-[11px] font-medium italic leading-relaxed ${isActive ? 'opacity-80' : 'text-[var(--theme-text-muted)]'}`}>
                    {desc}
                </p>
                <div className={`pt-4 border-t ${isActive ? 'border-white/10' : 'border-[var(--theme-border)]'}`}>
                    <p className={`text-[8px] font-black uppercase tracking-[0.3em] ${isActive ? 'text-white/40' : 'text-[var(--theme-text-muted)] opacity-30'}`}>{shards}</p>
                </div>
            </div>
        </div>

        {/* Cinematic Background Artifacts */}
        <div className={`absolute bottom-[-20%] right-[-10%] w-48 h-48 rounded-full blur-[80px] transition-opacity duration-1000 
            ${isActive ? 'bg-[var(--theme-primary)] opacity-20' : 'bg-transparent opacity-0'}`} />
    </motion.button>
);

export default SubProfileSelect;
