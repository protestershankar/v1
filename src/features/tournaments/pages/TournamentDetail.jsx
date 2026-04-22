import React, { useState, useEffect, useMemo } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { 
    FiArrowUpRight, FiUsers, FiMapPin, FiCalendar, FiAward, 
    FiInfo, FiLayers, FiShield, FiExternalLink, FiClock, 
    FiCheckCircle, FiShare2, FiTrendingUp, FiZap, FiActivity, FiGlobe, FiTerminal, FiAlertCircle, FiStar
} from 'react-icons/fi';
import { usePageTheme } from '@/app/providers/ThemeProvider';
import { images } from '@/shared/data/images';
import { useTournament } from '@/services/mutators/useTournaments';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/shared/components/Navbar';
import Footer from '@/shared/components/Footer';

const FALLBACK_METADATA = {
    badges: ['SOLO/TEAM', 'GZONE VERIFIED', 'LIVE FEED'],
    organizer: {
        name: 'GzoneSphere Official',
        contact: 'tournaments@gzonesphere.com',
        discord: 'discord.gg/gzonesphere'
    },
    prizeDistribution: [
        { place: '1st Place', tier: 'Champion', amount: '₹10,000' },
        { place: '2nd Place', tier: 'Runner Up', amount: '₹5,000' },
        { place: '3rd Place', tier: 'Third Place', amount: '₹2,500' }
    ],
    schedule: [
        { phase: 'Registration', date: 'Closed on Dec 12', status: 'Completed' },
        { phase: 'Brackets Reveal', date: 'Dec 14, 10:00 AM', status: 'Upcoming' },
        { phase: 'Main Event', date: 'Dec 15 - Dec 18', status: 'Upcoming' },
        { phase: 'Grand Finals', date: 'Dec 20, 18:00 PM', status: 'Upcoming' },
    ],
    sponsors: [
        { name: 'CoreSphere', logo: 'https://via.placeholder.com/150x80?text=CoreSphere' },
        { name: 'Delta Logic', logo: 'https://via.placeholder.com/150x80?text=DeltaLogic' },
        { name: 'ViperX', logo: 'https://via.placeholder.com/150x80?text=ViperX' },
    ]
};

const Countdown = ({ targetDate }) => {
    const [timeLeft, setTimeLeft] = useState('');
    useEffect(() => {
        const calculate = () => {
            const now = new Date();
            const target = new Date(targetDate);
            const diff = target - now;
            if (diff <= 0) return '0d 0h 0m 0s';
            const d = Math.floor(diff / (1000 * 60 * 60 * 24));
            const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const m = Math.floor((diff / 1000 / 60) % 60);
            const s = Math.floor((diff / 1000) % 60);
            return `${d}d ${h}h ${m}m ${s}s`;
        };
        setTimeLeft(calculate());
        const timer = setInterval(() => setTimeLeft(calculate()), 1000);
        return () => clearInterval(timer);
    }, [targetDate]);
    return <span className="font-black text-[var(--theme-primary)]">{timeLeft}</span>;
};

