import { useState } from 'react';
import { FiSearch, FiPlus, FiTerminal, FiHash, FiActivity, FiGlobe, FiBell, FiUser, FiZap } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const AdminNavbar = () => {
    const [query, setQuery] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    return (
        <header className="admin-navbar relative gap-12">
            {/* Cinematic Overlay Artifact */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--theme-primary)]/40 to-transparent" />

            {/* Left: Logo + Panel Title */}
            <div className="flex items-center gap-10 flex-shrink-0 relative z-10">
                <div className="flex items-center gap-6 group cursor-crosshair">
                    <div className="w-12 h-12 bg-[var(--theme-text)] border-4 border-white/5 rounded-[1.2rem] flex items-center justify-center text-[var(--theme-bg)] shadow-4xl group-hover:rotate-12 transition-transform duration-700 relative overflow-hidden">
                        <FiTerminal size={20} strokeWidth={3} className="relative z-10" />
                        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--theme-primary)]/30 to-transparent" />
                    </div>
                    <span className="admin-navbar-logo">
                        GZONESPHERE
                    </span>
                </div>
                <div className="hidden lg:block w-[1px] h-8 bg-gradient-to-b from-transparent via-[var(--theme-border)] to-transparent opacity-40 ml-4" />
                <span className="hidden lg:block admin-navbar-title">
                    SYSTEM_COMMAND_DECK_v4.08
                </span>
            </div>

            {/* Center: Search Matrix */}
            <div className="admin-navbar-search relative z-10 hidden md:block">
                <FiSearch 
                    className={`admin-navbar-search-icon transition-all duration-500 ${isFocused ? 'scale-125 opacity-100' : 'opacity-40'}`} 
                    size={18} 
                    strokeWidth={3} 
                />
                <input
                    type="text"
                    value={query}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="TRACE_ENTITY_ID (GAMES, BLOGS, TOURNAMENTS, USERS...)"
                />
                <AnimatePresence>
                    {isFocused && (
                        <motion.div 
                            initial={{ opacity: 0, scaleX: 0 }}
                            animate={{ opacity: 1, scaleX: 1 }}
                            exit={{ opacity: 0, scaleX: 0 }}
                            className="absolute bottom-0 left-0 h-[2px] w-full bg-[var(--theme-primary)] shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.5)] origin-center"
                        />
                    )}
                </AnimatePresence>
            </div>

            {/* Right: Create button + icons */}
            <div className="admin-navbar-actions relative z-10">
                <button className="admin-create-btn group/btn hidden xl:flex">
                    <FiPlus size={18} strokeWidth={3} className="group-hover/btn:rotate-90 transition-transform" /> 
                    <span className="tracking-[0.4em]">INIT_PROTOCOL</span>
                </button>
                
                <div className="flex items-center gap-2 bg-[var(--theme-bg-alt)]/50 p-2 rounded-[1.8rem] border-2 border-[var(--theme-border)] shadow-inner">
                    <button className="admin-icon-btn group/bell" aria-label="Notifications">
                        <FiBell size={20} className="group-hover/bell:animate-bounce" />
                        <div className="absolute top-2 right-2 w-2 h-2 bg-[var(--status-error)] rounded-full border-2 border-[var(--theme-card)]" />
                    </button>
                    <button className="admin-icon-btn group/globe" aria-label="Network Status">
                        <FiGlobe size={20} className="group-hover/globe:rotate-180 transition-transform duration-1000" />
                    </button>
                    <div className="w-[1px] h-6 bg-[var(--theme-border)] mx-2 opacity-40" />
                    <button
                        className="w-12 h-12 rounded-[1.1rem] bg-[var(--theme-text)] text-[var(--theme-bg)] flex items-center justify-center shadow-4xl border-4 border-white/5 hover:scale-110 active:scale-95 transition-all group/profile overflow-hidden relative"
                        aria-label="User menu"
                    >
                        <FiUser size={22} strokeWidth={3} className="relative z-10 group-hover/profile:text-[var(--theme-primary)] transition-colors" />
                        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--theme-primary)]/20 to-transparent" />
                    </button>
                </div>

                <div className="flex flex-col items-end gap-1 ml-4 hidden sm:flex">
                     <div className="flex items-center gap-3">
                        <FiActivity className="text-[var(--status-success)] animate-pulse" size={14} />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] italic text-[var(--status-success)]">UPLINK_STABLE</span>
                     </div>
                     <span className="text-[8px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic leading-none">ID: 0X_GZ_ADMIN_ROOT</span>
                </div>
            </div>
        </header>
    );
};

export default AdminNavbar;
