import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
    FiMessageSquare, FiUsers, FiImage, FiCalendar, FiSearch, 
    FiActivity, FiPlus, FiArrowRight, FiZap, FiStar, FiAward, FiGlobe,
    FiCpu, FiTarget, FiHash, FiTerminal, FiMusic
} from 'react-icons/fi';
import { useSocial } from '@/services/mutators/useSocial';
import PostCard from '@/features/profile/components/PostCard';
import SubProfileCard from '@/features/profile/components/SubProfileCard';
import { motion, AnimatePresence } from 'framer-motion';

const BRANCH_CONFIG = {
    dev:      { name: 'ENGINE_CORE',      accent: 'text-[var(--theme-primary)]', color: 'var(--theme-primary)', icon: <FiCpu />, type: 'dev' },
    esports:  { name: 'PERFORMANCE_SYNC', accent: 'text-[var(--status-error)]', color: 'var(--status-error)', icon: <FiActivity />, type: 'esports' },
    content:  { name: 'MEDIA_BROADCAST',  accent: 'text-[var(--status-warning)]', color: 'var(--status-warning)', icon: <FiZap />, type: 'content' },
    business: { name: 'SYSTEM_STRATEGY',  accent: 'text-[var(--theme-primary)]', color: 'var(--theme-primary)', icon: <FiTarget />, type: 'business' },
    art:      { name: 'VISUAL_TRACE',     accent: 'text-[var(--theme-secondary)]', color: 'var(--theme-secondary)', icon: <FiImage />, type: 'art' },
    writing:  { name: 'NARRATIVE_TRACE',  accent: 'text-[var(--status-success)]', color: 'var(--status-success)', icon: <FiTerminal />, type: 'writing' },
    audio:    { name: 'SONIC_AUDIO',     accent: 'text-[var(--theme-primary)]', color: 'var(--theme-primary)', icon: <FiMusic />, type: 'audio' },
    general:  { name: 'GLOBAL_LINK',      accent: 'text-[var(--theme-text-muted)]', color: 'var(--theme-text-muted)', icon: <FiHash />, type: 'general' },
};

