import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    FiCode, FiAward, FiSmartphone, FiBriefcase, FiEdit3, FiMusic, 
    FiArrowRight, FiArrowLeft, FiPlus, FiCheck, FiCpu, FiShield, FiUser, FiZap, FiTarget
} from 'react-icons/fi';
import { useTheme } from '@/app/providers/ThemeProvider';
import { useAuth } from '@/app/providers/AuthProvider';
import { mockApiService } from '@/services/mockApiService';
import Navbar from '@/shared/components/Navbar';
import Footer from '@/shared/components/Footer';
import { useToast } from '@/shared/components/Toast';

const SUB_PROFILE_TYPES = [
    { type: 'dev',      label: 'Developer',         icon: FiCode,       desc: 'Logic, systems, and technical architecture.' },
    { type: 'esports',  label: 'Esports Pro',       icon: FiAward,      desc: 'Competitive performance and strategy.' },
    { type: 'content',  label: 'Content Creator',   icon: FiSmartphone, desc: 'Digital storytelling and community growth.' },
    { type: 'business', label: 'Esports Mgmt',      icon: FiBriefcase,  desc: 'Publishing, economy, and operations.' },
    { type: 'art',      label: 'Game Artist',       icon: FiEdit3,      desc: 'Visual identity and immersive aesthetics.' },
    { type: 'writing',  label: 'Writer & Lore',     icon: FiEdit3,      desc: 'World-building, narrative, and script-work.' },
    { type: 'audio',    label: 'Audio & SFX',       icon: FiMusic,      desc: 'Soundscapes, SFX, and adaptive scores.' },
];

