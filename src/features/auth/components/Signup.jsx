import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '@/app/layouts/AuthLayout';
import { useAuth } from '@/app/providers/AuthProvider';

export default function Signup() {
    const navigate = useNavigate();
    const { dummyLogin } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [agreed, setAgreed] = useState(false);

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (agreed) {
            setLoading(true);
            // Simulate network delay
            await new Promise(r => setTimeout(r, 1200));

            // DUMMY SIGNUP: Instantly login user
            dummyLogin({ 
                id: `U-NEW-${Date.now()}`, 
                username: email.split('@')[0], 
                email: email, 
                role: 'user',
                trust_level: 1.0,
                gts: 0,
                rank: 'Fledgling'
            });
            
            setLoading(false);
            navigate('/verify-email'); // Chain to the next step for realism
        }
    };

    return (
        <AuthLayout
            title="JOIN GZONESPHERE HUB"
            subtitle="One identity across all protocol-enabled gaming ecosystems."
            sideLink={{ prefix: 'Already have an account?', href: '/login', label: 'Login' }}
        >
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                
                {/* Sandbox Notice */}
                <div className="mb-4 px-4 py-2 rounded-lg bg-[var(--theme-primary)]/10 border border-[var(--theme-primary)]/20 text-[10px] text-[var(--theme-primary)] uppercase tracking-widest text-center">
                    Development Sandbox Active
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                    <label className="au-label">Email Hub Address</label>
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="player@example.com"
                        className="au-input"
                    />
                </div>

                {/* Password */}
                <div className="flex flex-col gap-1.5">
                    <label className="au-label">Authorization Key</label>
                    <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="au-input"
                    />
                </div>

                {/* Confirm Password */}
                <div className="flex flex-col gap-1.5">
                    <label className="au-label">Confirm Key</label>
                    <input
                        type="password"
                        required
                        placeholder="••••••••"
                        className="au-input"
                    />
                </div>

                {/* Terms */}
                <label className="flex items-start gap-3 mt-1 cursor-pointer group">
                    <input
                        type="checkbox"
                        required
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded-sm bg-white/10 border border-white/40 cursor-pointer accent-white"
                    />
                    <span className="text-[11px] text-white/75 leading-relaxed group-hover:text-white/90 transition-colors">
                        I agree to the <span className="underline decoration-white/20">Protocol Terms</span> and allow identity data sync across the network.
                    </span>
                </label>

                {/* Actions */}
                <div className="mt-4">
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="au-btn-white w-full py-4 flex items-center justify-center gap-2"
                    >
                        {loading ? (
                             <><span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> INITIALIZING...</>
                        ) : 'GENERATE IDENTITY'}
                    </button>
                </div>

            </form>
        </AuthLayout>
    );
}
