import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiPlus, FiTrash2 } from 'react-icons/fi';
import { SUB_PROFILES, SKILL_LEVELS, SUB_SKILL_MAP } from '@/shared/data/profileSkillData';

/**
 * SkillAdditionFlow - Atomic skill entry for sub-profiles.
 * Features: skill group → sub-skill → proficiency level selection.
 */
export default function SkillAdditionFlow() {
    const navigate = useNavigate();
    const { profileId } = useParams();
    const activeProfile = SUB_PROFILES.find(p => p.id === profileId) || SUB_PROFILES[0];
    
    const [selectedGroup, setSelectedGroup] = useState('');
    const [selectedSubSkill, setSelectedSubSkill] = useState('');
    const [selectedLevel, setSelectedLevel] = useState('');
    const [savedSkills, setSavedSkills] = useState([]);
    const [showFinalSuccess, setShowFinalSuccess] = useState(false);
    
    const groups = activeProfile.skillGroups;
    const subSkills = SUB_SKILL_MAP[selectedGroup] || [];

    const handleSave = () => {
        if (!selectedGroup || !selectedSubSkill || !selectedLevel) return;
        const newSkill = {
            id: Date.now(),
            group: selectedGroup,
            subSkill: selectedSubSkill,
            level: selectedLevel,
            timestamp: new Date().toLocaleDateString()
        };
        setSavedSkills([newSkill, ...savedSkills]);
        setSelectedGroup('');
        setSelectedSubSkill('');
        setSelectedLevel('');
    };

    const removeSkill = (id) => {
        setSavedSkills(savedSkills.filter(s => s.id !== id));
    };

    return (
        <div className="min-h-screen bg-[var(--theme-bg)] flex flex-col items-center py-24 px-6 font-body theme-community">
            {/* Header */}
            <div className="w-full max-w-4xl flex flex-col md:flex-row items-center justify-between mb-20 px-4 gap-10">
                <div className="flex flex-col text-center md:text-left">
                    <h2 className="gzs-label-sm !text-[var(--theme-primary)] mb-3 uppercase tracking-[0.4em] font-black italic">SUB-PROFILE IDENTITY</h2>
                    <h1 className="gzs-h1 !text-5xl uppercase italic leading-none">{activeProfile.title}</h1>
                </div>
                <div className="bg-[var(--theme-card)] border-2 border-[var(--theme-border)] p-8 rounded-[3rem] shadow-2xl flex items-center gap-6">
                    <div className="w-14 h-14 bg-[var(--theme-primary)]/10 rounded-2xl flex items-center justify-center text-[var(--theme-primary)] shadow-inner">
                        <FiCheckCircle size={28} strokeWidth={3} />
                    </div>
                    <div>
                        <span className="gzs-label-sm !text-[var(--theme-text-muted)] opacity-50 uppercase tracking-[0.2em] leading-none block mb-2 font-black">Current Step</span>
                        <span className="gzs-h2 !text-[13px] uppercase tracking-tight italic">Add Your Skills</span>
                    </div>
                </div>
            </div>

            {/* Entry Form */}
            <div className="w-full max-w-3xl bg-[var(--theme-card)] rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border-2 border-[var(--theme-border)] p-16 md:p-20 relative overflow-hidden mb-16">
                <div className="absolute top-0 left-0 w-3 h-full bg-[var(--theme-primary)]" />
                
                <h2 className="gzs-h2 !text-3xl mb-16 uppercase tracking-tighter italic border-b-2 border-dashed border-[var(--theme-border)] pb-8">Add New Skill</h2>

                <div className="space-y-14">
                    {/* Skill Group Select */}
                    <div>
                        <label className="gzs-label-sm !text-[var(--theme-text-muted)] opacity-50 uppercase tracking-[0.4em] mb-6 block leading-none font-black">01 • SELECT SKILL GROUP</label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {groups.map(g => (
                                <button
                                    key={g}
                                    onClick={() => { setSelectedGroup(g); setSelectedSubSkill(''); }}
                                    className={`p-8 rounded-[2rem] border-2 text-left transition-all flex items-center justify-between group ${
                                        selectedGroup === g ? 'border-[var(--theme-primary)] bg-[var(--theme-primary)]/5 shadow-2xl shadow-[var(--theme-primary)]/10' : 'border-[var(--theme-border)] bg-[var(--theme-bg-alt)]/30 hover:border-[var(--theme-primary)]/30'
                                    }`}
                                >
                                    <span className={`gzs-h2 !text-[14px] uppercase tracking-tight italic ${selectedGroup === g ? 'text-[var(--theme-primary)]' : 'text-[var(--theme-text)]'}`}>{g}</span>
                                    {selectedGroup === g && <FiCheckCircle className="text-[var(--theme-primary)]" size={20} strokeWidth={3} />}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Sub-Skill Select */}
                    {selectedGroup && (
                        <div className="animate-in fade-in slide-in-from-top-6 duration-700">
                            <label className="gzs-label-sm !text-[var(--theme-text-muted)] opacity-50 uppercase tracking-[0.4em] mb-6 block leading-none font-black">02 • CHOOSE SPECIFIC SKILL</label>
                            <div className="flex flex-wrap gap-4">
                                {subSkills.map(s => (
                                    <button
                                        key={s}
                                        onClick={() => setSelectedSubSkill(s)}
                                        className={`px-8 py-4 rounded-2xl border-2 gzs-label-sm !text-[11px] uppercase tracking-[0.2em] transition-all italic font-black ${
                                            selectedSubSkill === s ? 'border-[var(--theme-primary)] bg-[var(--theme-primary)] text-white shadow-2xl shadow-[var(--theme-primary)]/20 scale-105' : 'border-[var(--theme-border)] bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] hover:border-[var(--theme-primary)]/50'
                                        }`}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Level Select */}
                    {selectedSubSkill && (
                        <div className="animate-in fade-in slide-in-from-top-6 duration-700">
                            <label className="gzs-label-sm !text-[var(--theme-text-muted)] opacity-50 uppercase tracking-[0.4em] mb-6 block leading-none font-black">03 • SELF-DECLARED PROFICIENCY</label>
                            <div className="bg-[var(--theme-bg-alt)]/50 p-2.5 rounded-[2.5rem] border-2 border-[var(--theme-border)] flex gap-2">
                                {SKILL_LEVELS.map(l => (
                                    <button
                                        key={l}
                                        onClick={() => setSelectedLevel(l)}
                                        className={`flex-1 py-5 rounded-2xl gzs-label-sm !text-[10px] uppercase tracking-[0.3em] transition-all italic font-black ${
                                            selectedLevel === l ? 'bg-[var(--theme-card)] shadow-2xl text-[var(--theme-primary)] border border-[var(--theme-primary)]/20 scale-105 z-10' : 'text-[var(--theme-text-muted)] opacity-50 hover:opacity-100 hover:text-[var(--theme-primary)]'
                                        }`}
                                    >
                                        {l}
                                    </button>
                                ))}
                            </div>
                            <p className="gzs-label-sm !text-[10px] !text-[var(--theme-text-muted)] uppercase mt-6 italic tracking-widest opacity-40 leading-relaxed font-bold">
                                You can submit proof to get your skill verified after adding it.
                            </p>
                        </div>
                    )}
                </div>

                {/* Footer Actions */}
                <div className="mt-20 pt-12 border-t-2 border-dashed border-[var(--theme-border)] flex items-center justify-between flex-col md:flex-row gap-8">
                    <button onClick={() => navigate(-1)} className="gzs-label-sm !text-[var(--theme-text-muted)] hover:!text-[var(--theme-primary)] font-black uppercase tracking-widest text-[11px] italic transition-colors">Cancel</button>
                    <button 
                        disabled={!selectedLevel}
                        onClick={handleSave}
                        className={`gzs-btn-primary px-14 py-6 !rounded-[2.5rem] !text-[12px] shadow-2xl transition-all flex items-center gap-5 w-full md:w-auto justify-center ${
                            selectedLevel ? 'italic shadow-[var(--theme-primary)]/20' : 'opacity-20 grayscale cursor-not-allowed pointer-events-none'
                        }`}
                    >
                        Save Skill <FiPlus className="text-xl" strokeWidth={4} />
                    </button>
                </div>
            </div>

            {/* Saved Skills Section */}
            {savedSkills.length > 0 && (
                <div className="w-full max-w-3xl space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
                    <div className="flex items-center justify-between px-10 mb-2">
                        <h3 className="gzs-label-sm !text-[var(--theme-text-muted)] uppercase tracking-[0.5em] italic font-black opacity-40">ADDED IN THIS SESSION</h3>
                        <span className="gzs-label-sm !text-[var(--theme-primary)] uppercase tracking-widest bg-[var(--theme-primary)]/5 px-5 py-2.5 rounded-full border border-[var(--theme-primary)]/20 font-black">{savedSkills.length} Total</span>
                    </div>
                    
                    {savedSkills.map(skill => (
                        <div key={skill.id} className="p-10 rounded-[3.5rem] bg-[var(--theme-card)] border-2 border-[var(--theme-border)] flex flex-col md:flex-row items-center justify-between shadow-2xl transition-all group hover:scale-[1.01] hover:border-[var(--theme-primary)]/40 gap-8">
                            <div className="flex items-center gap-10">
                                <div className="w-16 h-16 bg-[var(--theme-bg-alt)] rounded-[1.75rem] flex items-center justify-center text-[var(--theme-text-muted)] group-hover:bg-[var(--theme-primary)] group-hover:text-white group-hover:rotate-6 transition-all shadow-xl duration-500">
                                    <FiCheckCircle size={32} strokeWidth={3} />
                                </div>
                                <div>
                                    <span className="gzs-label-sm !text-[10px] !text-[var(--theme-text-muted)] opacity-50 uppercase tracking-[0.4em] block leading-none mb-3 italic font-black">{skill.group}</span>
                                    <h4 className="gzs-h2 !text-xl uppercase tracking-tight italic group-hover:text-[var(--theme-primary)] transition-colors">{skill.subSkill}</h4>
                                </div>
                            </div>
                            <div className="flex items-center gap-10 w-full md:w-auto justify-between md:justify-end">
                                <div className="text-right">
                                    <span className="gzs-label-sm !text-[13px] !text-[var(--theme-primary)] uppercase tracking-widest leading-none block mb-2 italic font-black">{skill.level}</span>
                                    <span className="gzs-label-sm !text-[9px] !text-[var(--theme-text-muted)] uppercase tracking-widest italic opacity-30 font-bold">Proof Required</span>
                                </div>
                                <div className="flex items-center gap-6 border-l-2 border-dashed border-[var(--theme-border)] pl-10">
                                    <button 
                                        onClick={() => removeSkill(skill.id)}
                                        className="w-12 h-12 rounded-2xl bg-[var(--color-error-soft)]/20 text-[var(--color-error)] flex items-center justify-center hover:bg-[var(--color-error)] hover:text-white transition-all shadow-sm border border-[var(--color-error-soft)]"
                                    >
                                        <FiTrash2 size={20} strokeWidth={3} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                    <div className="pt-16 flex justify-center pb-32">
                        <button 
                            onClick={() => setShowFinalSuccess(true)}
                            className="gzs-btn-primary px-24 py-8 !rounded-[3rem] !text-sm italic font-black shadow-3xl shadow-[var(--theme-primary)]/10 flex items-center gap-8 group"
                        >
                            Finish & Save Profile <FiArrowRight className="group-hover:translate-x-2 transition-transform" strokeWidth={4} />
                        </button>
                    </div>
                </div>
            )}

            {/* Final Success Modal */}
            {showFinalSuccess && (
                <SkillAddedPopup 
                    skillCount={savedSkills.length}
                    onClose={() => navigate('/profile/onboarding-finalisation')}
                />
            )}
        </div>
    );
}

function SkillAddedPopup({ skillCount, onClose }) {
    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-[var(--theme-text)]/90 backdrop-blur-3xl theme-community">
            <div className="bg-[var(--theme-card)] rounded-[5rem] shadow-[0_60px_120px_-30px_rgba(0,0,0,0.6)] w-full max-w-2xl p-16 md:p-20 border-2 border-[var(--theme-border)] font-body relative overflow-hidden animate-in zoom-in-95 duration-700 text-center">
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-[var(--color-success-soft)] rounded-full blur-[100px] opacity-20" />
                
                <div className="w-36 h-36 bg-[var(--color-success)] rounded-[4rem] flex items-center justify-center text-white shadow-3xl mb-14 mx-auto border-8 border-white/20">
                    <FiCheckCircle size={72} strokeWidth={4} />
                </div>
                
                <h2 className="gzs-h1 !text-5xl tracking-tighter italic uppercase leading-tight mb-6">
                    Skills Added!
                </h2>
                <p className="gzs-body-sm !text-xl !text-[var(--theme-text-muted)] tracking-tight leading-snug mb-16 max-w-md mx-auto italic opacity-70">
                    {skillCount} {skillCount === 1 ? 'skill' : 'skills'} added. They are visible but <span className="text-[var(--color-error)] font-black uppercase">unverified</span>.
                </p>

                <div className="w-full space-y-8">
                    <div 
                        className="bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] p-12 rounded-[3.5rem] hover:border-[var(--theme-primary)] transition-all cursor-pointer group flex items-center justify-between"
                        onClick={onClose}
                    >
                        <div className="text-left">
                            <span className="gzs-label-sm !text-[var(--theme-text-muted)] opacity-30 uppercase tracking-[0.4em] block mb-3 italic font-black">NEXT STEP</span>
                            <h3 className="gzs-h2 !text-3xl text-[var(--theme-text-muted)] group-hover:text-[var(--theme-text)] uppercase italic transition-colors">Go to My Profile</h3>
                            <p className="gzs-label-sm !text-[11px] text-[var(--theme-text-muted)] opacity-40 uppercase tracking-widest mt-2 italic font-black">Submit proof to get skills verified</p>
                        </div>
                        <FiArrowRight size={48} className="text-[var(--theme-text-muted)] opacity-20 group-hover:text-[var(--theme-text)] group-hover:opacity-100 group-hover:translate-x-2 transition-all" strokeWidth={3} />
                    </div>
                </div>
            </div>
        </div>
    );
}