const CreateSubProfile = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { showToast } = useToast();
    const { setThemeVariant } = useTheme();
    
    const [step, setStep] = useState(1);
    const [isinitializing, setIsInitializing] = useState(false);
    const [selectedType, setSelectedType] = useState(null);
    const [formData, setFormData] = useState({
        username: '',
        slogan: '',
    });

    useEffect(() => {
        setThemeVariant('profile');
    }, [setThemeVariant]);

    useEffect(() => {
        if (selectedType && !formData.username) {
            setFormData(prev => ({ ...prev, username: `${user?.username}_${selectedType.type}` }));
        }
    }, [selectedType, user]);

    const handleInitialize = async () => {
        if (!selectedType || !formData.username) return;
        
        setIsInitializing(true);
        try {
            await mockApiService.createSubProfile(user.id, {
                type: selectedType.type,
                username: formData.username,
                slogan: formData.slogan,
                rank: 'Level 1.1 Initiate',
            });
            
            showToast(`${selectedType.label} profile created!`, 'success');
            navigate(`/profile/${selectedType.type}`);
        } catch (error) {
            showToast('Failed to create sub-profile.', 'error');
        } finally {
            setIsInitializing(false);
        }
    };

    return (
        <div className="min-h-screen bg-[var(--theme-bg)] font-body flex flex-col theme-profile">
            <Navbar />

            <main className="flex-1 max-w-7xl mx-auto w-full px-8 py-20 flex items-center justify-center">
                <AnimatePresence mode="wait">
                    {/* STEP 1: CATEGORY SELECTION */}
                    {step === 1 && (
                        <motion.div 
                            key="step1"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="space-y-20 w-full"
                        >
                            <header className="text-center space-y-6">
                                <div className="inline-flex items-center gap-3 px-6 py-2 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-full text-xs font-bold uppercase tracking-widest border border-[var(--theme-primary)]/20 shadow-sm">
                                    <FiZap /> Step 01: Select Your Role
                                </div>
                                <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight text-[var(--theme-text)] leading-none">
                                    Create <span className="text-[var(--theme-primary)]">Profile</span>
                                </h1>
                                <p className="text-[var(--theme-text-muted)] font-medium max-w-xl mx-auto text-lg leading-relaxed opacity-80">
                                    Set up a specialized profile to showcase your expertise in different areas of gaming and esports.
                                </p>
                            </header>

                            {/* 3-3-1 Centered Grid (Figma) */}
                            <div className="flex flex-col items-center gap-8">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                                    {SUB_PROFILE_TYPES.slice(0, 3).map((item) => (
                                        <SubProfileCard key={item.type} item={item} selectedType={selectedType} onSelect={setSelectedType} />
                                    ))}
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                                    {SUB_PROFILE_TYPES.slice(3, 6).map((item) => (
                                        <SubProfileCard key={item.type} item={item} selectedType={selectedType} onSelect={setSelectedType} />
                                    ))}
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-1 gap-8 w-full max-w-md">
                                    {SUB_PROFILE_TYPES.slice(6, 7).map((item) => (
                                        <SubProfileCard key={item.type} item={item} selectedType={selectedType} onSelect={setSelectedType} />
                                    ))}
                                </div>
                            </div>

                            <footer className="pt-16 flex flex-col items-center gap-6">
                                <button
                                    disabled={!selectedType}
                                    onClick={() => setStep(2)}
                                    className={`px-12 py-5 rounded-md text-sm font-bold uppercase tracking-widest transition-all flex items-center gap-3 ${selectedType ? 'bg-[var(--theme-primary)] text-white shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.5)] hover:scale-[1.03] active:scale-95' : 'bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] opacity-50 cursor-not-allowed border-2 border-[var(--theme-border)]'}`}
                                >
                                    CONTINUE <FiArrowRight strokeWidth={3} />
                                </button>
                                <button onClick={() => navigate('/profile')} className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-colors opacity-70">Cancel Setup</button>
                            </footer>
                        </motion.div>
                    )}

                    {/* STEP 2: BRANDING & CUSTOMIZATION */}
                    {step === 2 && (
                        <motion.div 
                            key="step2"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="max-w-3xl w-full"
                        >
                            <div className="bg-[var(--theme-card)] rounded-[4.5rem] border-4 border-[var(--theme-border)] p-16 md:p-24 shadow-[0_60px_120px_-30px_rgba(0,0,0,0.5)] space-y-16 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--theme-primary)]/5 rounded-full blur-[100px] -mr-32 -mt-32" />
                                
                                <header className="text-center space-y-4">
                                    <div className={`inline-flex items-center gap-3 px-6 py-2 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-full text-xs font-bold uppercase tracking-widest border border-[var(--theme-primary)]/10 shadow-sm`}>
                                        <FiTarget /> Step 02: Profile Setup
                                    </div>
                                    <h2 className="text-4xl font-black uppercase tracking-tight text-[var(--theme-text)] leading-none">Setup Profile</h2>
                                    <p className="text-[var(--theme-text-muted)] font-semibold uppercase tracking-wider text-xs opacity-80">SET UP YOUR UNIQUE PROFILE FOR THE {selectedType?.label.toUpperCase()} ROLE.</p>
                                </header>

                                <div className="space-y-10">
                                    <div className="space-y-3">
                                        <label className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)] ml-4 opacity-70">PROFILE HANDLE</label>
                                        <div className="relative group">
                                            <FiUser className="absolute left-6 top-1/2 -translate-y-1/2 text-[var(--theme-primary)] text-xl" strokeWidth={2} />
                                            <input 
                                                type="text"
                                                value={formData.username}
                                                onChange={e => setFormData({...formData, username: e.target.value.toLowerCase().replace(/ /g, '_')})}
                                                placeholder="profile_handle"
                                                className="w-full pl-16 pr-6 py-5 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl text-[15px] font-bold text-[var(--theme-text)] outline-none focus:border-[var(--theme-primary)] focus:bg-[var(--theme-card)] transition-all shadow-inner tracking-tight"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <label className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)] ml-4 opacity-70">SUMMARY / SLOGAN</label>
                                        <textarea 
                                            rows="4"
                                            value={formData.slogan}
                                            onChange={e => setFormData({...formData, slogan: e.target.value})}
                                            placeholder="Write a short bio or slogan..."
                                            className="w-full px-6 py-5 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl text-[15px] font-medium text-[var(--theme-text)] outline-none focus:border-[var(--theme-primary)] focus:bg-[var(--theme-card)] transition-all shadow-inner resize-none leading-relaxed"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 pt-6">
                                    <button 
                                        onClick={() => setStep(1)}
                                        className="h-16 w-16 bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] border border-[var(--theme-border)] rounded-md hover:bg-[var(--theme-card)] hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)] transition-all flex items-center justify-center group"
                                    >
                                        <FiArrowLeft strokeWidth={4} className="text-2xl group-hover:-translate-x-1 transition-transform" />
                                    </button>
                                    <button 
                                        disabled={!formData.username}
                                        onClick={() => setStep(3)}
                                        className="flex-1 h-16 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-md text-sm font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-3 shadow-[0_0_10px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-[1.02] active:scale-[0.98]"
                                    >
                                        CONTINUE <FiArrowRight strokeWidth={3} className="text-xl" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* STEP 3: ACTIVATION */}
                    {step === 3 && (
                        <motion.div 
                            key="step3"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-[var(--theme-card)] rounded-[5rem] border-8 border-[var(--theme-primary)] p-16 md:p-24 shadow-[0_80px_160px_-40px_rgba(0,0,0,0.6)] max-w-2xl w-full text-center space-y-16 relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-4 bg-[var(--theme-primary)]" />
                            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[var(--theme-primary)]/10 rounded-full blur-[100px]" />
                            
                            <div className={`w-36 h-36 bg-[var(--theme-primary)] text-white rounded-[3.5rem] flex items-center justify-center mx-auto mb-16 shadow-[0_0_50px_rgba(var(--theme-primary-rgb),0.5)] relative overflow-visible group`}>
                                <FiShield size={72} strokeWidth={3} className="group-hover:scale-110 transition-transform duration-700 drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]" />
                                <div className="absolute inset-0 bg-[var(--theme-primary)] rounded-[3.5rem] scale-125 opacity-10 animate-ping" />
                            </div>
                            
                            <div className="space-y-6">
                                <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-[var(--theme-text)] leading-none">Finalize <span className="text-[var(--theme-primary)]">Profile</span>?</h1>
                                <div className="bg-[var(--theme-bg-alt)] p-8 rounded-3xl border-2 border-[var(--theme-border)] text-left space-y-4 shadow-inner">
                                    <div className="flex justify-between items-center border-b border-[var(--theme-border)]/50 pb-4">
                                        <span className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)] opacity-70">Master Profile</span>
                                        <span className="text-base font-bold text-[var(--theme-text)] tracking-tight">@{user?.username}</span>
                                    </div>
                                    <div className="flex justify-between items-center border-b border-[var(--theme-border)]/50 pb-4">
                                        <span className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)] opacity-70">Sub-Profile</span>
                                        <span className={`text-base font-bold text-[var(--theme-primary)] tracking-tight`}>@{formData.username}</span>
                                    </div>
                                    <div className="flex justify-between items-center pt-2">
                                        <span className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)] opacity-70">Selected Role</span>
                                        <span className="text-xs font-bold uppercase text-[var(--theme-text)] bg-[var(--theme-card)] px-4 py-1.5 rounded-full border border-[var(--theme-border)] tracking-widest">{selectedType?.label}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-8 flex flex-col md:flex-row items-center justify-center gap-6">
                                <button 
                                    disabled={isinitializing}
                                    onClick={handleInitialize}
                                    className="w-full md:w-auto px-12 py-5 bg-[var(--theme-primary)] text-white rounded-md text-sm font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(var(--theme-primary-rgb),0.5)] flex items-center justify-center gap-3"
                                >
                                    {isinitializing ? 'Creating Profile...' : (
                                        <>CREATE PROFILE <FiCpu strokeWidth={3} className="text-xl" /></>
                                    )}
                                </button>
                                <button 
                                    onClick={() => setStep(2)}
                                    className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-colors opacity-70"
                                >
                                    Back to Setup
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>

            <Footer />
        </div>
    );
};

