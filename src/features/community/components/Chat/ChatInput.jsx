import React, { useState, useRef, useEffect } from 'react';
import { FiSend, FiPlus, FiSmile, FiFile, FiImage, FiVideo, FiPaperclip } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const ChatInput = ({ onSend, placeholder = "Message channel..." }) => {
    const [msg, setMsg] = useState('');
    const [showAttach, setShowAttach] = useState(false);
    const [showEmoji, setShowEmoji] = useState(false);
    const attachRef = useRef(null);
    const emojiRef = useRef(null);

    const handleSend = () => {
        if (!msg.trim()) return;
        onSend(msg);
        setMsg('');
        setShowAttach(false);
        setShowEmoji(false);
    };

    // Close popovers on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (attachRef.current && !attachRef.current.contains(event.target)) setShowAttach(false);
            if (emojiRef.current && !emojiRef.current.contains(event.target)) setShowEmoji(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const ATTACHMENT_OPTIONS = [
        { icon: <FiFile />, label: 'Document', color: 'text-[var(--theme-primary)]' },
        { icon: <FiImage />, label: 'Image', color: 'text-[var(--status-success)]' },
        { icon: <FiVideo />, label: 'Media', color: 'text-[var(--status-error)]' },
        { icon: <FiPaperclip />, label: 'Link', color: 'text-[var(--status-warning)]' },
    ];

    const MOCK_EMOJIS = ['🎮', '🚀', '🔥', '💎', '🎨', '🏆', '👾', '✨', '⚡️', '🤝', '👑', '💯'];

    return (
        <div className="relative">
            {/* ── ATTACHMENT POPOVER ── */}
            <AnimatePresence>
                {showAttach && (
                    <motion.div
                        ref={attachRef}
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute bottom-[calc(100%+12px)] left-0 w-64 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-3xl p-4 shadow-3xl z-50 space-y-2 backdrop-blur-xl"
                    >
                        {ATTACHMENT_OPTIONS.map((opt, i) => (
                            <button
                                key={i}
                                onClick={() => setShowAttach(false)}
                                className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-[var(--theme-bg-alt)] transition-all group"
                            >
                                <div className={`w-10 h-10 rounded-xl bg-[var(--theme-bg-alt)] flex items-center justify-center text-lg ${opt.color} group-hover:scale-110 transition-transform`}>
                                    {opt.icon}
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-[var(--theme-text)] italic">{opt.label}</span>
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── EMOJI POPOVER ── */}
            <AnimatePresence>
                {showEmoji && (
                    <motion.div
                        ref={emojiRef}
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute bottom-[calc(100%+12px)] right-0 w-72 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-3xl p-6 shadow-3xl z-50 backdrop-blur-xl"
                    >
                        <h4 className="text-[9px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] mb-4 italic opacity-40 px-1">QUICK TRANSMIT</h4>
                        <div className="grid grid-cols-4 gap-3">
                            {MOCK_EMOJIS.map((emoji, i) => (
                                <button
                                    key={i}
                                    onClick={() => { setMsg(prev => prev + emoji); setShowEmoji(false); }}
                                    className="aspect-square flex items-center justify-center text-2xl hover:bg-[var(--theme-bg-alt)] rounded-xl transition-all hover:scale-125"
                                >
                                    {emoji}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="flex items-center gap-4 p-3 bg-[var(--theme-bg-alt)]/50 backdrop-blur-md rounded-[2rem] border-2 border-transparent focus-within:border-[var(--theme-primary)]/30 transition-all shadow-inner group">
                <button 
                    onClick={() => setShowAttach(!showAttach)}
                    className={`w-12 h-12 flex items-center justify-center rounded-2xl transition-all
                        ${showAttach ? 'bg-[var(--theme-primary)] text-white shadow-lg' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] hover:bg-[var(--theme-card)]'}`}
                >
                    <FiPlus size={22} strokeWidth={2.5} className={showAttach ? 'rotate-45 transition-transform' : 'transition-transform'} />
                </button>
                
                <input 
                    type="text"
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder={placeholder}
                    className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-black text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] placeholder:opacity-40 italic h-12"
                />
                
                <div className="flex items-center gap-2">
                    <button 
                        onClick={() => setShowEmoji(!showEmoji)}
                        className={`w-12 h-12 flex items-center justify-center rounded-2xl transition-all
                            ${showEmoji ? 'text-[var(--theme-primary)] bg-[var(--theme-card)] shadow-md' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)]'}`}
                    >
                        <FiSmile size={22} strokeWidth={2.5} />
                    </button>
                    <button 
                        onClick={handleSend}
                        disabled={!msg.trim()}
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white transition-all
                            ${msg.trim() 
                                ? 'bg-[var(--theme-primary)] shadow-[0_0_20px_rgba(var(--theme-primary-rgb),0.3)] hover:scale-110 active:scale-95' 
                                : 'bg-[var(--theme-border)] text-[var(--theme-text-muted)] opacity-20'}`}
                    >
                        <FiSend size={20} strokeWidth={3} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatInput;
