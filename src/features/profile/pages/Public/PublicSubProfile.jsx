import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiLoader, FiGlobe, FiLock } from 'react-icons/fi';
import { Helmet } from 'react-helmet-async';

import { useProfile } from '@/services/mutators/useProfile';
import { useTheme } from '@/app/providers/ThemeProvider';

import Navbar from '@/shared/components/Navbar';
import Footer from '@/shared/components/Footer';

// Section Components
import Section1_Header from '../../components/sections/Section1_Header';
import Section2_Focus from '../../components/sections/Section2_Focus';
import Section3_SkillMatrix from '../../components/sections/Section3_SkillMatrix';
import Section4_Tools from '../../components/sections/Section4_Tools';
import Section5_Projects from '../../components/sections/Section5_Projects';
import Section6_Activity from '../../components/sections/Section6_Activity';
import Section7_Availability from '../../components/sections/Section7_Availability';
import Section8_Media from '../../components/sections/Section8_Media';

// Domain-Specific Blocks
import EsportsGameBlock from '../../components/domains/EsportsGameBlock';
import ContentPlatformsBlock from '../../components/domains/ContentPlatformsBlock';

const DOMAIN_BLOCKS = {
    esports: EsportsGameBlock,
    content: ContentPlatformsBlock,
};

const PublicSubProfile = () => {
    const { username, type } = useParams();
    const navigate = useNavigate();
    const { setThemeVariant } = useTheme();
    const { usePublicProfile } = useProfile();

    useEffect(() => {
        setThemeVariant(type || 'profile');
    }, [type, setThemeVariant]);

    const { data: subProfile, isLoading: profileLoading } = usePublicProfile(username, type);

    if (profileLoading) {
        return (
            <div className="min-h-screen bg-[var(--theme-bg)] flex items-center justify-center">
                 <div className="relative">
                    <FiLoader className="animate-spin text-[var(--theme-primary)]" size={48} strokeWidth={3} />
                    <div className="absolute inset-0 bg-[var(--theme-primary)]/10 blur-xl animate-pulse" />
                </div>
            </div>
        );
    }

    if (!subProfile) {
        return (
            <div className="min-h-screen bg-[var(--theme-bg)] flex flex-col text-[var(--theme-text)]">
                <Navbar />
                <main className="flex-1 flex items-center justify-center p-12">
                     <div className="text-center space-y-12 max-w-2xl mx-auto">
                        <div className="w-24 h-24 bg-[var(--theme-bg-alt)] border-2 border-dashed border-[var(--theme-border)] rounded-[2.5rem] mx-auto flex items-center justify-center text-[var(--theme-text-muted)] opacity-20">
                            <FiGlobe size={48} />
                        </div>
                        <div className="space-y-4">
                            <h2 className="text-5xl font-black uppercase text-[var(--theme-text)] italic tracking-tighter">fragment_id_not_found</h2>
                            <p className="text-[var(--theme-text-muted)] font-black uppercase tracking-[0.4em] text-[11px] italic opacity-40">The requested identity shard is currently offline or unauthorized.</p>
                        </div>
                        <button onClick={() => navigate(`/u/${username}`)} className="gzs-btn-primary !px-12 !py-6 italic flex items-center gap-6 mx-auto group">
                            <FiArrowLeft className="group-hover:-translate-x-2 transition-transform" strokeWidth={3} /> RETURN_TO_MASTER_DOMAIN
                        </button>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    // Privacy Guard
    const isPrivate = subProfile.visibility === 'private';
    const isConnectionsOnly = subProfile.visibility === 'connections-only';
    const isConnected = subProfile.is_connected; // Assume this comes from backend

    if (isPrivate || (isConnectionsOnly && !isConnected)) {
        return (
            <div className="min-h-screen bg-[var(--theme-bg)] flex flex-col">
                <Navbar />
                <main className="flex-1 flex items-center justify-center p-12">
                     <div className="text-center space-y-8 max-w-lg mx-auto">
                        <div className="w-24 h-24 bg-[var(--theme-card)] border-4 border-[var(--theme-border)] rounded-[2.5rem] mx-auto flex items-center justify-center text-[var(--theme-text-muted)] opacity-20">
                            <FiLock size={48} />
                        </div>
                        <div>
                            <h2 className="text-3xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic">Shard_Encrypted</h2>
                            <p className="text-[var(--theme-text-muted)] font-black uppercase tracking-[0.2em] text-[11px] mt-4 opacity-40 italic">
                                {isPrivate ? 'This identity shard is private.' : 'This shard is only visible to verified connections.'}
                            </p>
                        </div>
                        <button onClick={() => navigate(`/u/${username}`)} className="gzs-btn-primary !px-12">Return to Master Profile</button>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className={`min-h-screen bg-[var(--theme-bg)] theme-${type} font-body flex flex-col selection:bg-[var(--theme-primary)]/30`}>
            <Helmet>
                <title>{username} | {type.toUpperCase()} | GzoneSphere</title>
            </Helmet>

            <Navbar />

            <main className="flex-1 max-w-[1400px] mx-auto w-full space-y-12 pb-48 px-6 lg:px-12 pt-32 relative z-10">
                
                {/* Back Link */}
                <button 
                    onClick={() => navigate(`/u/${username}`)}
                    className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-all italic mb-8 group"
                >
                    <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" /> 
                    Back_to_Master_Nexus
                </button>

                {/* ── 8-SECTION SYSTEM ── */}
                <div className="space-y-12">
                    <Section1_Header profileData={subProfile} isOwner={false} />
                    
                    {/* Unique Domain Block */}
                    {DOMAIN_BLOCKS[type] && (
                        <div className="w-full">
                            {React.createElement(DOMAIN_BLOCKS[type], { data: subProfile, isOwner: false })}
                        </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        <div className="lg:col-span-8 space-y-12">
                            <Section2_Focus profileData={subProfile} isOwner={false} />
                            <Section3_SkillMatrix profileData={subProfile} isOwner={false} />
                            <Section5_Projects profileData={subProfile} isOwner={false} />
                            <Section6_Activity profileData={subProfile} isOwner={false} />
                        </div>
                        
                        <div className="lg:col-span-4 space-y-12">
                            <Section4_Tools profileData={subProfile} isOwner={false} />
                            <Section7_Availability profileData={subProfile} isOwner={false} />
                            <Section8_Media profileData={subProfile} isOwner={false} />
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default PublicSubProfile;
