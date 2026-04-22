import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    FiBriefcase, FiTag, FiUsers, FiMapPin, FiGlobe, FiShield, 
    FiCpu, FiTarget, FiActivity, FiLayers, FiCheckCircle, FiAlertTriangle 
} from 'react-icons/fi';
import ProfileSkillLayout from '../../components/ProfileSkillLayout';

export default function CompanyProfileSetup() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '', industry: 'game-development', size: '11-50', location: 'Remote / Global',
        bio: '', website: '', aiPolicy: 'Augmentation-First', products: '',
        reputationPersistence: true
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const nextStep = () => setStep(s => s + 1);
    const prevStep = () => setStep(s => s - 1);

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/profile/master'); // Mock success
    };

    return (
        <ProfileSkillLayout
            activeProfile={{ id: 'company', title: 'Institutional Identity' }}
            subtitle="Establishing structural legitimacy within the GzoneSphere ecosystem."
            footer="Reputation layers are immutable once verified. AI policy is mandatory disclosure."
        >
            <div className="max-w-4xl mx-auto py-20 px-4 font-body">
                
                {/* STEP INDICATOR §9.1 */}
                <div className="flex justify-between mb-20 px-10 relative">
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-[var(--theme-border)]/50 -translate-y-1/2 z-0" />
                    {[1, 2, 3].map(i => (
                        <div key={i} className={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all shadow-xl ${step >= i ? 'bg-[var(--theme-primary)] text-white scale-110' : 'bg-[var(--theme-bg)] text-[var(--theme-text-muted)] border-2 border-[var(--theme-border)]'}`}>
                            {i}
                        </div>
                    ))}
                </div>

                <form onSubmit={handleSubmit} className="bg-white border-2 border-gray-50 rounded-[4rem] p-16 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-12 opacity-5"><FiBriefcase size={120} /></div>

                    {step === 1 && (
                        <div className="space-y-12 animate-in slide-in-from-right-10 duration-500">
                            <div><h2 className="text-4xl font-black text-gray-950 uppercase tracking-tighter italic mb-2">Layer 1 & 2: Structural Core</h2><p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic">Identity, legitimacy, and project scope.</p></div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div><label className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-text-muted)] mb-4 block italic">Organization Name</label><input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. BUNGIE, LIQUID" className="w-full bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl px-6 py-4 text-sm font-bold uppercase tracking-widest focus:border-[var(--theme-primary)]/40 outline-none transition-all" /></div>
                                <div><label className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-text-muted)] mb-4 block italic">Headquarters</label><input type="text" name="location" value={formData.location} onChange={handleChange} className="w-full bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl px-6 py-4 text-sm font-bold uppercase tracking-widest focus:border-[var(--theme-primary)]/40 outline-none transition-all" /></div>
                            </div>

                            <div><label className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-text-muted)] mb-4 block italic">Product/Showcase Highlights §7.1.2</label><textarea name="products" value={formData.products} onChange={handleChange} rows={3} placeholder="Shard games, active IPs, platform presence..." className="w-full bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl px-6 py-4 text-sm font-bold uppercase tracking-widest focus:border-[var(--theme-primary)]/40 outline-none transition-all resize-none" /></div>
                            
                            <div className="flex justify-end pt-10"><button type="button" onClick={nextStep} className="bg-[var(--theme-text)] text-[var(--theme-bg)] px-16 py-6 rounded-[2rem] text-[11px] font-black uppercase tracking-widest hover:bg-[var(--theme-primary)] hover:text-white transition-all shadow-xl active:scale-95 italic">NEXT: CULTURE & TALENT</button></div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-12 animate-in slide-in-from-right-10 duration-500">
                             <div><h2 className="text-4xl font-black text-gray-950 uppercase tracking-tighter italic mb-2">Layer 3 & 4: Operational Logic</h2><p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic">AI ethics, working style, and capability needs.</p></div>

                              <div className="bg-[var(--theme-primary)]/10 p-10 rounded-[3rem] border-2 border-[var(--theme-primary)]/20 flex items-start gap-8">
                                 <div className="w-16 h-16 bg-[var(--theme-primary)] rounded-[2rem] flex items-center justify-center text-white shrink-0 shadow-lg"><FiCpu size={32} strokeWidth={3} /></div>
                                 <div className="flex-1">
                                     <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)] mb-4 block italic">Mandatory AI Ethics Policy §7.1.3</label>
                                     <select name="aiPolicy" value={formData.aiPolicy} onChange={handleChange} className="w-full bg-[var(--theme-bg)] border-2 border-[var(--theme-primary)]/20 rounded-2xl px-6 py-4 text-sm font-bold uppercase tracking-widest focus:border-[var(--theme-primary)]/60 outline-none transition-all">
                                         <option value="Human-Only">Truth-Weighted: Human-Only Execution</option>
                                         <option value="Augmentation-First">Augmentation-First: AI-Enhanced Workflows</option>
                                         <option value="AI-Centric">AI-Centric: Synthetic Pipeline Optimization</option>
                                     </select>
                                 </div>
                             </div>

                             <div><label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-4 block italic">Talent Requirements (Taxonomy Tags) §7.1.4</label><div className="flex flex-wrap gap-3">
                                 {['Technical Art', 'UE5 C++', 'Narrative Logic', 'System Optimization'].map(tag => (
                                     <span key={tag} className="px-6 py-3 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-xl text-[10px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] italic hover:border-[var(--theme-primary)] hover:text-[var(--theme-primary)] cursor-pointer transition-all">{tag}</span>
                                 ))}
                             </div></div>

                             <div className="flex justify-between pt-10"><button type="button" onClick={prevStep} className="text-[11px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] italic">BACK</button><button type="button" onClick={nextStep} className="bg-[var(--theme-text)] text-[var(--theme-bg)] px-16 py-6 rounded-[2rem] text-[11px] font-black uppercase tracking-widest hover:bg-[var(--theme-primary)] hover:text-white transition-all shadow-xl active:scale-95 italic">NEXT: REPUTATION PROTOCOL</button></div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-12 animate-in slide-in-from-right-10 duration-500">
                             <div><h2 className="text-4xl font-black text-gray-950 uppercase tracking-tighter italic mb-2">Layer 5 & 6: Public Trust</h2><p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic">Reputation records are immutable and platform-wide.</p></div>

                             <div className="space-y-6">
                                 <div className="flex items-center gap-6 p-8 bg-gray-50 border-2 border-gray-100 rounded-[2.5rem] opacity-50">
                                     <FiShield className="text-gray-400" size={24} />
                                     <div><p className="text-[11px] font-black text-gray-950 uppercase tracking-tight italic">Global Legitimacy Beacon</p><p className="text-[9px] font-bold text-gray-400 uppercase italic">Verification pending institutional audit.</p></div>
                                 </div>
                                 <div className="flex items-center gap-6 p-8 bg-[var(--status-success)]/10 border-2 border-[var(--status-success)]/20 rounded-[2.5rem]">
                                     <FiCheckCircle className="text-[var(--status-success)]" size={24} strokeWidth={4} />
                                     <div><p className="text-[11px] font-black text-[var(--status-success)] uppercase tracking-tight italic">Mandatory Reputation Transparency §7.1.6</p><p className="text-[9px] font-bold text-[var(--status-success)]/40 uppercase italic">Institutional payment reliability is always visible to talent.</p></div>
                                 </div>
                             </div>

                             <div className="pt-10 border-t-4 border-dashed border-gray-50">
                                 <button type="submit" className="w-full bg-[var(--theme-primary)] text-white py-8 rounded-[2.5rem] text-[13px] font-black uppercase tracking-[0.2em] shadow-3xl hover:bg-[var(--theme-primary-dark)] transition-all hover:scale-[1.02] active:scale-95 italic">FINALIZE INSTITUTIONAL PROFILE</button>
                                 <p className="text-center text-[9px] font-bold text-[var(--theme-text-muted)] uppercase italic mt-6 tracking-widest">By finalizing, you agree to the GzoneSphere Institutional Agreement.</p>
                             </div>
                        </div>
                    )}

                </form>
            </div>
        </ProfileSkillLayout>
    );
}
