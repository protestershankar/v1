import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiShield, FiArrowRight, FiZap, FiTarget } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const OnboardingComplete = () => {
    const navigate = useNavigate();

    const handleEnterHub = () => {
        navigate('/profile');
    };

    return (
        <div className="min-h-screen bg-[var(--theme-bg)] flex flex-col items-center justify-center py-20 px-6 font-body text-[var(--theme-text)] overflow-hidden relative theme-profile">
            {/* Background Glows */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--theme-primary)]/10 blur-[180px] rounded-full -mr-96 -mt-96 pointer-events-none animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[var(--theme-primary)]/5 blur-[120px] rounded-full -ml-40 -mb-40 pointer-events-none"></div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative z-10 max-w-2xl w-full text-center"
            >
                <div className="flex justify-center mb-12">
                    <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                        className="w-24 h-24 bg-[var(--status-success)] rounded-full flex items-center justify-center text-white shadow-[0_0_80px_rgba(var(--status-success-rgb),0.3)] border-8 border-[var(--status-success)]/10"
                    >
                        <FiCheckCircle size={48} />
                    </motion.div>
                </div>

                <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 text-white/50 text-[10px] font-black uppercase tracking-[0.4em] rounded-full border border-white/10 mb-8">
                    PROTOCOL SUCCESS // VERIFIED IDENTITY
                </div>
                
                <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 italic leading-[0.9]">
                    WELCOME TO <br />
                    <span className="text-[var(--theme-primary)]">THE HUB.</span>
                </h1>
                
                <p className="text-[var(--theme-text-muted)] max-w-md mx-auto font-medium mb-16 px-6 italic uppercase tracking-widest text-[11px] opacity-60">
                    Your master identity is active. You have established a Truth Level 1 verification. Connect, play, and build with verifiable proof.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-lg mx-auto mb-16 px-6">
                    <div className="flex items-center gap-4 px-6 py-4 bg-[var(--theme-bg-alt)] rounded-2xl border border-[var(--theme-border)] shadow-inner">
                        <FiZap className="text-[var(--status-warning)]" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-[var(--theme-text-muted)]">NODE STATUS: ACTIVE</span>
                    </div>
                    <div className="flex items-center gap-4 px-6 py-4 bg-[var(--theme-bg-alt)] rounded-2xl border border-[var(--theme-border)] shadow-inner">
                        <FiTarget className="text-[var(--theme-primary)]" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-[var(--theme-text-muted)]">TRUST LEVEL: 1.0</span>
                    </div>
                </div>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleEnterHub}
                    className="px-20 py-7 bg-white text-black text-sm font-black uppercase tracking-[0.4em] rounded-3xl shadow-[0_20px_60px_rgba(255,255,255,0.1)] transition-all flex items-center justify-center gap-6 mx-auto group"
                >
                    ENTER MASTER HUB <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
                </motion.button>
            </motion.div>

            {/* Marquee Ticker */}
            <div className="absolute bottom-12 left-0 w-full overflow-hidden opacity-5">
                <div className="flex items-center gap-32 text-[10px] font-black text-[var(--theme-text)] uppercase tracking-[1em] whitespace-nowrap animate-[marquee_40s_linear_infinite] italic">
                    SYNCING IDENTITY... TRUTH VERIFIED... NODE ESTABLISHED... SYNCING IDENTITY... TRUTH VERIFIED... NODE ESTABLISHED...
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
            `}} />
        </div>
    );
};

export default OnboardingComplete;
