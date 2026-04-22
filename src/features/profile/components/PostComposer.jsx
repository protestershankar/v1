import React, { useState } from 'react';
import { FiImage, FiVideo, FiHash, FiSend, FiChevronDown, FiGlobe, FiCheckCircle, FiCpu, FiZap, FiActivity, FiTerminal } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const PostComposer = ({ user }) => {
    const [content, setContent] = useState('');
    const [activeShard, setActiveShard] = useState('master');
    const [isShardPickerOpen, setIsShardPickerOpen] = useState(false);

    const shards = [
        { id: 'master', label: 'MASTER_IDENTITY', color: 'var(--theme-text)', icon: <FiCheckCircle /> },
        { id: 'dev', label: 'DEV_CORE_SHARD', color: 'var(--theme-primary)', icon: <FiTerminal /> },
        { id: 'esports', label: 'PERF_SYNC_SHARD', color: 'var(--status-error)', icon: <FiActivity /> },
    ];

    const currentShard = shards.find(s => s.id === activeShard);

    return (
        <div className="bg-[var(--theme-card)] rounded-[3rem] border-2 border-[var(--theme-border)] p-10 shadow-sm overflow-visible relative">
            <div className="absolute top-[-2px] left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-[var(--theme-primary)]/20 to-transparent pointer-events-none" />
            
            {/* Header / Shard Picker */}
            <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-8 relative px-2">
                <div 
                    onClick={() => setIsShardPickerOpen(!isShardPickerOpen)}
                    className="flex items-center gap-6 cursor-pointer group relative"
                >
                    <div className="w-16 h-16 rounded-2xl bg-[var(--theme-text)] p-0.5 border-2 border-white/5 shadow-2xl transition-transform group-hover:rotate-6">
                         <div className="w-full h-full rounded-xl bg-[var(--theme-bg)] flex items-center justify-center text-2xl font-black text-[var(--theme-primary)] italic">
                             {user?.username?.[0].toUpperCase() || 'G'}
                         </div>
                    </div>
                    <div className="flex flex-col text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-4">
                             <span className="text-[17px] font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none group-hover:text-[var(--theme-primary)] transition-colors">
                                 {user?.username}
                             </span>
                             <FiChevronDown size={14} className={`text-[var(--theme-text-muted)] transition-all duration-500 ${isShardPickerOpen ? 'rotate-180 text-[var(--theme-primary)]' : 'opacity-40 group-hover:opacity-100'}`} />
                        </div>
                        <div className="flex items-center justify-center md:justify-start gap-3 mt-2">
                             <div className="w-2 h-2 rounded-full animate-pulse shadow-[0_0_8px_rgba(var(--theme-primary-rgb),0.4)]" style={{ backgroundColor: currentShard.color }} />
                             <span className="text-[10px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] italic opacity-40 leading-none">
                                 BROADCASTING FROM {currentShard.label}
                             </span>
                        </div>
                    </div>

                    <AnimatePresence>
                        {isShardPickerOpen && (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                                className="absolute top-20 left-0 w-72 bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[2.5rem] shadow-4xl p-4 z-50 overflow-hidden backdrop-blur-3xl"
                            >
                                <div className="px-6 py-4 border-b-2 border-dashed border-[var(--theme-border)]/50 mb-3 italic">
                                    <span className="text-[9px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] opacity-30">SELECT_DOMAIN_SOURCE</span>
                                </div>
                                {shards.map(shard => (
                                    <div 
                                        key={shard.id}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setActiveShard(shard.id);
                                            setIsShardPickerOpen(false);
                                        }}
                                        className={`flex items-center justify-between p-5 rounded-2xl cursor-pointer transition-all italic ${activeShard === shard.id ? 'bg-[var(--theme-primary)]/10 border border-[var(--theme-primary)]/30' : 'hover:bg-[var(--theme-bg-alt)] border border-transparent'}`}
                                    >
                                        <div className="flex items-center gap-5">
                                            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-xl transition-transform" style={{ backgroundColor: shard.color }}>
                                                {React.cloneElement(shard.icon, { size: 18 })}
                                            </div>
                                            <span className={`text-[11px] font-black uppercase tracking-widest ${activeShard === shard.id ? 'text-[var(--theme-primary)]' : 'text-[var(--theme-text-muted)]'}`}>
                                                {shard.label}
                                            </span>
                                        </div>
                                        {activeShard === shard.id && <FiCheckCircle size={16} className="text-[var(--theme-primary)]" />}
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="flex items-center gap-4 px-8 py-3 bg-[var(--theme-bg-alt)] rounded-2xl text-[var(--theme-text-muted)] text-[11px] font-black uppercase tracking-widest border-2 border-[var(--theme-border)]/50 hover:border-[var(--theme-primary)]/30 italic transition-all shadow-inner group cursor-default">
                    <FiGlobe size={16} className="text-[var(--theme-primary)] group-hover:rotate-[360deg] transition-transform duration-1000" />
                    GLOBAL_DOMAIN_BROADCAST
                </div>
            </div>

            {/* Input Area */}
            <div className="relative mb-10 group">
                <textarea 
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="SYNERGIZE WITH THE COMM_HUB..."
                    className="w-full bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-[2.5rem] p-8 text-lg font-bold text-[var(--theme-text)] placeholder-[var(--theme-text-muted)]/30 focus:ring-8 focus:ring-[var(--theme-primary)]/5 focus:border-[var(--theme-primary)]/30 outline-none min-h-[180px] resize-none transition-all italic shadow-inner"
                />
                <div className="absolute right-8 bottom-8 pointer-events-none opacity-[0.03] text-[var(--theme-text)] group-focus-within:opacity-[0.1] transition-opacity">
                    <FiTerminal size={40} />
                </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col md:flex-row items-center justify-between border-t-2 border-dashed border-[var(--theme-border)]/50 pt-10 mt-2 gap-8">
                <div className="flex items-center gap-6">
                    <ComposerAction icon={<FiImage />} label="VISUAL" />
                    <ComposerAction icon={<FiVideo />} label="KINETIC" />
                    <ComposerAction icon={<FiHash />} label="SHARD_TAG" />
                </div>

                <div className="flex items-center gap-10">
                    <div className="flex flex-col items-end gap-1 opacity-30">
                        <span className="text-[8px] font-black text-[var(--theme-text-muted)] uppercase tracking-[0.4em] italic leading-none">TRANS_SIZE</span>
                        <div className="text-[12px] font-black tracking-tighter text-[var(--theme-text-muted)] tabular-nums italic leading-none">
                            {content.length} <span className="opacity-20 text-[9px] font-bold">/ 500</span>
                        </div>
                    </div>
                    
                    <button 
                        disabled={!content.trim()}
                        className={`group px-16 py-5 rounded-[2rem] text-[12px] font-black uppercase tracking-[0.5em] transition-all flex items-center gap-6 italic shadow-4xl
                            ${content.trim() 
                                ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] hover:bg-[var(--theme-primary)] hover:text-white hover:scale-105 active:scale-95 shadow-[var(--theme-primary)]/30' 
                                : 'bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] opacity-20 cursor-not-allowed grayscale'}`}
                    >
                        INITIATE <FiSend strokeWidth={4} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
    );
};

function ComposerAction({ icon, label }) {
    return (
        <button className="flex items-center gap-4 px-6 py-3 bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] border-2 border-[var(--theme-border)]/50 rounded-2xl hover:bg-[var(--theme-card)] hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/40 transition-all group italic hover:scale-110 active:scale-95 shadow-sm">
            <div className="scale-110 opacity-60 group-hover:opacity-100 group-hover:rotate-12 transition-all">{icon}</div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] leading-none">{label}</span>
        </button>
    );
}

export default PostComposer;
