import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiZap, FiFilter, FiCheckCircle, FiUser, FiActivity, FiGlobe, FiTarget, FiCpu, FiTerminal } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/shared/components/Navbar';
import Footer from '@/shared/components/Footer';
import { SUB_PROFILES } from '@/shared/data/profileSkillData';

const DOMAIN_TYPES = ['all', 'dev', 'esports', 'content', 'business', 'art', 'writing', 'audio'];

export default function Discovery() {
    const navigate = useNavigate();
    const [selectedType, setSelectedType] = useState('all');
    const [search, setSearch] = useState('');

    const filtered = (SUB_PROFILES || []).filter(p => {
        const matchesType = selectedType === 'all' || p.type === selectedType;
        const matchesSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.type.includes(search.toLowerCase());
        return matchesType && matchesSearch;
    });

    return (
        <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] font-body selection:bg-[var(--theme-primary)]/30 theme-profile pb-32">
            <Helmet>
                <title>Talent Discovery | GzoneSphere Registry</title>
                <meta name="description" content="Discover professional gaming talent across all domains - developers, esports athletes, creators, and artists." />
            </Helmet>
            <Navbar />

            {/* Cinematic Background Artifacts */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[var(--theme-primary)]/5 blur-[150px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-[5%] left-[-10%] w-[50%] h-[50%] bg-[var(--theme-secondary)]/5 blur-[150px] rounded-full" />
            </div>

            <header className="pt-40 pb-20 relative z-10 px-8 lg:px-16 border-b-2 border-dashed border-[var(--theme-border)]/50">
                <div className="max-w-[1600px] mx-auto space-y-12">
                    <div className="space-y-6">
                        <div className="flex items-center gap-6 group">
                            <div className="w-16 h-1 bg-[var(--theme-primary)] rounded-full animate-pulse-slow shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.5)]" />
                            <span className="text-[12px] font-black uppercase tracking-[0.8em] text-[var(--theme-primary)] italic leading-none opacity-80">v4.0_REGISTRY_INDEX</span>
                        </div>
                        <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter italic leading-[0.8] text-[var(--theme-text)]">Talent <br/><span className="text-transparent text-stroke-thin opacity-20">DISCOVERY</span></h1>
                    </div>

                    <div className="flex flex-wrap gap-8 items-end justify-between">
                         {/* Tactical Search */}
                        <div className="flex items-center gap-6 bg-[var(--theme-card)]/80 backdrop-blur-3xl border-2 border-[var(--theme-border)] rounded-[2.5rem] px-10 py-5 w-full md:max-w-xl shadow-4xl group/search">
                            <FiSearch size={28} className="text-[var(--theme-primary)] opacity-40 group-focus-within/search:opacity-100 transition-all rotate-[-10deg]" strokeWidth={3} />
                            <input
                                type="text"
                                placeholder="TRACE_OPERATOR_SIGNATURE..."
                                className="bg-transparent border-none outline-none text-[15px] font-black italic text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] placeholder:opacity-20 uppercase tracking-widest w-full"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        {/* Domain Filter Pills */}
                        <div className="flex flex-wrap gap-4 bg-[var(--theme-bg-alt)]/50 backdrop-blur-xl p-3 rounded-[3rem] border-2 border-[var(--theme-border)] shadow-inner">
                            {DOMAIN_TYPES.map(type => (
                                <button 
                                    key={type}
                                    onClick={() => setSelectedType(type)}
                                    className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest italic transition-all ${selectedType === type ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] shadow-4xl scale-105' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'}`}
                                >
                                    {type === 'all' ? 'ALL_DOMAINS' : `${type}_SHARD`}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-[1600px] mx-auto px-8 lg:px-16 py-24 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
                    <AnimatePresence mode="popLayout">
                        {filtered.length > 0 ? filtered.map((profile, i) => (
                            <ProfileDiscoveryCard key={profile.id || i} profile={profile} delay={i * 0.05} />
                        )) : (
                            <div className="col-span-full py-40 text-center space-y-8">
                                <FiCpu size={80} className="mx-auto text-[var(--theme-primary)] opacity-10 animate-spin-slow" />
                                <p className="text-[14px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] opacity-30 italic">NO_MATCHING_SIGNATURES_DETECTED</p>
                            </div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Global Telemetry Artifacts */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mt-32">
                     <TelemetryCard label="REGISTRY_HEALTH" value="OPTIMAL" icon={<FiActivity />} color="var(--status-success)" />
                     <TelemetryCard label="OPERATOR_COUNT" value={SUB_PROFILES.length.toString()} icon={<FiGlobe />} color="var(--theme-primary)" />
                     <TelemetryCard label="DOMAINS_ACTIVE" value="7" icon={<FiCpu />} color="var(--status-warning)" />
                     <TelemetryCard label="CORE_VERSION" value="v4.0_MOD" icon={<FiTerminal />} color="var(--theme-secondary)" />
                </div>
            </main>

            <Footer />
        </div>
    );
}

function ProfileDiscoveryCard({ profile, delay }) {
    const navigate = useNavigate();
    return (
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            onClick={() => navigate(`/u/${profile.name.toLowerCase().replace(/\s/g, '_')}`)}
            className="group bg-[var(--theme-card)]/80 backdrop-blur-3xl border-2 border-[var(--theme-border)] rounded-[4rem] p-10 space-y-8 hover:border-[var(--theme-primary)]/40 hover:translate-y-[-10px] transition-all cursor-pointer shadow-4xl relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--theme-primary)] opacity-5 rounded-full blur-[40px] -mr-16 -mt-16 group-hover:opacity-10 transition-opacity" />
            
            <div className="flex justify-between items-start relative z-10">
                <div className="w-20 h-20 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-[2rem] flex items-center justify-center text-[var(--theme-primary)] shadow-inner group-hover:rotate-12 transition-transform duration-700">
                    <FiUser size={32} strokeWidth={2.5} />
                </div>
                <div className="bg-[var(--theme-bg-alt)] px-5 py-2 rounded-full border border-[var(--theme-border)]">
                    <span className="text-[9px] font-black uppercase tracking-widest text-[var(--theme-text)] italic opacity-60">ID_SHARD: {Math.floor(Math.random() * 9999)}</span>
                </div>
            </div>

            <div className="space-y-3 relative z-10">
                <div className="flex items-center gap-3">
                    <div className="w-1 h-3 bg-[var(--theme-primary)] rounded-full animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-primary)] italic opacity-80">{profile.type}_DOMAIN</span>
                </div>
                <h3 className="text-3xl font-black uppercase italic tracking-tighter text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors leading-[0.9]">{profile.name}</h3>
                <p className="text-[11px] font-medium text-[var(--theme-text-muted)] italic leading-relaxed uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">SPECIALIZING_IN_{profile.skills?.[0]?.toUpperCase() || 'CORE_SYSTEMS'}</p>
            </div>

            <div className="flex flex-wrap gap-2 relative z-10 pt-4 border-t-2 border-dashed border-[var(--theme-border)]/30">
                {profile.skills?.slice(0, 3).map(skill => (
                    <span key={skill} className="px-5 py-2 bg-[var(--theme-bg-alt)] border border-[var(--theme-border)] rounded-xl text-[9px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] group-hover:text-[var(--theme-primary)] group-hover:border-[var(--theme-primary)]/20 transition-all">{skill}</span>
                ))}
            </div>

            <div className="absolute bottom-6 right-10 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                <FiTarget className="text-[var(--theme-primary)]" size={24} />
            </div>
        </motion.div>
    );
}

function TelemetryCard({ label, value, icon, color }) {
    return (
        <div className="bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[3rem] border-2 border-[var(--theme-border)] p-10 shadow-4xl space-y-4 hover:border-[var(--theme-primary)]/40 hover:-translate-y-2 transition-all group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--theme-primary)] opacity-5 rounded-full blur-[40px] -mr-16 -mt-16" />
            <div className="flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic opacity-30 leading-none group-hover:text-[var(--theme-primary)] transition-colors group-hover:opacity-60">
                 {React.cloneElement(icon, { size: 16, strokeWidth: 3, className: 'animate-pulse' })} {label}
            </div>
            <p className="text-3xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] leading-none relative z-10" style={{ color: color }}>{value}</p>
        </div>
    );
}
