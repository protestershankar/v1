import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import AuthLayout from '@/app/layouts/AuthLayout';
import { useAuth } from '@/app/providers/AuthProvider';
import { FiEye, FiEyeOff, FiZap } from 'react-icons/fi';

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const { dummyLogin } = useAuth();

    const [email, setEmail]           = useState('');
    const [password, setPassword]     = useState('');
    const [showPw, setShowPw]         = useState(false);
    const [keepSignedIn, setKeepSignedIn] = useState(false);
    const [loading, setLoading]       = useState(false);
    const [error, setError]           = useState('');

    // Redirect back to the page user was trying to reach, or /home
    const from = location.state?.from?.pathname || '/home';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        // Simulate network delay for realism
        await new Promise(r => setTimeout(r, 800));

        // DUMMY: derive username from email
        const username = email.split('@')[0].replace(/[^a-zA-Z0-9_]/g, '') || 'Player';
        
        // Auto-detect role for dummy mode
        let persona = 'player';
        if (email.includes('dev')) persona = 'dev';
        if (email.includes('admin')) persona = 'admin';

        dummyLogin({
            persona,
            username,
            email,
            id: `U-${Date.now()}`,
        });

        setLoading(false);
        navigate(from, { replace: true });
    };

    const handleQuickLogin = async (persona) => {
        setLoading(true);
        await new Promise(r => setTimeout(r, 400));
        dummyLogin({ persona });
        setLoading(false);
        navigate(from, { replace: true });
    };

    return (
        <AuthLayout
            title="WELCOME BACK TO GZONESPHERE"
            subtitle="Log in to manage your identity, skills, and global trust score."
            sideLink={{ prefix: "Don't have an account?", href: '/signup', label: 'Sign Up' }}
        >
            {/* Demo hint */}
            <div className="mb-6 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-[11px] text-white/70 flex items-center gap-3">
                <FiZap size={14} className="text-yellow-400 shrink-0" />
                <div className="flex flex-col">
                    <span className="text-white font-black uppercase tracking-widest">Protocol Sandbox Active</span>
                    <span className="opacity-60">Authentication is currently in locally simulated mode (Phase 1C).</span>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                {error && (
                    <div className="px-4 py-3 rounded-xl bg-red-500/20 border border-red-400/30 text-sm text-red-200">
                        {error}
                    </div>
                )}

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                    <label className="au-label">Platform Identifier</label>
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="player@gzonesphere.com"
                        className="au-input"
                        autoComplete="email"
                    />
                </div>

                {/* Password */}
                <div className="flex flex-col gap-1.5">
                    <label className="au-label">Authorization Key</label>
                    <div className="relative">
                        <input
                            type={showPw ? 'text' : 'password'}
                            required
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="au-input pr-12"
                            autoComplete="current-password"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPw(!showPw)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                        >
                            {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                        </button>
                    </div>
                </div>

                {/* Forgot + Keep signed in */}
                <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2.5 cursor-pointer group">
                        <input
                            type="checkbox"
                            checked={keepSignedIn}
                            onChange={e => setKeepSignedIn(e.target.checked)}
                            className="w-4 h-4 rounded-sm border border-white/40 bg-white/10 cursor-pointer accent-white"
                        />
                        <span className="text-[12px] text-white/70 group-hover:text-white transition-colors">Remember local session</span>
                    </label>
                    <span className="text-[12px] text-white/60 hover:text-white cursor-pointer transition-colors underline underline-offset-2">
                        Reset Key
                    </span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 mt-2">
                    <button
                        type="submit"
                        disabled={loading}
                        className="au-btn-white flex-1 py-4 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <><span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> VERIFYING...</>
                        ) : 'IDENTITY LOGIN'}
                    </button>
                </div>

                {/* Persona Quick Entry */}
                <div className="mt-6 pt-6 border-t border-white/10">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-4 block">Quick Role Synchronization</span>
                    <div className="grid grid-cols-3 gap-2">
                        <button 
                            type="button"
                            onClick={() => handleQuickLogin('dev')}
                            className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-white/70 hover:text-white"
                        >
                            <span className="text-[9px] font-black uppercase tracking-tighter">DEV HUB</span>
                        </button>
                        <button 
                            type="button"
                            onClick={() => handleQuickLogin('player')}
                            className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-white/70 hover:text-white"
                        >
                            <span className="text-[9px] font-black uppercase tracking-tighter">PLAYER</span>
                        </button>
                        <button 
                            type="button"
                            onClick={() => handleQuickLogin('admin')}
                            className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-white/70 hover:text-white"
                        >
                            <span className="text-[9px] font-black uppercase tracking-tighter">ADMIN</span>
                        </button>
                    </div>
                </div>

            </form>
        </AuthLayout>
    );
}