const BranchLanding = () => {
    const { branch } = useParams();
    const navigate = useNavigate();
    const config = BRANCH_CONFIG[branch] || BRANCH_CONFIG.general;

    const { useFeed } = useSocial();
    const { data: feedData, fetchNextPage, hasNextPage, isFetchingNextPage } = useFeed({ shard: branch });
    const posts = feedData?.pages.flatMap(page => page.data) || [];

    // Mock data for featured operators in this branch
    const featuredOperators = [
        { id: 1, username: 'KHALI_DEV', rank: 'v4.0_ORACLE', skills: ['UE5', 'SYSTEM_CORE'] },
        { id: 2, username: 'WIZARD_ART', rank: 'v3.5_EXPEDITION', skills: ['VFX', 'BLENDER'] },
        { id: 3, username: 'STRATEGY_X', rank: 'v2.1_PHASE', skills: ['RANKED', 'OPS'] },
    ];

    return (
        <div className="flex-1 p-8 lg:p-20 space-y-32 bg-[var(--theme-bg)] pb-64 relative overflow-hidden selection:bg-[var(--theme-primary)]/30">
            
            {/* Cinematic Background Artifacts */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[180px] rounded-full" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[180px] rounded-full" />
            </div>

            {/* ── BRANCH SHOWCASE PREVIEW ── */}
            <section className="space-y-16 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 px-8">
                    <div className="space-y-6">
                        <div className="flex items-center gap-5">
                            <FiStar className={`${config.accent} animate-pulse scale-150 shadow-[0_0_20px_rgba(var(--theme-primary-rgb),0.5)]`} />
                            <span className="text-[12px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic opacity-30">DOMAIN_SPOTLIGHT_V4.08</span>
                        </div>
                        <h3 className="text-5xl md:text-8xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] leading-[0.85]">
                            {config.name} <br/> <span className="opacity-10 text-stroke-thin">SHOWCASE_MATRICE</span>
                        </h3>
                    </div>
                    <button 
                        onClick={() => navigate(`/community/${branch}/showcase`)}
                        className="px-12 py-7 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/30 transition-all italic group flex items-center gap-6 rounded-[2.5rem] shadow-inner font-black"
                    >
                        EXPLORE_FULL_REGISTRY <FiArrowRight className="group-hover:translate-x-3 transition-transform" strokeWidth={4} />
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {[1, 2, 3, 4].map((i) => (
                        <motion.div 
                            key={i} 
                            whileHover={{ y: -15, scale: 1.02 }}
                            onClick={() => navigate(`/community/${branch}/showcase`)}
                            className="group relative aspect-[3/4] rounded-[5rem] overflow-hidden border-2 border-[var(--theme-border)] bg-[var(--theme-card)] shadow-xl hover:shadow-6xl hover:border-[var(--theme-primary)]/40 transition-all cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-text)] via-[var(--theme-text)]/40 to-transparent z-10 opacity-80 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute inset-0 flex items-center justify-center text-[var(--theme-primary)] opacity-5 group-hover:opacity-10 transition-opacity duration-1000">
                                {React.cloneElement(config.icon, { size: 240, strokeWidth: 1 })}
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-12 z-20 space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-2.5 h-2.5 rounded-full bg-[var(--status-success)] shadow-[0_0_12px_rgba(var(--status-success-rgb),0.8)] animate-pulse" />
                                    <span className="text-[10px] font-black text-white uppercase tracking-[0.4em] italic leading-none opacity-60">SHARD_VERIFIED</span>
                                </div>
                                <div className="space-y-3">
                                    <h4 className="text-4xl font-black text-white uppercase italic tracking-tighter leading-none group-hover:text-[var(--theme-primary)] transition-colors">ALPHA_SHARD_{i}</h4>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-px bg-white/20 group-hover:w-full transition-all duration-700" />
                                        <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em] italic leading-none whitespace-nowrap">SYNC: NOMINAL</p>
                                    </div>
                                </div>
                                <div className="pt-8 border-t border-white/10 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all translate-y-6 group-hover:translate-y-0 duration-700">
                                    <p className="text-[10px] font-black text-white/60 uppercase tracking-[0.4em] italic">@{branch.toUpperCase()}_OPERATOR_{i}</p>
                                    <FiHash size={20} className="text-[var(--theme-primary)] animate-bounce" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 relative z-10">
                
                {/* ── MAIN BROADCAST CHANNEL ── */}
                <div className="lg:col-span-8 space-y-20">
                    <header className="flex flex-col md:flex-row md:items-end justify-between gap-16 pb-16 border-b-2 border-dashed border-[var(--theme-border)]/50">
                        <div className="space-y-8">
                            <div className="flex items-center gap-6">
                                <div className={`w-3.5 h-3.5 rounded-full animate-ping bg-current ${config.accent} opacity-40 shadow-xl`} />
                                <span className={`text-[12px] font-black uppercase tracking-[0.8em] ${config.accent} italic`}>BROADCAST_LIVE // TRANSMISSION_SYNC</span>
                            </div>
                            <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-[0.8]">
                                {config.name} <br /> <span className="opacity-10 text-stroke-thin">DOMAIN_HUB</span>
                            </h1>
                        </div>
                        <button className="px-16 py-7 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-[2.5rem] text-[12px] font-black uppercase tracking-[0.6em] hover:bg-[var(--theme-primary)] hover:text-white hover:scale-105 active:scale-95 transition-all shadow-4xl flex items-center gap-8 italic h-fit group font-black">
                            <FiPlus strokeWidth={5} className="group-hover:rotate-90 transition-transform" /> INITIATE_BURST
                        </button>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {posts.length > 0 ? (
                            <AnimatePresence>
                                {posts.map((post, idx) => (
                                    <motion.div
                                        key={post.id || idx}
                                        initial={{ opacity: 0, y: 40 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.05, duration: 0.6 }}
                                    >
                                        <PostCard post={post} />
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        ) : (
                            <div className="col-span-full py-64 text-center bg-[var(--theme-card)]/40 backdrop-blur-3xl rounded-[5rem] border-2 border-dashed border-[var(--theme-border)] flex flex-col items-center justify-center space-y-12 opacity-30 grayscale cursor-default hover:border-[var(--theme-primary)]/30 transition-all group shadow-sm">
                                <FiGlobe size={100} className="text-[var(--theme-text-muted)] animate-spin-slow group-hover:scale-125 transition-transform duration-[5s]" />
                                <div className="space-y-6">
                                    <p className="text-5xl font-black uppercase italic tracking-tighter text-[var(--theme-text)]">UPLINK_PENDING</p>
                                    <p className="text-[13px] uppercase font-black tracking-[1em] italic opacity-60 leading-none">SHARD SYNCHRONICITY IN PROGRESS...</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {hasNextPage && (
                        <button 
                            onClick={() => fetchNextPage()}
                            className="w-full py-12 text-[13px] font-black uppercase tracking-[0.8em] text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-all border-2 border-dashed border-[var(--theme-border)] rounded-[3.5rem] bg-[var(--theme-bg-alt)]/20 italic hover:bg-[var(--theme-card)] hover:shadow-6xl group shadow-inner"
                        >
                            {isFetchingNextPage ? 'SYNCHRONIZING_DOMAIN...' : 'FETCH_MORE_DOMAIN_DATA'}
                            <FiActivity size={24} className="inline-block ml-8 opacity-40 group-hover:opacity-100 transition-all group-hover:scale-125" />
                        </button>
                    )}
                </div>

                {/* ── DOMAIN SIDEBAR ── */}
                <aside className="lg:col-span-4 space-y-20">
                    
                    {/* Populant Grid: Using SubProfileCards */}
                    <div className="space-y-12">
                        <div className="flex items-center justify-between px-10">
                            <h3 className="text-[13px] font-black uppercase tracking-[0.8em] text-[var(--theme-text-muted)] italic flex items-center gap-5 leading-none opacity-40">
                                <FiUsers className={config.accent} /> POPULANT_INDEX
                            </h3>
                            <button className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-primary)] italic hover:bg-[var(--theme-primary)]/10 px-4 py-2 rounded-xl transition-all">VIEW_ALL</button>
                        </div>
                        <div className="grid gap-8">
                            {featuredOperators.map((op, idx) => (
                                <SubProfileCard key={op.id} type={config.type} data={op} />
                            ))}
                        </div>
                    </div>

                    {/* MISSION_LINK / LFG */}
                    <div className="bg-[var(--theme-text)] rounded-[5.5rem] p-16 text-[var(--theme-bg)] space-y-16 shadow-6xl shadow-black/30 relative overflow-hidden group border-2 border-white/5 mt-16">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--theme-primary)] opacity-[0.1] rounded-full blur-[120px] -mr-52 -mt-52 group-hover:scale-150 transition-transform duration-[12s]" />
                        <div className="relative z-10 flex items-center justify-between border-b-2 border-dashed border-white/10 pb-10 opacity-30">
                            <h3 className="text-[13px] font-black uppercase tracking-[0.8em] text-white italic leading-none">BOUNTY_BOARDS</h3>
                            <FiZap className="text-[var(--status-warning)] animate-pulse shadow-xl" size={32} strokeWidth={3} />
                        </div>
                        <div className="space-y-10 relative z-10">
                            {[
                                { title: 'ENGINE_ARCHITECT REQ', slots: '1/2', type: 'EXPERT_SYNC' },
                                { title: 'PRO SEEDING OPS', slots: '2/5', type: 'RANKED_PRO' },
                                { title: 'MESH_NETWORK_SETUP', slots: '0/3', type: 'LEGACY_SYNC' },
                            ].map((op, idx) => (
                                <div key={idx} className="p-10 bg-white/5 border border-white/5 rounded-[3.5rem] hover:bg-white/[0.08] hover:border-white/20 transition-all cursor-pointer group/card relative overflow-hidden shadow-2xl">
                                    <div className="flex justify-between items-start mb-6 relative z-10">
                                        <div className="space-y-4">
                                            <span className="block text-3xl font-black uppercase italic tracking-tighter leading-none group-hover/card:text-[var(--theme-primary)] transition-colors">{op.title}</span>
                                            <span className="block text-[10px] font-black uppercase tracking-[0.5em] text-white/30 italic">PROTOCOL_{op.type}</span>
                                        </div>
                                        <FiTarget size={28} className="text-[var(--theme-primary)] opacity-40 group-hover/card:rotate-90 transition-transform duration-[1.5s]" />
                                    </div>
                                    <div className="flex items-center justify-between pt-8 mt-4 border-t-2 border-dashed border-white/5 relative z-10">
                                        <div className="flex items-center gap-5">
                                            <div className="w-2.5 h-2.5 rounded-full bg-[var(--theme-primary)] animate-pulse shadow-[0_0_15px_rgba(var(--theme-primary-rgb),1)]" />
                                            <span className="text-[11px] font-black uppercase text-white/40 tracking-[0.5em] italic">CAP_REF: {op.slots}</span>
                                        </div>
                                        <FiArrowRight size={28} className="text-[var(--theme-primary)] opacity-0 group-hover/card:opacity-100 group-hover/card:translate-x-4 transition-all" strokeWidth={4} />
                                    </div>
                                    <FiHash size={150} className="absolute bottom-[-50px] right-[-50px] opacity-[0.03] text-white rotate-45 group-hover:rotate-0 transition-transform duration-[5s]" />
                                </div>
                            ))}
                        </div>
                        <button
                            onClick={() => navigate(`/community/${branch}/lfg`)}
                            className="w-full py-10 bg-white/5 hover:bg-[var(--theme-primary)] text-white rounded-[3rem] text-[14px] font-black uppercase tracking-[0.8em] transition-all italic relative z-10 border-2 border-white/5 shadow-inner group/btn font-black mt-8"
                        >
                            <span className="flex items-center justify-center gap-8 group-hover/btn:scale-105 transition-transform">ACCESS_MISSION_PROTOCOL <FiTerminal size={24} strokeWidth={4} /></span>
                        </button>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default BranchLanding;
