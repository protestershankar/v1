import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiStar, FiZap, FiActivity, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

/**
 * CommunityProfileCard (Phase 9.3)
 * Props: { user, type, context }
 * context: 'chat' | 'showcase' | 'lfg' | 'directory' | 'event-host'
 */
const CommunityProfileCard = ({ user, type = 'general', context = 'directory' }) => {
    if (!user) return null;

    const isChat = context === 'chat';
    const isShowcase = context === 'showcase';
    const isLFG = context === 'lfg';

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`
                group relative bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[2.5rem] p-6 
                hover:border-[var(--theme-primary)]/40 hover:shadow-6xl transition-all overflow-hidden
                ${isChat ? 'w-full max-w-sm' : ''}
            `}
        >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--theme-primary)]/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="flex items-center gap-5 relative z-10">
                {/* Avatar */}
                <div className="relative shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] overflow-hidden shadow-inner group-hover:rotate-6 transition-transform">
                        {user.avatar_url ? (
                            <img src={user.avatar_url} alt={user.username} className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-xl font-black italic text-[var(--theme-text-muted)] bg-[var(--theme-text)] text-[var(--theme-bg)]">
                                {user.username?.[0].toUpperCase()}
                            </div>
                        )}
                    </div>
                    {user.is_online && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[var(--status-success)] rounded-full border-2 border-[var(--theme-bg)] shadow-[0_0_10px_rgba(var(--status-success-rgb),1)] animate-pulse" />
                    )}
                </div>

                {/* Identity */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                        <Link to={`/u/${user.username}`} className="text-base font-black uppercase text-[var(--theme-text)] italic tracking-tighter truncate hover:text-[var(--theme-primary)] transition-colors">
                            @{user.username}
                        </Link>
                        {user.verified_skills_count > 0 && (
                            <FiCheckCircle className="text-[var(--theme-primary)] shrink-0" size={14} strokeWidth={3} />
                        )}
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-text-muted)] opacity-40 italic leading-none truncate">
                        {user.primary_role || 'OPERATOR_SYNCED'} // {type.toUpperCase()}
                    </p>
                </div>
            </div>

            {/* Context Specific Stats */}
            <div className="mt-6 pt-5 border-t-2 border-dashed border-[var(--theme-border)] relative z-10">
                <div className="flex flex-wrap gap-2">
                    {user.top_skills?.slice(0, 2).map((skill, i) => (
                        <span key={i} className="px-3 py-1 bg-[var(--theme-bg-alt)] text-[var(--theme-primary)] border border-[var(--theme-border)] rounded-full text-[8px] font-black uppercase tracking-widest italic">
                            {skill}
                        </span>
                    )) || (
                        <span className="px-3 py-1 bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] border border-[var(--theme-border)] rounded-full text-[8px] font-black uppercase tracking-widest italic opacity-40">
                            NO_SKILLS_LOGGED
                        </span>
                    )}
                </div>

                <div className="mt-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <FiActivity className="text-[var(--theme-primary)] opacity-20" size={12} />
                        <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] italic opacity-40">
                             TRUST_IDX: {user.trust_score?.toFixed(1) || '0.0'}
                        </span>
                    </div>
                    <Link to={`/u/${user.username}`} className="text-[var(--theme-primary)] opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all flex items-center gap-2">
                         <span className="text-[9px] font-black uppercase tracking-widest italic">VIEW_SHARD</span>
                         <FiArrowRight size={14} strokeWidth={3} />
                    </Link>
                </div>
            </div>
            
            {/* Abstract Decorative Trace */}
            <FiZap className="absolute top-[-20%] right-[-10%] opacity-[0.01] text-[var(--theme-primary)] rotate-12 group-hover:scale-125 transition-transform duration-[10s]" size={120} />
        </motion.div>
    );
};

export default CommunityProfileCard;
