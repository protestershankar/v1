import { FiEye, FiArrowLeft, FiEdit2, FiShield, FiActivity, FiGlobe } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/shared/components/Navbar';
import Footer from '@/shared/components/Footer';
import React from 'react';

/**
 * ProfileSkillLayout
 * Shared standalone layout for all Profile Skill pages.
 */
export default function ProfileSkillLayout({
    activeProfile, // { id, title }
    title,         // Fallback title
    subtitle,
    footer,
    noPadding = false,
    showViewAsCompany = false,
    onToggleViewAsCompany,
    children,
}) {
    const navigate = useNavigate();

    return (
        <div className={`min-h-screen flex flex-col bg-[var(--theme-bg)] theme-${activeProfile?.id || 'profile'} font-body selection:bg-[var(--theme-primary)]/30`}>
            {/* Fixed Header Stack */}
            <div className="fixed top-0 left-0 w-full z-50">
                <Navbar />

                {/* Sub-Navigation: Forensic Tactical Bridge */}
                <header className="w-full bg-[var(--theme-card)]/80 backdrop-blur-3xl py-4 flex items-center justify-between px-12 border-b-2 border-dashed border-[var(--theme-border)] shadow-4xl relative overflow-hidden group/header">
                    <div className="flex items-center gap-8 relative z-10">
                        <button 
                            onClick={() => navigate('/profile')}
                            className="w-12 h-12 bg-[var(--theme-bg-alt)]/60 hover:bg-[var(--theme-text)] hover:text-[var(--theme-bg)] rounded-[1.2rem] flex items-center justify-center text-[var(--theme-text)] transition-all shadow-inner border-2 border-[var(--theme-border)] group/back"
                        >
                            <FiArrowLeft strokeWidth={3} className="group-hover/back:-translate-x-1 transition-transform" />
                        </button>
                        <div className="flex flex-col">
                             <div className="flex items-center gap-4">
                                <span className="text-[var(--theme-primary)] text-[10px] font-black tracking-[0.5em] uppercase italic leading-none animate-pulse">
                                    DOMAIN_PROTOCOL_v4.08
                                </span>
                                <div className="w-2 h-2 bg-[var(--theme-primary)] rounded-full animate-ping" />
                             </div>
                            <span className="text-[var(--theme-text-muted)] text-[11px] font-black tracking-[0.3em] uppercase italic leading-none opacity-40 mt-1">
                                IDENTITY_ORCHESTRATION_LAYER
                            </span>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-8 relative z-10">
                         <button className="px-8 py-3 bg-transparent border-2 border-[var(--theme-border)] rounded-xl text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] hover:border-[var(--theme-primary)] hover:text-[var(--theme-primary)] transition-all italic leading-none">
                            SYST_SUPPORT
                        </button>
                        <div className="w-px h-8 bg-gradient-to-b from-transparent via-[var(--theme-border)] to-transparent" />
                        <div className="flex items-center gap-4 px-6 py-2 bg-[var(--status-success-soft)]/10 border-2 border-[var(--status-success)]/10 rounded-full">
                            <div className="w-2.5 h-2.5 bg-[var(--status-success)] rounded-full animate-pulse shadow-[0_0_15px_rgba(var(--status-success-rgb),0.8)]" />
                            <span className="text-[10px] font-black text-[var(--status-success)] uppercase tracking-[0.4em] italic leading-none">LIVE_SYNC_OK</span>
                        </div>
                    </div>
                    {/* Background ID trace */}
                    <div className="absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-[var(--theme-primary)]/[0.02] to-transparent pointer-events-none" />
                </header>
            </div>

            {/* Content Spacer to account for fixed headers */}
            <div className="h-[145px]" />

            {/* Page header (Forensic Identity Matrix) */}
            {(activeProfile || title) && (
                <div className="w-full max-w-[1600px] mx-auto px-10 pt-20 pb-0 flex flex-col xl:flex-row xl:items-end justify-between gap-12 relative z-10">
                    <div className="space-y-8">
                        <div className="flex items-center gap-6 mb-4 flex-wrap">
                            <div className="flex items-center gap-4 px-6 py-2.5 bg-[var(--theme-primary)]/10 border-2 border-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-[1.2rem] text-[10px] font-black uppercase tracking-[0.4em] italic shadow-sm">
                                <FiActivity size={14} strokeWidth={3} className="animate-pulse" />
                                {activeProfile?.id === 'master' ? 'EXEC_COMMAND_CENTRAL' : 'ACTIVE_FACADE_SHARD'}
                            </div>
                             <div className="flex items-center gap-4 px-6 py-2.5 bg-[var(--theme-bg-alt)]/60 border-2 border-[var(--theme-border)] text-[var(--theme-text-muted)] rounded-[1.2rem] text-[10px] font-black uppercase tracking-[0.4em] italic shadow-inner">
                                <FiGlobe size={14} strokeWidth={3} /> VISIBLE_IN_SPHERE
                            </div>
                        </div>
                        <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter italic leading-[0.8] text-[var(--theme-text)]">
                            {activeProfile?.title || title}
                        </h1>
                        {subtitle && (
                            <p className="text-2xl md:text-3xl font-black uppercase tracking-[0.1em] text-[var(--theme-text-muted)] opacity-60 italic leading-tight max-w-4xl">{subtitle}</p>
                        )}
                    </div>

                    <div className="flex items-center gap-6 pb-2">
                        <button 
                            onClick={onToggleViewAsCompany}
                            className={`flex items-center gap-5 px-12 py-5 rounded-[1.8rem] text-[11px] font-black uppercase tracking-[0.4em] transition-all border-4 italic shadow-4xl ${
                                showViewAsCompany 
                                ? 'bg-[var(--theme-primary)] text-white border-white/10 shadow-[0_0_40px_rgba(var(--theme-primary-rgb),0.3)] scale-105' 
                                : 'bg-[var(--theme-card)] text-[var(--theme-text-muted)] border-[var(--theme-border)] hover:border-[var(--theme-primary)] hover:text-[var(--theme-primary)]'
                            }`}
                        >
                            <FiEye size={20} strokeWidth={3} /> 
                            {showViewAsCompany ? 'EXIT_COMPANY_VIEW' : 'VIEW_AS_COMPANY'}
                        </button>
                    </div>
                </div>
            )}

            {/* Sub-Navigation Tabs */}
            {activeProfile && (activeProfile.id === 'master' || activeProfile.id === 'network' || activeProfile.id === 'facades' || activeProfile.id === 'how-it-works') && (
                <div className="w-full max-w-[1600px] mx-auto px-10 mt-20 mb-10 relative z-10">
                    <div className="flex items-center gap-12 border-b-2 border-dashed border-[var(--theme-border)]/50 pb-8 overflow-x-auto no-scrollbar">
                        {[
                            { id: 'master', label: 'IDENTITY_HUB', path: '/profile' },
                            { id: 'network', label: 'NETWORK_MARKET', path: '/profile/network' },
                            { id: 'facades', label: 'FACADE_ORCHESTRATION', path: '/onboarding/persona' },
                            { id: 'how-it-works', label: 'TRUST_SYSTEM_LOG', path: '/profile/how-it-works' },
                        ].map(tab => (
                            <button 
                                key={tab.id}
                                onClick={() => navigate(tab.path)}
                                className={`text-[12px] font-black uppercase tracking-[0.5em] italic transition-all whitespace-nowrap pb-4 border-b-4 relative group/tab ${
                                    activeProfile?.id === tab.id 
                                    ? 'text-[var(--theme-primary)] border-[var(--theme-primary)] translate-y-1' 
                                    : 'text-[var(--theme-text-muted)] border-transparent hover:text-[var(--theme-text)] opacity-40 hover:opacity-100'
                                }`}
                            >
                                {tab.label}
                                {activeProfile?.id === tab.id && (
                                    <div className="absolute -bottom-[6px] left-1/2 -translate-x-1/2 w-2 h-2 bg-[var(--theme-primary)] rounded-full shadow-[0_0_10px_rgba(var(--theme-primary-rgb),0.8)]" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="flex-1 relative z-10">
                {noPadding ? children : (
                    <div className="w-full max-w-[1600px] mx-auto px-10 py-16">
                        {children}
                    </div>
                )}
            </main>

            <Footer />
            
            {/* Background Aesthetic Artifacts */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
                <div className="absolute top-[20%] right-[-10%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[200px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-[10%] left-[-10%] w-[50%] h-[50%] bg-[var(--theme-primary)]/5 blur-[180px] rounded-full" />
            </div>
        </div>
    );
}
