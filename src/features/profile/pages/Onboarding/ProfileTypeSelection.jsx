import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiBriefcase } from 'react-icons/fi';
import ProfileSkillLayout from '../../components/ProfileSkillLayout';

export default function ProfileTypeSelection() {
    const [selected, setSelected] = useState(null);
    const navigate = useNavigate();

    const handleContinue = () => {
        if (selected === 'individual') {
            navigate('/onboarding/quiz');
        } else if (selected === 'company') {
            navigate('/company');
        }
    };

    return (
        <ProfileSkillLayout
            footer="Your Master Profile represents you. Choose how you want to interact with the GzoneSphere ecosystem."
            noPadding
        >
            {/* ── Heading ─────────────────────────────────────── */}
            <div className="max-w-4xl mx-auto px-6 pt-14 pb-10 text-center">
                <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-[var(--theme-primary)] leading-tight mb-8 italic">
                    CHOOSE YOUR <br/> <span className="text-[var(--theme-text)] opacity-20">IDENTITY MODE.</span>
                </h1>
                <p className="text-[11px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] leading-relaxed max-w-2xl mx-auto italic opacity-60">
                    Are you a sovereign operator building your shard legacy, or a corporate domain looking to command and grow?
                </p>
            </div>

            {/* ── Selection Cards ──────────────────────────────── */}
            <div className="max-w-4xl mx-auto px-6 pb-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">

                    {/* Individual / Sub-Profile Option */}
                    <button
                        onClick={() => setSelected('individual')}
                        className={`text-left rounded-[3rem] p-10 transition-all border-4 flex flex-col items-center text-center group ${selected === 'individual'
                                ? 'border-[var(--theme-primary)] bg-[var(--theme-card)] shadow-[0_50px_100px_-20px_rgba(var(--theme-primary-rgb),0.3)] scale-[1.03]'
                                : 'border-transparent bg-[var(--theme-bg-alt)] hover:border-[var(--theme-border)] shadow-inner'
                            }`}
                    >
                        <div className={`w-28 h-28 rounded-[2.5rem] flex items-center justify-center mb-8 transition-all duration-700 ${selected === 'individual' ? 'bg-[var(--theme-primary)] text-white rotate-6' : 'bg-[var(--theme-card)] text-[var(--theme-text-muted)] border-2 border-[var(--theme-border)] group-hover:rotate-12 group-hover:bg-[var(--theme-primary)] group-hover:text-white group-hover:border-transparent'
                            }`}>
                            <FiUser size={48} strokeWidth={3} />
                        </div>
                        <h2 className={`text-3xl font-black uppercase tracking-tighter italic mb-4 ${selected === 'individual' ? 'text-[var(--theme-text)]' : 'text-[var(--theme-text-muted)] opacity-60'}`}>
                            Individual Operator
                        </h2>
                        <p className={`text-[12px] font-black uppercase tracking-widest leading-relaxed italic ${selected === 'individual' ? 'text-[var(--theme-text)] opacity-60' : 'text-[var(--theme-text-muted)] opacity-30'}`}>
                            Build your gaming identity, showcase your tactical skills across different shards (Esports, Art, Content, etc.), and connect with the sphere.
                        </p>
                    </button>

                    {/* Company / Organization Option */}
                    <button
                        onClick={() => setSelected('company')}
                        className={`text-left rounded-[3rem] p-10 transition-all border-4 flex flex-col items-center text-center group ${selected === 'company'
                                ? 'border-[var(--status-success)] bg-[var(--theme-card)] shadow-[0_50px_100px_-20px_rgba(var(--status-success-rgb),0.3)] scale-[1.03]'
                                : 'border-transparent bg-[var(--theme-bg-alt)] hover:border-[var(--theme-border)] shadow-inner'
                            }`}
                    >
                        <div className={`w-28 h-28 rounded-[2.5rem] flex items-center justify-center mb-8 transition-all duration-700 ${selected === 'company' ? 'bg-[var(--status-success)] text-white rotate-6' : 'bg-[var(--theme-card)] text-[var(--theme-text-muted)] border-2 border-[var(--theme-border)] group-hover:rotate-12 group-hover:bg-[var(--status-success)] group-hover:text-white group-hover:border-transparent'
                            }`}>
                            <FiBriefcase size={48} strokeWidth={3} />
                        </div>
                        <h2 className={`text-3xl font-black uppercase tracking-tighter italic mb-4 ${selected === 'company' ? 'text-[var(--theme-text)]' : 'text-[var(--theme-text-muted)] opacity-60'}`}>
                            Corporate Domain
                        </h2>
                        <p className={`text-[12px] font-black uppercase tracking-widest leading-relaxed italic ${selected === 'company' ? 'text-[var(--theme-text)] opacity-60' : 'text-[var(--theme-text-muted)] opacity-30'}`}>
                            Represent a studio, team, or brand. Recruit talent, organize tactical tournaments, sponsor creators, and showcase your products.
                        </p>
                    </button>

                </div>

                {/* ── CONTINUE button ─────────────────────────── */}
                <div className="flex justify-center pb-14">
                    <button
                        disabled={!selected}
                        onClick={handleContinue}
                        className={`text-white text-[12px] font-black uppercase tracking-[0.5em] px-20 py-8 rounded-[2.5rem] transition-all shadow-4xl hover:scale-105 active:scale-95 disabled:opacity-20 disabled:hover:scale-100 italic ${selected === 'company' ? 'bg-[var(--status-success)] shadow-[var(--status-success)]/20' : 'bg-[var(--theme-primary)] shadow-[var(--theme-primary)]/20'
                            }`}
                    >
                        INITIALIZE_MODE
                    </button>
                </div>
            </div>
        </ProfileSkillLayout>
    );
}
