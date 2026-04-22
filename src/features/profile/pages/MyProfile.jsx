import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    FiRss, FiGrid, FiSettings, FiSearch, FiBriefcase
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthProvider';
import { useProfile } from '@/services/mutators/useProfile';
import { useSocial } from '@/services/mutators/useSocial';
import { useTheme } from '@/app/providers/ThemeProvider';
import { Helmet } from 'react-helmet-async';

// Components
import ProfileSkillLayout from '../components/ProfileSkillLayout';
import IdentityBanner from '../components/IdentityBanner';
import AggregateStatsRow from '../components/AggregateStatsRow';
import SubProfileGrid from '../components/SubProfileGrid';
import SocialGraphPanel from '../components/SocialGraphPanel';
import ProfileSettingsForm from '../components/ProfileSettingsForm';
import PostCard from '@/features/profile/components/PostCard';

const MyProfile = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { setThemeVariant } = useTheme();
    const { useMyProfile, useSubProfiles } = useProfile();
    const { useUserPosts } = useSocial();

    const [activeTab, setActiveTab] = useState('feed');

    useEffect(() => {
        setThemeVariant('profile');
    }, [setThemeVariant]);

    const { data: profile } = useMyProfile();
    const { data: subProfiles = [] } = useSubProfiles();
    const { data: postsData } = useUserPosts(user?.username);

    const allPosts = postsData?.pages.flatMap(page => page.data) || [];

    const tabs = [
        { id: 'feed', label: 'Activity Feed', icon: FiRss },
        { id: 'subs', label: 'Game Profiles', icon: FiGrid },
        { id: 'identity', label: 'Settings', icon: FiSettings },
    ];

    return (
        <ProfileSkillLayout
            activeProfile={{ id: 'master', title: 'MASTER PROFILE' }}
            footer="Your core gaming reputation and unified presence. Manage specialized profiles below."
        >
            <Helmet>
                <title>My Profile | GzoneSphere</title>
            </Helmet>

            <div className="max-w-[1700px] mx-auto pb-48 px-6 lg:px-12">
                
                {/* ── SECTION A: IDENTITY BANNER ── */}
                <IdentityBanner 
                    user={user} 
                    masterProfile={profile} 
                    isOwner={true} 
                    onEditClick={() => setActiveTab('identity')}
                />

                {/* ── SECTION B: AGGREGATE STATS ── */}
                <AggregateStatsRow masterProfile={profile} />

                {/* ── MAIN CONTENT GRID ── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    
                    {/* ── CENTRAL COMMAND (8/12) ── */}
                    <div className="lg:col-span-8 space-y-12">
                        
                        <div className="flex items-center justify-between p-2 bg-[var(--theme-bg-alt)] rounded-lg border border-[var(--theme-border)] shadow-inner">
                            <div className="flex items-center gap-2">
                                {tabs.map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-3 px-6 py-3 rounded-md text-sm font-bold uppercase tracking-wider transition-all ${
                                            activeTab === tab.id 
                                                ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] shadow-[0_0_20px_rgba(255,255,255,0.2)] scale-105' 
                                                : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-card)]'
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
                                {activeTab === 'feed' && (
                                    <motion.div 
                                        key="feed" 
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
                                                <FiRss size={48} className="mx-auto text-[var(--theme-text-muted)] opacity-20 mb-6" />
                                                <p className="text-xl font-black uppercase tracking-tight text-[var(--theme-text-muted)]">No Recent Activity</p>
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
                                            subProfiles={subProfiles} 
                                            isOwner={true} 
                                            username={user?.username} 
                                        />
                                    </motion.div>
                                )}

                                {activeTab === 'identity' && (
                                    <motion.div 
                                        key="identity" 
                                        initial={{ opacity: 0, x: 20 }} 
                                        animate={{ opacity: 1, x: 0 }} 
                                        exit={{ opacity: 0, x: -20 }}
                                    >
                                        <ProfileSettingsForm profile={profile} user={user} />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* ── SIDEBAR (4/12) ── */}
                    <div className="lg:col-span-4 space-y-12">
                        <SocialGraphPanel isOwner={true} masterProfile={profile} />
                        
                        {/* Summary Widget */}
                        <div className="bg-[var(--theme-text)] rounded-sm p-10 text-[var(--theme-bg)] border-2 border-[var(--theme-primary)]/50 shadow-[0_0_20px_rgba(139,92,246,0.3)] group hover:scale-[1.02] transition-transform duration-500">
                             <div className="flex justify-between items-center opacity-70 mb-8">
                                 <span className="text-xs font-bold uppercase tracking-widest leading-none">Gamer Score</span>
                                 <FiBriefcase />
                             </div>
                             <div className="flex items-baseline gap-4">
                                 <span className="text-6xl font-black tracking-tight text-[var(--theme-bg)] drop-shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.5)]">{profile?.reputation_score || 0}</span>
                                 <span className="text-lg font-bold text-[var(--status-success)] animate-pulse shadow-[0_0_10px_rgba(var(--status-success-rgb),0.5)]">+0.0%</span>
                             </div>
                             <div className="mt-8 h-1 bg-[var(--theme-bg)]/20 rounded-full overflow-hidden">
                                <div className="h-full bg-[var(--theme-primary)] shadow-[0_0_10px_var(--theme-primary)] w-[65%]" />
                             </div>
                             <p className="mt-4 text-[10px] font-bold uppercase tracking-wider opacity-60">Global ranking: Top 15% in Platform</p>
                        </div>
                    </div>
                </div>
            </div>
        </ProfileSkillLayout>
    );
};

export default MyProfile;