export default function TournamentDetail() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('OVERVIEW');
    usePageTheme('tournaments-page');

    const { data: apiTournament, isLoading } = useTournament(slug);

    const tournament = useMemo(() => {
        if (!apiTournament) return null;
        return {
            ...FALLBACK_METADATA,
            ...apiTournament,
            heroImage: apiTournament.banner_url || apiTournament.heroImage || images.tournamentHero,
            highlights: apiTournament.highlights || [
                { label: "Top Competitors", desc: "Showcase your skills against the best players in the domain." },
                { label: "Fair Competition", desc: "Anti-cheat and verified seeding for a balanced experience." },
                { label: "Real Prizes", desc: "Get rewarded with cash and exclusive digital assets." }
            ],
            notes: apiTournament.notes || "Participants must be 18+ and have a verified GzoneSphere profile. Any form of spectral manipulation or external scripting will result in an immediate domain ban. Appeal process is available through the Mission Control Discord hub.",
            registeredCount: apiTournament.registered_count || 24,
            maxSlots: apiTournament.slots || 32,
            recentPlayers: [
                { name: "Operator_Alpha", avatar: "https://i.pravatar.cc/100?u=1" },
                { name: "User_Sigma", avatar: "https://i.pravatar.cc/100?u=2" },
                { name: "Delta_Nine", avatar: "https://i.pravatar.cc/100?u=3" },
                { name: "Zeta_Flux", avatar: "https://i.pravatar.cc/100?u=4" },
                { name: "Ether_01", avatar: "https://i.pravatar.cc/100?u=5" },
            ],
            extendedPrizes: [
                { placement: '1st Place', prize: apiTournament.prize || '₹10,000', reward: 'CHAMPION_BADGE + 500 XP' },
                { placement: '2nd Place', prize: '₹5,000', reward: 'ELITE_BADGE + 300 XP' },
                { placement: '3rd Place', prize: '₹2,500', reward: 'STABLE_BADGE + 150 XP' },
                { placement: 'Top 10', prize: '₹500', reward: 'DOMAIN_XP' },
                { placement: 'Participants', prize: '₹0', reward: 'DOMAIN_BADGE' },
            ],
            timeline: [
                { stage: 'Registration Opens', time: 'Jan 01, 10:00', status: 'Done' },
                { stage: 'Registration Closes', time: apiTournament.date || 'Jan 10, 18:00', status: 'Done' },
                { stage: 'Bracket Announcement', time: 'Jan 11, 12:00', status: 'Done' },
                { stage: 'Check-in Window', time: 'Feb 12, 09:00', status: 'Live' },
                { stage: 'Tournament Start', time: 'Feb 12, 14:00', status: 'Upcoming' },
                { stage: 'Finals', time: 'Feb 15, 20:00', status: 'Upcoming' },
                { stage: 'Results Announced', time: 'Feb 16, 12:00', status: 'Upcoming' },
            ],
            entryExpiry: '2026-12-30T18:00:00Z',
            winner: { name: 'Operator_Zero_One', avatar: 'https://i.pravatar.cc/150?u=winner', prize: '₹50,000' }
        };
    }, [apiTournament]);

    if (isLoading) return <DetailSkeleton />;
    if (!tournament) return <TournamentNotFound />;

    const status = tournament.status?.toLowerCase() || 'registration_open';
    const isCompleted = status === 'completed';

    return (
        <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] font-body selection:bg-[var(--theme-primary)]/30 theme-tournaments pb-32">
            <Helmet>
                <title>{`${tournament.name} | GzoneSphere Tournaments`}</title>
            </Helmet>
            <Navbar />

            {/* Cinematic Hero: Mission Objective */}
            <section className="relative min-h-[75vh] flex items-center overflow-hidden pt-32">
                <motion.div
                    initial={{ opacity: 0, scale: 1.2 }}
                    animate={{ opacity: 0.3, scale: 1 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="absolute inset-0 bg-cover bg-center grayscale"
                    style={{ backgroundImage: `url(${tournament.heroImage})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-bg)] via-[var(--theme-bg)]/80 to-transparent" />
                <div className="relative z-10 container mx-auto px-8 lg:px-16">
                    <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-6xl space-y-12">
                        <div className="flex flex-wrap items-center gap-6">
                             <div className={`flex items-center gap-4 px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.4em] italic shadow-2xl border border-white/20 ${status === 'live' ? 'bg-red-600' : 'bg-[var(--theme-primary)]'}`}>
                                <div className="w-2 h-2 bg-white rounded-full animate-pulse shadow-[0_0_10px_white]" />
                                {status.toUpperCase()}
                            </div>
                            {tournament.badges.map((b, i) => (
                                <span key={i} className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] bg-[var(--theme-card)]/40 border border-[var(--theme-border)] px-6 py-2.5 rounded-full backdrop-blur-3xl italic">
                                    {b}
                                </span>
                            ))}
                        </div>
                        <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter text-[var(--theme-text)] leading-[0.8] italic">
                           {tournament.name}
                        </h1>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-8">
                            <HeroStat icon={<FiAward />} label="ASSET_POOL" value={tournament.prize} color="text-[var(--theme-primary)]" />
                            <HeroStat icon={<FiCalendar />} label="DOMAIN_START" value={tournament.date} color="text-[var(--status-success)]" />
                            <HeroStat icon={<FiTerminal />} label="SYNC_MODE" value={tournament.type || 'PROTOCOL_ALPHA'} color="text-[var(--theme-primary)]" />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* BLOCK 7: Post-completion Winner Highlight */}
            {isCompleted && (
                <section className="container mx-auto px-8 lg:px-16 -mt-32 relative z-[20] mb-20">
                    <div className="bg-gradient-to-r from-amber-400 to-amber-600 rounded-[3rem] p-10 flex flex-col md:flex-row items-center justify-between gap-12 shadow-4xl shadow-amber-500/20">
                         <div className="flex items-center gap-10">
                            <div className="w-32 h-32 bg-white/20 backdrop-blur-xl rounded-[2.5rem] flex items-center justify-center text-7xl text-white shadow-2xl relative overflow-hidden">
                                <FiAward className="relative z-10" />
                                <div className="absolute inset-0 bg-white/10 animate-pulse" />
                            </div>
                            <div className="space-y-3">
                                <p className="text-[11px] font-black uppercase tracking-[0.5em] text-white/60 italic leading-none">DOMAIN_WINNER_VALIDATED</p>
                                <h2 className="text-5xl font-black uppercase tracking-tighter text-white italic leading-none">{tournament.winner.name}</h2>
                            </div>
                         </div>
                         <div className="text-center md:text-right space-y-2">
                             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/60 italic">TOTAL_BOUNTY_CLAIMED</p>
                             <p className="text-6xl font-black text-white italic tracking-tighter leading-none">{tournament.winner.prize}</p>
                         </div>
                    </div>
                </section>
            )}

            {/* BLOCK 1: About the Tournament */}
            <section className="container mx-auto px-8 lg:px-16 py-16">
                <div className="bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[4rem] p-12 overflow-hidden relative group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--theme-primary)]/5 blur-[80px] rounded-full" />
                    <div className="relative z-10 flex flex-col lg:flex-row gap-20">
                        <div className="flex-1 space-y-10">
                            <h3 className="text-2xl font-black uppercase tracking-tighter italic flex items-center gap-4">
                                <FiInfo className="text-[var(--theme-primary)]" /> ABOUT_THE_ENGAGEMENT
                            </h3>
                            <div className="divide-y divide-[var(--theme-border)]/50">
                                <AboutRow label="Tournament Name" value={tournament.name} />
                                <AboutRow label="Category" value={tournament.type || 'Official Match'} />
                                <AboutRow label="Entry Deadline" value={<Countdown targetDate={tournament.entryExpiry} />} />
                                <AboutRow label="Tournament Format" value="Single Elimination" />
                                <AboutRow label="Domain Registry" value={tournament.game || 'Global Nexus'} />
                            </div>
                        </div>
                        <div className="lg:w-1/3 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-[3rem] p-10 flex flex-col items-center justify-center text-center space-y-6">
                            <div className="w-20 h-20 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-full flex items-center justify-center text-3xl">
                                <FiClock />
                            </div>
                            <h4 className="text-lg font-black uppercase tracking-widest italic leading-none">MISSION_EXPIRY</h4>
                            <div className="text-4xl font-black italic tracking-tighter">
                                <Countdown targetDate={tournament.entryExpiry} />
                            </div>
                            <p className="text-[10px] font-black uppercase opacity-40 italic tracking-[0.3em]">REMAINING_WINDOW_CYCLES</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Protocol Navigation: Mission Tabs */}
            <nav className="sticky top-20 z-50 bg-[var(--theme-bg)]/80 border-y-2 border-[var(--theme-border)] backdrop-blur-3xl">
                <div className="container mx-auto flex overflow-x-auto hide-scrollbar gap-16 px-8 lg:px-16">
                    {['OVERVIEW', 'MISSION_STEPS', 'BOUNTY_LOG', 'BRACKET_TREE', 'DELEGATES'].map((tab, idx) => {
                        const realTab = ['OVERVIEW', 'SCHEDULE', 'PRIZES', 'BRACKETS', 'PARTICIPANTS'][idx];
                        return (
                            <button key={tab} onClick={() => { if (realTab === 'BRACKETS') navigate(`/tournaments/${slug}/brackets`); else setActiveTab(realTab); }}
                                className={`py-10 text-[11px] font-black uppercase tracking-[0.6em] transition-all relative shrink-0 italic
                                    ${activeTab === realTab ? 'text-[var(--theme-primary)]' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'}
                                `}
                            >
                                {tab}
                                {activeTab === realTab && (
                                    <motion.span layoutId="tab-indicator-alt" className="absolute bottom-0 left-0 w-full h-1.5 bg-[var(--theme-primary)] rounded-full shadow-[0_0_20px_rgba(var(--theme-primary-rgb),0.8)]" />
                                )}
                            </button>
                        );
                    })}
                </div>
            </nav>

            <main className="py-24 bg-[var(--theme-bg-alt)]/50">
                <div className="container mx-auto px-8 lg:px-16">
                    <div className="flex flex-col xl:flex-row gap-24">
                        <div className="flex-1 space-y-24">
                            <AnimatePresence mode="wait">
                                {activeTab === 'OVERVIEW' && (
                                    <motion.div key="overview" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} className="space-y-24">
                                        <div className="space-y-12">
                                            <div className="flex items-center gap-6">
                                                <div className="w-16 h-[3px] bg-[var(--theme-primary)] rounded-full" />
                                                <h2 className="text-4xl font-black uppercase tracking-tighter italic flex items-center gap-6 text-[var(--theme-text)]">
                                                    <FiTerminal className="text-[var(--theme-primary)]" /> MISSION_PROTOCOL
                                                </h2>
                                            </div>
                                            <p className="text-2xl text-[var(--theme-text-muted)] font-bold leading-relaxed max-w-5xl border-l-4 border-dashed border-[var(--theme-border)] pl-12 italic uppercase tracking-wider opacity-80">
                                                {tournament.description}
                                            </p>
                                        </div>

                                        {/* BLOCK 2: Tournament Highlights */}
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                            {tournament.highlights.map((h, i) => (
                                                <div key={i} className="p-10 rounded-[3rem] bg-[var(--theme-card)] border-2 border-[var(--theme-border)] hover:border-[var(--theme-primary)]/30 transition-all group shadow-sm">
                                                    <div className="w-12 h-12 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] rounded-2xl flex items-center justify-center text-xl mb-6 group-hover:bg-[var(--theme-primary)] group-hover:text-white transition-all">
                                                        <FiZap />
                                                    </div>
                                                    <h4 className="text-xl font-black uppercase tracking-tight italic mb-3">{h.label}</h4>
                                                    <p className="text-xs text-[var(--theme-text-muted)] font-bold leading-relaxed opacity-60 uppercase tracking-widest">{h.desc}</p>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-16">
                                            <div className="p-12 bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[4rem] flex flex-col items-center justify-center p-16 space-y-8 group hover:border-[var(--theme-primary)] transition-all">
                                                 <FiShield size={48} className="text-[var(--theme-primary)]" />
                                                 <div className="text-center">
                                                     <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40 italic mb-2">VERIFIED_SOURCE</p>
                                                     <h3 className="text-3xl font-black uppercase tracking-tighter italic">{tournament.organizer.name}</h3>
                                                 </div>
                                                 <a href={`https://${tournament.organizer.discord}`} target="_blank" className="gzs-btn-primary !px-8 !py-3 !text-[10px]">SYNC_HUB</a>
                                            </div>
                                            
                                            {/* Important Notes */}
                                            {tournament.notes && (
                                                <div className="mt-10 bg-[#F0FDF4] border border-[#BBF7D0] rounded-[2rem] p-8">
                                                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#16A34A] mb-4">Important Notes</p>
                                                    <p className="text-xs text-[#374151] leading-relaxed">{tournament.notes}</p>
                                                </div>
                                            )}
                                        </div>

                                        {/* Sponsors */}
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 pt-10">
                                            {tournament.sponsors.map((s, i) => (
                                                <div key={i} className="h-40 bg-[var(--theme-card)] rounded-[4rem] border-2 border-[var(--theme-border)] flex items-center justify-center opacity-40 hover:opacity-100 transition-all grayscale hover:grayscale-0">
                                                    <img src={s.logo} alt={s.name} className="h-10 max-w-[80%]" />
                                                </div>
                                            ))}
                                        </div>

                                        {/* About the Tournament */}
                                        <div className="bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[2.5rem] p-10 space-y-8 mt-10">
                                            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-primary)] opacity-70">About the Tournament</p>
                                            <div className="space-y-4">
                                            {[
                                                { label: 'Category', value: tournament.category || tournament.tournament_type },
                                                { label: 'Format', value: tournament.bracket_format || tournament.format },
                                                { label: 'Team Size', value: tournament.team_size === 1 ? 'Solo' : `${tournament.team_size}v${tournament.team_size}` },
                                                { label: 'Platform', value: tournament.platform || 'PC / Cross-platform' },
                                                { label: 'Region', value: tournament.region || 'All regions' },
                                                { label: 'Entry Fee', value: tournament.entry_fee_type === 'free' ? 'Free Entry' : (tournament.entry_fee || '—') },
                                                { label: 'Last Entry Date', value: tournament.registration_close ? (
                                                <span>
                                                    {new Date(tournament.registration_close).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                                    {' '}<span className="text-[var(--theme-primary)] font-black">[<Countdown targetDate={tournament.registration_close} />]</span>
                                                </span>
                                                ) : '—' },
                                            ].filter(r => r.value).map(row => (
                                                <div key={row.label} className="flex gap-6 py-3 border-b border-[var(--theme-border)] last:border-0">
                                                <span className="text-[11px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] opacity-50 w-40 flex-shrink-0 italic">{row.label}</span>
                                                <span className="text-[13px] font-black text-[var(--theme-text)] flex-1">{row.value}</span>
                                                </div>
                                            ))}
                                            </div>
                                        </div>

                                        {/* Tournament Highlights */}
                                        {tournament.highlights?.length > 0 && (
                                            <div className="mt-10 space-y-6">
                                            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-primary)] opacity-70">Tournament Highlights</p>
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                                {tournament.highlights.map((h, i) => (
                                                <div key={i} className="bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[2rem] p-8">
                                                    <p className="text-sm font-black uppercase text-[var(--theme-text)] mb-2 italic">{h.label}</p>
                                                    <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed italic opacity-70">{h.desc}</p>
                                                </div>
                                                ))}
                                            </div>
                                            </div>
                                        )}
                                    </motion.div>
                                )}

                                {activeTab === 'SCHEDULE' && (
                                    <motion.div key="schedule" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-16">
                                        <h2 className="text-3xl font-black uppercase tracking-tighter italic flex items-center gap-8"><FiClock className="text-[var(--theme-primary)]" /> TEMPORAL_SEQUENCE</h2>
                                        <div className="relative pl-12 space-y-10 border-l-4 border-dashed border-[var(--theme-border)]">
                                            {tournament.timeline.map((step, i) => (
                                                <div key={i} className="relative">
                                                    <div className={`absolute -left-[3.7rem] top-4 w-10 h-10 rounded-2xl border-4 border-[var(--theme-bg)] flex items-center justify-center z-10 ${step.status === 'Done' ? 'bg-[var(--status-success)]' : step.status === 'Live' ? 'bg-red-600' : 'bg-gray-300'}`}>
                                                        {step.status === 'Done' ? <FiCheckCircle className="text-white" size={20} /> : <div className="w-2 h-2 bg-white rounded-full animate-pulse" />}
                                                    </div>
                                                    <div className="p-10 rounded-[3rem] bg-[var(--theme-card)] border-2 border-[var(--theme-border)] hover:border-[var(--theme-primary)] transition-all flex items-center justify-between gap-10">
                                                        <div className="space-y-2">
                                                            <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40 italic">{step.time}</p>
                                                            <h4 className="text-3xl font-black uppercase tracking-tighter italic">{step.stage}</h4>
                                                        </div>
                                                        <span className={`px-5 py-2 rounded-full text-[9px] font-black uppercase italic tracking-[0.4em] ${step.status === 'Live' ? 'bg-red-600 text-white animate-pulse' : 'bg-[var(--theme-bg-alt)] opacity-60'}`}>{step.status}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'PRIZES' && (
                                    <motion.div key="prizes" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-20">
                                        <div className="flex flex-col md:flex-row items-center justify-between p-20 bg-gradient-to-r from-[var(--theme-bg-alt)] to-[var(--theme-card)] rounded-[4rem] border-4 border-dashed border-[var(--theme-primary)] shadow-4xl shadow-[var(--theme-primary)]/10">
                                             <div className="space-y-4 text-center md:text-left">
                                                 <p className="text-sm font-black uppercase tracking-[0.5em] text-[var(--theme-primary)] opacity-60 italic">TOTAL_DOMAIN_BOUNTY</p>
                                                 <h2 className="text-7xl md:text-9xl font-black tracking-tighter uppercase italic">{tournament.prize}</h2>
                                             </div>
                                             <FiAward size={150} className="text-[var(--theme-primary)] opacity-20" />
                                        </div>

                                        <div className="bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[4rem] overflow-hidden">
                                             <table className="w-full text-left border-collapse">
                                                 <thead>
                                                     <tr className="bg-[var(--theme-bg-alt)] border-b-2 border-[var(--theme-border)]">
                                                         <th className="px-10 py-8 text-[11px] font-black uppercase tracking-[0.5em] italic">PLACEMENT</th>
                                                         <th className="px-10 py-8 text-[11px] font-black uppercase tracking-[0.5em] italic">ASSET_BOUNTY</th>
                                                         <th className="px-10 py-8 text-[11px] font-black uppercase tracking-[0.5em] italic">DOMAIN_CREDITS</th>
                                                     </tr>
                                                 </thead>
                                                 <tbody className="divide-y divide-[var(--theme-border)]/50">
                                                     {tournament.extendedPrizes.map((p, i) => (
                                                         <tr key={i} className="hover:bg-[var(--theme-primary)]/5 transition-colors group">
                                                             <td className="px-10 py-8 text-2xl font-black uppercase italic tracking-tighter">{p.placement}</td>
                                                             <td className="px-10 py-8 text-2xl font-black italic tracking-tighter text-[var(--theme-primary)]">{p.prize}</td>
                                                             <td className="px-10 py-8 text-xs font-black uppercase tracking-widest opacity-40 italic">{p.reward}</td>
                                                         </tr>
                                                     ))}
                                                 </tbody>
                                             </table>
                                        </div>

                                        {/* Prize Distribution Policy */}
                                        <div className="mt-10 p-8 bg-[var(--theme-bg-alt)] rounded-[2rem] border border-[var(--theme-border)]">
                                            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-50 mb-4">Prize Distribution Policy</p>
                                            <p className="text-xs italic text-[var(--theme-text-muted)] leading-relaxed opacity-70">
                                            Prizes are distributed within 7 days of tournament completion via platform wallet or external transfer. KYC verification required for cash prizes above ₹10,000. All prizes are subject to applicable taxes. Disputes must be raised within 48 hours of results announcement.
                                            </p>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'PARTICIPANTS' && (
                                    <motion.div key="participants" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
                                        {[...Array(15)].map((_, i) => (
                                            <div key={i} className="p-10 rounded-[3rem] bg-[var(--theme-card)] border-2 border-[var(--theme-border)] flex flex-col items-center gap-6 group hover:border-[var(--theme-primary)]/40 transition-all">
                                                <img src={`https://i.pravatar.cc/150?u=${i}`} className="w-24 h-24 rounded-[1.5rem] grayscale group-hover:grayscale-0 transition-all" />
                                                <p className="text-sm font-black uppercase italic tracking-tighter">OPERATOR_{100 + i}</p>
                                            </div>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Sidebar Sector */}
                        <aside className="xl:w-[450px] space-y-16">
                            {/* BLOCK 6: Registered Players Panel */}
                            <div className="bg-white border-2 border-[var(--theme-border)] rounded-[4rem] p-12 shadow-xl space-y-10 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--status-success)]/5 blur-[40px] rounded-full" />
                                <div className="space-y-4">
                                     <div className="flex items-center justify-between mb-4">
                                        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400">SYNCED_NODES</p>
                                        <p className="text-sm font-black italic">{tournament.registeredCount} / {tournament.maxSlots}</p>
                                     </div>
                                     <div className="h-4 bg-gray-100 rounded-full overflow-hidden border border-gray-100">
                                         <div className="h-full bg-[var(--status-success)] rounded-full shadow-[0_0_10px_rgba(var(--status-success-rgb),0.5)] transition-all duration-1000" style={{ width: `${(tournament.registeredCount/tournament.maxSlots)*100}%` }} />
                                     </div>
                                </div>
                                <div className="space-y-6 pt-6 border-t border-gray-100">
                                     <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400 italic">LAST_SIGNAL_ENTRIES</p>
                                     <div className="flex flex-col gap-6">
                                         {tournament.recentPlayers.map((player, i) => (
                                             <div key={i} className="flex items-center gap-6 group/player">
                                                 <img src={player.avatar} className="w-12 h-12 rounded-2xl border-2 border-gray-100 group-hover/player:rotate-12 transition-all" alt={player.name} />
                                                 <div className="min-w-0">
                                                     <p className="text-xs font-black uppercase tracking-widest italic truncate">{player.name}</p>
                                                     <p className="text-[8px] font-black text-gray-300 italic tracking-[0.4em]">INITVAL_0.24SEC</p>
                                                 </div>
                                             </div>
                                         ))}
                                     </div>
                                </div>
                                <div className="pt-6">
                                     {status === 'registration_open' ? (
                                         <button className="gzs-btn-primary w-full !py-6 !text-[12px] !rounded-[2rem] shadow-4xl shadow-[var(--theme-primary)]/30">INITIALIZE_ENTRY</button>
                                     ) : (
                                         <div className="w-full py-6 bg-gray-50 border-2 border-dashed border-gray-200 rounded-[2rem] text-center text-[10px] font-black uppercase tracking-widest text-gray-300 opacity-60">ACCESS_RESTRICTED</div>
                                     )}
                                </div>
                            </div>

                            <div className="space-y-12">
                                <div className="flex items-center gap-6 px-4">
                                    <FiActivity className="text-[var(--theme-primary)]" />
                                    <h3 className="text-[12px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic opacity-50">PROXIMITY_NODES</h3>
                                </div>
                                <div className="space-y-12">
                                    {[1, 2].map(i => (
                                        <Link key={i} to="/tournaments" className="block group p-8 rounded-[4rem] border-2 border-transparent hover:border-[var(--theme-border)] hover:bg-[var(--theme-bg-alt)] transition-all">
                                            <div className="aspect-[16/10] w-full bg-[var(--theme-card)] rounded-[3.5rem] mb-8 overflow-hidden border-2 border-[var(--theme-border)] group-hover:border-[var(--theme-primary)]/30 transition-all relative shadow-sm">
                                                <img src={images.tournamentHero} alt="Tournament" className="w-full h-full object-cover opacity-20 grayscale" />
                                            </div>
                                            <h4 className="text-3xl font-black uppercase tracking-tighter italic leading-none group-hover:text-[var(--theme-primary)] transition-colors">NEO_ENGAGEMENT_{i}</h4>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

function HeroStat({ icon, label, value, color }) {
    return (
        <div className="flex items-center gap-8 bg-[var(--theme-card)]/50 p-6 rounded-[3.5rem] border-2 border-transparent hover:border-[var(--theme-border)] transition-all">
            <div className={`w-16 h-16 rounded-[2rem] bg-[var(--theme-bg-alt)] flex items-center justify-center ${color} text-3xl border border-[var(--theme-border)] group-hover:scale-110 transition-all shadow-inner`}>{icon}</div>
            <div className="space-y-1">
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] mb-1 italic opacity-40 leading-none">{label}</p>
                <p className="text-2xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">{value}</p>
            </div>
        </div>
    );
}

const AboutRow = ({ label, value }) => (
    <div className="flex items-center justify-between py-6">
        <span className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic opacity-40">{label}</span>
        <span className="text-xl font-black italic tracking-tighter uppercase">{value}</span>
    </div>
);

function DetailSkeleton() {
    return (
        <div className="min-h-screen bg-[var(--theme-bg)] flex flex-col items-center justify-center animate-pulse p-20">
            <div className="w-48 h-48 bg-[var(--theme-bg-alt)] rounded-[4rem] mb-12" />
            <div className="h-16 w-full max-w-4xl bg-[var(--theme-bg-alt)] rounded-[2rem] mb-8" />
            <div className="h-40 w-full max-w-4xl bg-[var(--theme-bg-alt)] rounded-[3rem]" />
        </div>
    );
}

function TournamentNotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--theme-bg)] text-[var(--theme-text)] p-32 text-center space-y-16">
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic">SHARD_MISMATCH</h1>
            <Link to="/tournaments" className="gzs-btn-primary px-16 py-6">BACK_TO_HUB</Link>
        </div>
    );
}
