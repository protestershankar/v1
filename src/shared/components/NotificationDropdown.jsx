import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiZap, FiUser, FiInfo, FiAward, FiMessageSquare, FiTrendingUp } from 'react-icons/fi';
import { MOCK_NOTIFICATIONS } from '@/shared/data/notificationsData';

const ICONS = {
    message: FiMessageSquare,
    system: FiZap,
    alert: FiInfo,
    reward: FiAward,
    profile: FiUser,
    tournament: FiTrendingUp
};

const NotificationDropdown = ({ isOpen, onClose }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <div className="fixed inset-0 z-[105]" onClick={onClose} />
                    <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute top-full right-0 mt-4 w-[400px] bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[2.5rem] shadow-6xl z-[110] backdrop-blur-3xl overflow-hidden"
                    >
                        <div className="p-8 border-b-2 border-dashed border-[var(--theme-border)] flex items-center justify-between bg-[var(--theme-bg-alt)]/20">
                            <div className="flex items-center gap-4">
                                <FiZap className="text-[var(--theme-primary)]" strokeWidth={3} />
                                <h3 className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text)] italic leading-none">Transmission_Sync</h3>
                            </div>
                            <span className="text-[9px] font-black bg-[var(--theme-primary)] text-white px-3 py-1 rounded-full italic shadow-lg shadow-[var(--theme-primary)]/40">NEW: {MOCK_NOTIFICATIONS.filter(n => !n.is_read).length}</span>
                        </div>

                        <div className="max-h-[500px] overflow-y-auto tactical-scrollbar">
                            {MOCK_NOTIFICATIONS.length > 0 ? (
                                MOCK_NOTIFICATIONS.map((notif, idx) => {
                                    const Icon = ICONS[notif.type] || FiInfo;
                                    return (
                                        <div 
                                            key={notif.id}
                                            className={`flex gap-6 p-8 border-b border-[var(--theme-border)]/50 hover:bg-[var(--theme-bg-alt)]/50 transition-all group cursor-pointer ${notif.is_read ? 'opacity-60' : ''}`}
                                        >
                                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border-2 transition-all group-hover:rotate-12 ${notif.is_read ? 'bg-[var(--theme-bg-alt)] border-[var(--theme-border)] text-[var(--theme-text-muted)]' : 'bg-[var(--theme-primary)]/10 border-[var(--theme-primary)]/30 text-[var(--theme-primary)] shadow-inner'}`}>
                                                <Icon size={18} strokeWidth={3} />
                                            </div>
                                            <div className="flex-1 space-y-2">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-[12px] font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none group-hover:text-[var(--theme-primary)] transition-colors">{notif.title}</span>
                                                    <span className="text-[8px] font-black text-[var(--theme-text-muted)] uppercase italic opacity-40">{notif.time || '2M'}</span>
                                                </div>
                                                <p className="text-[10px] font-bold text-[var(--theme-text-muted)] leading-relaxed uppercase tracking-widest italic opacity-60 group-hover:opacity-100 transition-opacity">{notif.message}</p>
                                            </div>
                                            {!notif.is_read && <div className="w-2 h-2 rounded-full bg-[var(--theme-primary)] mt-1 animate-pulse" />}
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="py-20 text-center space-y-6">
                                    <FiZap size={48} className="mx-auto text-[var(--theme-text-muted)] opacity-20" />
                                    <p className="text-[11px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">NO_PROTOCOLS_RECORDED</p>
                                </div>
                            )}
                        </div>

                        <button className="w-full py-6 bg-[var(--theme-bg-alt)]/50 border-t-2 border-dashed border-[var(--theme-border)] text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] hover:bg-[var(--theme-text)] hover:text-[var(--theme-bg)] transition-all italic">EXPAND_FULL_ARCHIVE</button>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default NotificationDropdown;
