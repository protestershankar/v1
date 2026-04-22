import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiArrowLeft, FiCpu, FiLoader, FiTerminal, FiGlobe, FiHash, FiZap } from 'react-icons/fi';
import Navbar from '@/shared/components/Navbar';

export default function CompanyPlaceholder({ title = "FEATURE_PENDING" }) {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[var(--theme-bg)] theme-community font-body flex flex-col selection:bg-[var(--theme-primary)]/30">
            <Helmet>
                <title>{title} | GzoneSphere Ops</title>
            </Helmet>

            <Navbar />

            <main className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-12">
                <div className="relative group">
                    <div className="absolute inset-0 bg-[var(--theme-primary)]/20 blur-[100px] rounded-full group-hover:blur-[120px] transition-all duration-1000" />
                    <div className="relative w-40 h-40 bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[3.5rem] border-2 border-[var(--theme-border)] flex items-center justify-center shadow-4xl group-hover:scale-110 transition-transform duration-700">
                        <FiCpu size={60} className="text-[var(--theme-primary)] animate-spin-slow opacity-40" />
                        <FiLoader size={30} className="absolute inset-0 m-auto text-[var(--theme-primary)] animate-spin" />
                    </div>
                </div>

                <div className="space-y-6 max-w-2xl relative z-10">
                    <div className="flex items-center justify-center gap-6 group">
                        <div className="w-16 h-1 bg-[var(--theme-primary)] rounded-full animate-pulse shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.5)]" />
                        <span className="text-[12px] font-black uppercase tracking-[0.8em] text-[var(--theme-primary)] italic leading-none opacity-80">v4.08_MODULE_ENCRYPTION</span>
                        <div className="w-16 h-1 bg-[var(--theme-primary)] rounded-full animate-pulse shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.5)]" />
                    </div>
                    
                    <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic text-[var(--theme-text)] leading-none">
                        {title.split('_')[0]} <br/>
                        <span className="text-transparent text-stroke-thin opacity-20">{title.split('_').slice(1).join('_') || 'PROTOCOL'}</span>
                    </h1>

                    <p className="text-[13px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] opacity-30 italic leading-relaxed max-w-lg mx-auto">
                        This operational shard is currently undergoing architectural synchronization. The core logic is being calibrated for maximum throughput.
                    </p>
                </div>

                <div className="flex flex-wrap gap-6 relative z-10 pt-8">
                    <button 
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-4 px-10 py-5 bg-[var(--theme-bg-alt)]/50 backdrop-blur-xl border-2 border-[var(--theme-border)] rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:border-[var(--theme-primary)]/30 transition-all italic shadow-inner group/back"
                    >
                        <FiArrowLeft strokeWidth={3} className="group-hover/back:-translate-x-1 transition-transform" /> REVERT_TO_BASE
                    </button>
                    <button 
                        onClick={() => navigate('/company')}
                        className="flex items-center gap-4 px-10 py-5 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] italic hover:bg-[var(--theme-primary)] hover:text-white hover:scale-105 active:scale-95 transition-all shadow-4xl border-4 border-white/5"
                    >
                        OPERATIONAL_DASHBOARD <FiZap strokeWidth={3} className="animate-pulse" />
                    </button>
                </div>

                {/* Tactical Telemetry Artifacts */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl pt-12 opacity-20 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                    <TelemetryItem icon={<FiTerminal />} label="SHARD_ID" value="0X_B33F" />
                    <TelemetryItem icon={<FiGlobe />} label="REGION" value="IND_NW_1" />
                    <TelemetryItem icon={<FiHash />} label="CORE_v" value="v4.0.ALPHA" />
                    <TelemetryItem icon={<FiZap />} label="LATENCY" value="1.2MS" />
                </div>
            </main>
        </div>
    );
}

function TelemetryItem({ icon, label, value }) {
    return (
        <div className="flex flex-col items-center gap-2">
            <div className="text-[var(--theme-primary)]">{icon}</div>
            <p className="text-[8px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] leading-none">{label}</p>
            <p className="text-[10px] font-black text-[var(--theme-text)] tabular-nums">{value}</p>
        </div>
    );
}