const SubProfileCard = ({ item, selectedType, onSelect }) => (
    <button
        onClick={() => onSelect(item)}
        className={`theme-${item.type} group relative p-8 rounded-lg border text-left transition-all duration-300 overflow-hidden ${selectedType?.type === item.type ? 'bg-[var(--theme-text)] border-[var(--theme-text)] shadow-[0_0_30px_rgba(var(--theme-primary-rgb),0.3)] scale-105' : 'bg-[var(--theme-card)] border-[var(--theme-border)] hover:border-[var(--theme-primary)] hover:shadow-[0_0_20px_rgba(var(--theme-primary-rgb),0.3)] hover:-translate-y-1'}`}
    >
        {/* Background glow on hover */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--theme-primary)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 shadow-md relative z-10 ${selectedType?.type === item.type ? 'bg-[var(--theme-primary)] text-white scale-110' : 'bg-[var(--theme-bg-alt)] border border-[var(--theme-border)] text-[var(--theme-text-muted)] group-hover:bg-[var(--theme-primary)] group-hover:text-white'}`}>
            <item.icon size={24} strokeWidth={2.5} />
        </div>
        
        <div className="space-y-3 relative z-10">
            <h3 className={`text-xl font-black uppercase tracking-tight transition-all leading-none ${selectedType?.type === item.type ? 'text-white' : 'text-[var(--theme-text)] group-hover:text-[var(--theme-primary)]'}`}>{item.label}</h3>
            <p className={`text-sm font-medium leading-relaxed transition-opacity ${selectedType?.type === item.type ? 'text-white/70' : 'text-[var(--theme-text-muted)] opacity-80'}`}>{item.desc}</p>
        </div>

        {selectedType?.type === item.type && (
            <div className="absolute top-10 right-10 text-[var(--theme-primary)] animate-in zoom-in-50 duration-500">
                <FiCheck size={36} strokeWidth={5} />
            </div>
        )}
    </button>
);

export default CreateSubProfile;
