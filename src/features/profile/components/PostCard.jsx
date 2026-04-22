import React, { useState } from 'react';
import { FiHeart, FiMessageCircle, FiShare2, FiMoreHorizontal, FiCheckCircle, FiActivity, FiZap } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const PostCard = ({ post }) => {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(post?.likes || 0);

    const handleLike = () => {
        setLiked(!liked);
        setLikeCount(liked ? likeCount - 1 : likeCount + 1);
    };

    const shardConfig = {
        dev:      { label: 'DEV_CORE', color: 'text-[var(--theme-primary)]', bg: 'bg-[var(--theme-primary)]/10', icon: <FiActivity size={8} /> },
        esports:  { label: 'PERF_SYNC', color: 'text-[var(--status-error)]', bg: 'bg-[var(--status-error)]/10', icon: <FiZap size={8} /> },
        content:  { label: 'MEDIA_HUB', color: 'text-[var(--status-warning)]', bg: 'bg-[var(--status-warning)]/10', icon: <FiZap size={8} /> },
        business: { label: 'STRATEGY',  color: 'text-[var(--theme-primary)]', bg: 'bg-[var(--theme-primary)]/10', icon: <FiActivity size={8} /> },
        art:      { label: 'VISUAL',    color: 'text-[var(--theme-secondary)]', bg: 'bg-[var(--theme-secondary)]/10', icon: <FiActivity size={8} /> },
        writing:  { label: 'NARRATIVE', color: 'text-[var(--status-success)]', bg: 'bg-[var(--status-success)]/10', icon: <FiActivity size={8} /> },
        audio:    { label: 'SONIC',     color: 'text-[var(--status-warning)]', bg: 'bg-[var(--status-warning)]/10', icon: <FiActivity size={8} /> },
        master:   { label: 'MASTER_AUTH', color: 'text-[var(--theme-text)]', bg: 'bg-[var(--theme-bg-alt)]', icon: <FiCheckCircle size={8} /> },
    }[post?.shard] || { label: 'SHARD_LINK', color: 'text-[var(--theme-text-muted)]', bg: 'bg-[var(--theme-bg-alt)]', icon: <FiZap size={8} /> };

    return (
        <div className="bg-[var(--theme-card)] rounded-[3rem] border-2 border-[var(--theme-border)] p-8 shadow-sm group hover:shadow-4xl hover:border-[var(--theme-primary)]/20 transition-all relative overflow-hidden">
            {/* Header / Author Shard */}
            <div className="flex items-center justify-between mb-8 relative z-10">
                    <div className="flex items-center gap-5">
                        <div className="w-16 h-16 rounded-2xl bg-[var(--theme-bg-alt)] p-0.5 border-2 border-[var(--theme-border)] shadow-xl transition-all group-hover:rotate-3">
                            <div className="w-full h-full rounded-[1.1rem] bg-[var(--theme-text)] flex items-center justify-center text-xl font-black text-[var(--theme-primary)] overflow-hidden italic">
                                {post?.authorAvatar ? (
                                    <img src={post.authorAvatar} alt={post.author} className="w-full h-full object-cover" />
                                ) : (post?.author?.[0] || 'G')}
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <div className="flex items-center gap-3">
                                 <h4 className="text-[15px] font-black uppercase tracking-tighter text-[var(--theme-text)] italic group-hover:text-[var(--theme-primary)] transition-colors">
                                     {post?.author || 'GzoneSphere User'}
                                 </h4>
                                 <FiCheckCircle size={14} className="text-[var(--theme-primary)]" />
                            </div>
                            <div className="flex items-center gap-3 mt-1">
                                 <div className={`flex items-center gap-2 px-3 py-1 rounded-lg border border-[var(--theme-border)] ${shardConfig.bg} ${shardConfig.color} text-[9px] font-black uppercase tracking-widest italic leading-none`}>
                                     {shardConfig.icon}
                                     {shardConfig.label}
                                 </div>
                                 <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-text-muted)] italic opacity-30">
                                     {post?.time || 'JUST_NOW'}
                                 </span>
                            </div>
                        </div>
                    </div>
                <button className="w-12 h-12 rounded-2xl bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-card)] transition-all flex items-center justify-center border-2 border-[var(--theme-border)] shadow-sm">
                    <FiMoreHorizontal size={22} />
                </button>
            </div>

            {/* Content Body */}
            <div className="space-y-8 relative z-10">
                <p className="text-[17px] font-black leading-relaxed text-[var(--theme-text)] tracking-tight italic opacity-90">
                    "{post?.content || "TRANSMISSION_ID: AUTH_SUCCESS. SHARD_INTEGRITY_VERIFIED."}"
                </p>

                {post?.image && (
                    <div className="w-full rounded-[2.5rem] overflow-hidden border-2 border-[var(--theme-border)] shadow-4xl group-hover:shadow-[var(--theme-primary)]/10 transition-all">
                        <img src={post.image} alt="Broadcast visual" className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-1000 hover:scale-105" />
                    </div>
                )}
            </div>

            {/* Interaction Hub */}
            <div className="flex items-center justify-between border-t-2 border-dashed border-[var(--theme-border)]/50 pt-8 mt-12 relative z-10">
                <div className="flex items-center gap-6">
                    <button 
                        onClick={handleLike}
                        className={`flex items-center gap-3 px-6 py-3 rounded-2xl border-2 transition-all italic shadow-sm hover:scale-105 active:scale-95 ${liked ? 'bg-[var(--status-error-soft)] border-[var(--status-error)]/20 text-[var(--status-error)]' : 'bg-[var(--theme-bg-alt)] border-transparent text-[var(--theme-text-muted)] hover:text-[var(--status-error)] hover:border-[var(--status-error)]/20'}`}
                    >
                        <FiHeart size={18} fill={liked ? 'currentColor' : 'none'} className={liked ? 'animate-bounce' : ''} />
                        <span className="text-[11px] font-black uppercase tracking-widest tabular-nums">{likeCount} LIKES</span>
                    </button>
                    <button className="flex items-center gap-3 px-6 py-3 bg-[var(--theme-bg-alt)] border-2 border-transparent text-[var(--theme-text-muted)] rounded-2xl hover:bg-[var(--theme-card)] hover:border-[var(--theme-primary)]/20 hover:text-[var(--theme-primary)] transition-all group italic hover:scale-105 active:scale-95 shadow-sm">
                        <FiMessageCircle size={18} className="group-hover:rotate-12 transition-transform" />
                        <span className="text-[11px] font-black uppercase tracking-widest tabular-nums">{post?.comments || 0} COMMS</span>
                    </button>
                </div>

                <div className="flex items-center gap-3">
                    <button className="p-3.5 bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] rounded-2xl hover:bg-[var(--theme-text)] hover:text-[var(--theme-bg)] transition-all shadow-sm border-2 border-[var(--theme-border)] hover:border-transparent active:scale-90">
                        <FiShare2 size={20} />
                    </button>
                </div>
            </div>
            
            {/* Background Artifact */}
            <FiActivity size={180} className="absolute top-[-50px] left-[-50px] opacity-[0.01] text-[var(--theme-primary)] rotate-12 transition-transform duration-[10s] group-hover:scale-125" />
        </div>
    );
};

export default PostCard;
