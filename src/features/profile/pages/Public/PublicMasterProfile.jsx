import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiActivity, FiUsers, FiGrid, FiBriefcase } from 'react-icons/fi';
import { Helmet } from 'react-helmet-async';

import { useProfile } from '@/services/mutators/useProfile';
import { useSocial } from '@/services/mutators/useSocial';
import { useTheme } from '@/app/providers/ThemeProvider';

import Navbar from '@/shared/components/Navbar';
import Footer from '@/shared/components/Footer';
import IdentityBanner from '../../components/IdentityBanner';
import AggregateStatsRow from '../../components/AggregateStatsRow';
import SubProfileGrid from '../../components/SubProfileGrid';
import SocialGraphPanel from '../../components/SocialGraphPanel';
import PostCard from '@/features/profile/components/PostCard';

const PublicMasterProfile = () => {
    const { username } = useParams();
    const navigate = useNavigate();
    const { setThemeVariant } = useTheme();
    const { usePublicProfile } = useProfile();
    const { useUserPosts } = useSocial();

    const [activeTab, setActiveTab] = useState('posts');

    useEffect(() => {
        setThemeVariant('profile');
    }, [setThemeVariant]);

    const { data: profile, isLoading: profileLoading } = usePublicProfile(username);
    const { data: postsData, isLoading: postsLoading } = useUserPosts(username);

    const allPosts = postsData?.pages.flatMap(page => page.data) || [];

    const tabs = [
        { id: 'posts', label: 'Broadcast_Feed', icon: FiActivity },
        { id: 'subs', label: 'Domain_Shards', icon: FiGrid },
    ];

    if (profileLoading) {
        return (
            <div className="min-h-screen bg-[var(--theme-bg)] flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-[var(--theme-primary)] border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="min-h-screen bg-[var(--theme-bg)] flex flex-col">
                <Navbar />
                <main className="flex-1 flex items-center justify-center p-6">
                    <div className="text-center space-y-8 max-w-lg">
                        <div className="w-24 h-24 bg-[var(--theme-card)] border-4 border-dashed border-[var(--theme-border)] rounded-[2.5rem] flex items-center justify-center mx-auto opacity-20">
                           <FiUsers size={48} />
                        </div>
                        <div>
                            <h2 className="text-3xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic">Entity_Not_Found</h2>
                            <p className="text-[var(--theme-text-muted)] font-black uppercase tracking-[0.2em] text-[11px] mt-4 opacity-40 italic">Requested node is currently offline or unreachable.</p>
                        </div>
                        <button onClick={() => navigate('/')} className="gzs-btn-primary !px-12">Return to Hub</button>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[var(--theme-bg)] theme-profile font-body flex flex-col">
            <Helmet>
                <title>{username}'s Identity | GzoneSphere</title>
            </Helmet>

            <Navbar />

            <main className="flex-1 max-w-[1700px] mx-auto w-full pb-48 px-6 lg:px-12 pt-12">
                
                {/* ── SECTION A: IDENTITY BANNER ── */}
                <IdentityBanner 
                    user={profile} 
                    masterProfile={profile} 
                    isOwner={false} 
                />

                {/* ── SECTION B: AGGREGATE STATS ── */}
                <AggregateStatsRow masterProfile={profile} />

                {/* ── MAIN CONTENT GRID ── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    
                    {/* ── CENTRAL COMMAND (8/12) ── */}
                    <div className="lg:col-span-8 space-y-12">
                        
                        {/* ── TAB NAVIGATION ── */}
                        <div className="flex items-center p-2 bg-[var(--theme-bg-alt)]/40 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-inner w-fit">
                            <div className="flex items-center gap-2">
                                {tabs.map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-4 px-8 py-4 rounded-3xl text-[11px] font-black uppercase tracking-[0.3em] transition-all italic ${
                                            activeTab === tab.id 
                                                ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] shadow-2xl scale-105' 
                                                : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-card)]/50'
                                        }`}
                                    >
                                        <tab.icon size={16} />
                                        <span>{tab.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* ── TAB CONTENT ── */}
                        <div className="relative min-h-[600px]">
                            <AnimatePresence mode="wait">
                                {activeTab === 'posts' && (
                                    <motion.div 
                                        key="posts" 
                                        initial={{ opacity: 0, y: 20 }} 
                                        animate={{ opacity: 1, y: 0 }} 
                                        exit={{ opacity: 0, y: -20 }}
                                        className="space-y-8"
                                    >
                                        {allPosts.length > 0 ? (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                {allPosts.map((post, idx) => (
                                                    <PostCard key={post.id || idx} post={post} />
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="py-32 text-center bg-[var(--theme-card)]/40 rounded-[3rem] border-4 border-dashed border-[var(--theme-border)]">
                                                <FiActivity size={48} className="mx-auto text-[var(--theme-text-muted)] opacity-20 mb-6" />
                                                <p className="text-xl font-black uppercase tracking-tighter text-[var(--theme-text-muted)]">No Broadcast Activity</p>
                                            </div>
                                        )}
                                    </motion.div>
                                )}

                                {activeTab === 'subs' && (
                                    <motion.div 
                                        key="subs" 
                                        initial={{ opacity: 0, scale: 0.98 }} 
                                        animate={{ opacity: 1, scale: 1 }} 
                                        exit={{ opacity: 0, scale: 0.98 }}
                                    >
                                        <SubProfileGrid 
                                            subProfiles={profile.sub_profiles} 
                                            isOwner={false} 
                                            username={username} 
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* ── SIDEBAR (4/12) ── */}
                    <div className="lg:col-span-4 space-y-12">
                        <SocialGraphPanel isOwner={false} masterProfile={profile} />
                        
                        {/* Summary Widget */}
                        <div className="bg-[var(--theme-text)] rounded-[3rem] p-10 text-[var(--theme-bg)] border-2 border-white/5 shadow-2xl shadow-black/20">
                             <div className="flex justify-between items-center opacity-30 mb-8">
                                 <span className="text-[10px] font-black uppercase tracking-[0.4em] italic leading-none">Authority_Pulse.v1</span>
                                 <FiBriefcase />
                             </div>
                             <div className="flex items-baseline gap-4">
                                 <span className="text-7xl font-black italic tracking-tighter text-white">{profile.reputation_score || 0}</span>
                             </div>
                             <div className="mt-8 h-1 bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-[var(--theme-primary)] w-[45%]" />
                             </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default PublicMasterProfile;
