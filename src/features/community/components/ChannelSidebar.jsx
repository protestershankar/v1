import React from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { FiHash, FiVolume2, FiLock, FiInfo, FiActivity } from 'react-icons/fi';

const DOMAIN_CHANNELS = {
    dev: ['code-review', 'job-board', 'project-collab', 'tools-engines'],
    esports: ['lfg-ranked', 'tournament-discuss', 'coaching', 'highlights'],
    content: ['stream-live', 'collab-request', 'clip-share'],
    art: ['portfolio-share', 'critique-request', 'commission-open', 'wip'],
    writing: ['story-wip', 'feedback-request', 'blog-posts'],
    audio: ['track-share', 'mixing-help', 'voice-acting'],
    business: ['industry-news', 'networking'],
    newcomers: ['introductions', 'first-steps'],
};

const DEFAULT_CHANNELS = ['general', 'help', 'news', 'off-topic', 'resources'];

const ChannelLink = ({ branch, slug, type = 'chat' }) => (
    <NavLink
        to={`/community/${branch}/channels/${slug}`}
        className={({ isActive }) => `
            group flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300
            ${isActive 
                ? 'bg-[var(--theme-primary)] text-white shadow-xl translate-x-1' 
                : 'text-[var(--theme-text-muted)] hover:bg-[var(--theme-bg-alt)] hover:text-[var(--theme-text)] hover:translate-x-1'}
        `}
    >
        {type === 'voice' ? <FiVolume2 size={16} /> : <FiHash size={16} />}
        <span className="text-[11px] font-black uppercase tracking-[0.2em] italic truncate">{slug.replace(/-/g, '_')}</span>
    </NavLink>
);

const ChannelSidebar = () => {
    const { branch } = useParams();
    const domainChannels = DOMAIN_CHANNELS[branch] || [];

    return (
        <aside className="w-72 flex flex-col h-full bg-[var(--theme-bg-alt)]/20 border-r-2 border-dashed border-[var(--theme-border)]/50 relative overflow-hidden group/sidebar">
            <div className="flex-1 overflow-y-auto px-4 py-8 space-y-12 custom-scrollbar relative z-10">
                
                {/* Protocol Info */}
                <div className="px-4 space-y-4">
                    <div className="flex items-center gap-3">
                        <FiInfo className="text-[var(--theme-primary)] opacity-40" />
                        <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic">BRANCH_PROTOCOL</span>
                    </div>
                    <div className="p-4 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl shadow-inner">
                        <p className="text-[10px] font-black uppercase italic leading-relaxed text-[var(--theme-text)] opacity-60">
                            Authorized access only. Signal encryption: NOMINAL_v4
                        </p>
                    </div>
                </div>

                {/* Core Channels */}
                <div className="space-y-4">
                    <h4 className="px-6 text-[9px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] opacity-30 italic">BASE_COMMAND</h4>
                    <div className="space-y-1">
                        {DEFAULT_CHANNELS.map(ch => <ChannelLink key={ch} branch={branch} slug={ch} />)}
                    </div>
                </div>

                {/* Domain Specialized */}
                {domainChannels.length > 0 && (
                    <div className="space-y-4">
                        <h4 className="px-6 text-[9px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] opacity-30 italic">SHARD_SPECIFIC</h4>
                        <div className="space-y-1">
                            {domainChannels.map(ch => <ChannelLink key={ch} branch={branch} slug={ch} />)}
                        </div>
                    </div>
                )}

                {/* Secure Layers */}
                <div className="space-y-4">
                    <h4 className="px-6 text-[9px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] opacity-30 italic">ENCRYPTED_OPS</h4>
                    <div className="space-y-1 opacity-40">
                        <div className="flex items-center justify-between px-6 py-4 rounded-2xl border border-dashed border-[var(--theme-border)]">
                            <span className="text-[10px] font-black uppercase italic tracking-widest">ADMIN_HIDEOUT</span>
                            <FiLock size={12} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-8 border-t-2 border-dashed border-[var(--theme-border)]/50 bg-[var(--theme-bg-alt)]/40">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[var(--status-success)] flex items-center justify-center text-white shadow-xl shadow-[var(--status-success)]/20 animate-pulse">
                        <FiActivity size={16} strokeWidth={3} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-[var(--theme-text)] italic leading-none mb-1">NODE_STABLE</p>
                        <p className="text-[8px] font-black uppercase tracking-widest text-[var(--status-success)] italic leading-none">UPLINK_SYNKED</p>
                    </div>
                </div>
            </div>

            {/* Backdrop Trace */}
            <FiActivity size={400} className="absolute bottom-[-100px] left-[-100px] opacity-[0.02] text-[var(--theme-primary)] rotate-45 group-hover/sidebar:rotate-0 transition-transform duration-[20s] pointer-events-none" />
        </aside>
    );
};

export default ChannelSidebar;
