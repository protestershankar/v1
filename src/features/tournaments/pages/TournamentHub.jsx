import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FiArrowUpRight, FiZap, FiTarget, FiShield, FiTrendingUp, 
  FiActivity, FiAward, FiUsers, FiCalendar, FiArrowRight, FiCpu, FiGlobe, FiTerminal, FiHash
} from 'react-icons/fi';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import { usePageTheme } from '@/app/providers/ThemeProvider';
import { images } from '@/shared/data/images';
import { useTournaments } from '@/services/mutators/useTournaments';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/shared/components/Navbar';
import Footer from '@/shared/components/Footer';

const FEATURES = [
  { icon: <FiShield />, title: 'FAIR_PLAY_LOCK', desc: 'Strict admin moderation and verified seeding ensure skill decides the winner every time.' },
  { icon: <FiTarget />, title: 'BRACKET_MATRIX', desc: 'Auto-generated balanced brackets for single elimination, double elimination, and round robin.' },
  { icon: <FiActivity />, title: 'TACTICAL_OPS', desc: 'From registration to finals, every tournament is seamlessly organized and officially managed.' },
  { icon: <FiAward />, title: 'BOUNTY_RESERVE', desc: 'Cash prizes, exclusive merchandise, and GzoneSphere recognition delivered to top finishers.' },
];

const TOURNAMENT_TYPES = [
  { id: 'esports', label: 'Esports', icon: '🎮', desc: 'COMPETITIVE_SYMS' },
  { id: 'art', label: 'Art_Trace', icon: '🎨', desc: 'VISUAL_BURSTS' },
  { id: 'writing', label: 'Narrative', icon: '✍️', desc: 'LORE_BLOCKS' },
  { id: 'music', label: 'Sonic', icon: '🎵', desc: 'AUDIO_LANDSCAPES' },
  { id: 'general', label: 'General', icon: '⚡', desc: 'GLOBAL_SYNC' },
];

export default function TournamentHub() {
  const navigate = useNavigate();
  usePageTheme('tournaments-page');

  const { data: tournaments = [], isLoading } = useTournaments();
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const featured = tournaments[featuredIdx] || null;
  const prevFeatured = () => setFeaturedIdx((i) => (i - 1 + (tournaments?.length || 0)) % (tournaments?.length || 1));
  const nextFeatured = () => setFeaturedIdx((i) => (i + 1) % (tournaments?.length || 1));

  return (
    <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] font-body selection:bg-[var(--theme-primary)]/30 flex flex-col">
      <Helmet>
        <title>Tournament Hub | Entry Point | GzoneSphere</title>
      </Helmet>

      {/* BLOCK 1: LIVE STATUS TICKER */}
      <div className="w-full bg-[#052e0a] py-2.5 px-6 overflow-hidden border-b border-green-900/50 relative z-[60]">
        <div className="flex animate-marquee whitespace-nowrap gap-12">
          <span className="text-[11px] font-black uppercase tracking-[0.3em] text-green-400 italic">
            🔴 <span className="text-white">LIVE</span> — Valorant Winter Showdown 2026 — 48 participants — <span className="underline cursor-pointer">Watch Now</span> · Upcoming: BGMI Open 2026 registrations open · Art Contest submissions close in 3 days · Join 5,000+ competitors across all domains
          </span>
          <span className="text-[11px] font-black uppercase tracking-[0.3em] text-green-400 italic">
            🔴 <span className="text-white">LIVE</span> — Valorant Winter Showdown 2026 — 48 participants — <span className="underline cursor-pointer">Watch Now</span> · Upcoming: BGMI Open 2026 registrations open · Art Contest submissions close in 3 days · Join 5,000+ competitors across all domains
          </span>
        </div>
      </div>

      <Navbar />

      {/* BLOCK 2: HERO SECTION */}
      <section className="relative min-h-[70vh] flex items-center bg-gradient-to-br from-[#052e0a] to-[#0a3d12] overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: `url(${images.tournamentHero})`, backgroundSize: 'cover', backgroundPosition: 'center', mixBlendMode: 'overlay' }} />
        {/* Cinematic Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ 
          backgroundImage: `linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)`, 
          backgroundSize: '100px 100px' 
        }} />
        
        <div className="container mx-auto px-8 relative z-10">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="max-w-5xl space-y-10">
            <div className="flex items-center gap-6">
               <div className="w-20 h-1 bg-green-400 rounded-full" />
               <span className="text-xs font-black uppercase tracking-[0.5em] text-green-400 italic">Arena_Entrance // v4.08</span>
            </div>
            <h1 className="text-white font-black leading-[0.85] tracking-tighter uppercase italic" style={{ fontSize: 'clamp(3.5rem, 9vw, 6.5rem)' }}>
              Enter the <br/> <span className="text-transparent text-stroke-thin-white opacity-40">Arena</span>
            </h1>
            <p className="text-green-100/60 text-lg md:text-2xl font-black uppercase tracking-widest max-w-2xl leading-relaxed italic border-l-4 border-green-500/30 pl-8">
              Compete in tournaments, prove your skills, and win real rewards.
            </p>
            <div className="flex flex-wrap gap-8 pt-6">
              <Link to="/tournaments/all" className="px-12 py-5 bg-white text-green-950 rounded-2xl text-[11px] font-black uppercase tracking-[0.5em] hover:scale-105 transition-all shadow-4xl italic">
                Browse Tournaments
              </Link>
              <Link to="/signup" className="px-12 py-5 border-2 border-white/20 text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.5em] hover:bg-white/10 transition-all italic">
                Register Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BLOCK 3: LIVE BATTLES SECTION */}
      <section className="py-20 bg-[#021a05] border-y border-green-900/40 relative overflow-hidden">
        <div className="container mx-auto px-8 relative z-10">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-6">
              <h2 className="text-2xl font-black uppercase tracking-tighter text-white italic">Live Battles in Progress</h2>
              <div className="flex items-center gap-3 px-4 py-1.5 bg-red-600/20 rounded-full border border-red-500/30 animate-pulse transition-all">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
                <span className="text-[10px] font-black text-red-500 uppercase tracking-[0.3em] italic">Live_Sync</span>
              </div>
            </div>
            <div className="w-48 h-px bg-green-900/50 hidden md:block" />
          </div>
          
          <div className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide px-4">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex-shrink-0 w-[400px] bg-[#052e0a] border-2 border-green-900/30 rounded-[3rem] p-8 group hover:border-green-500/40 transition-all shadow-xl hover:-translate-y-2 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 blur-[40px] rounded-full -mr-16 -mt-16" />
                <div className="h-44 rounded-[2rem] bg-[#0a3d12] mb-8 overflow-hidden relative border border-white/5">
                  <img src={images.tournamentHero} className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[5s]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#052e0a] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-6">
                     <span className="px-3 py-1 bg-red-600 text-[8px] font-black uppercase tracking-[0.4em] rounded-lg text-white italic">OPERATIONAL_LIVE</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.5em] text-green-400 opacity-60 italic">MATCH_ID: {4000 + i}_ALPHA</p>
                  <div className="flex items-center justify-between gap-4">
                     <h3 className="text-xl font-black text-white uppercase italic tracking-tighter leading-none">TEAM_X <span className="text-green-500 opacity-40 mx-2">VS</span> TEAM_Y</h3>
                     <Link to="/watch" className="text-[11px] font-black uppercase tracking-[0.2em] text-white/40 group-hover:text-green-400 transition-colors italic flex items-center gap-2">WATCH_FEED <FiArrowUpRight /></Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <FiTarget size={400} className="absolute bottom-[-100px] right-[-100px] text-white opacity-[0.02] pointer-events-none" />
      </section>

      {/* EXISTING: TACTICAL SHARD TYPES */}
      <section className="py-24 bg-[var(--theme-bg-alt)] border-y-2 border-dashed border-[var(--theme-border)]/50 relative overflow-hidden">
        <div className="container mx-auto px-8 relative z-10">
          <div className="flex flex-wrap items-center justify-center gap-10">
            {TOURNAMENT_TYPES.map((type) => (
              <Link
                key={type.id}
                to={`/tournaments/all?type=${type.id}`}
                className="flex items-center gap-8 px-12 py-6 bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[2.5rem] hover:bg-[var(--theme-text)] hover:text-[var(--theme-bg)] transition-all group shadow-xl hover:translate-y-[-8px] hover:border-[var(--theme-primary)]/40"
              >
                <span className="text-4xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-700">{type.icon}</span>
                <div className="text-left space-y-1">
                  <p className="text-lg font-black uppercase tracking-tighter text-[var(--theme-text)] group-hover:text-inherit transition-colors italic leading-none">{type.label}</p>
                  <p className="text-[10px] font-black text-[var(--theme-text-muted)] uppercase tracking-[0.4em] opacity-30 leading-none group-hover:text-inherit">{type.id}_protocol</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* EXISTING: FEATURED MISSION CONTROL */}
      <section className="py-56 bg-[var(--theme-bg)] relative overflow-hidden">
        <div className="container mx-auto px-8 lg:px-20 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-12">
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <FiZap className="text-[var(--theme-primary)] animate-pulse scale-150" strokeWidth={3} />
                <span className="text-[13px] font-black uppercase tracking-[0.7em] text-[var(--theme-primary)] italic">LIVE_DOMAINS_V4</span>
              </div>
              <h2 className="text-6xl md:text-[9rem] font-black uppercase tracking-tighter italic text-[var(--theme-text)] leading-[0.8] mb-4">TACTICAL <br /><span className="text-transparent text-stroke-thin">ENGAGEMENTS</span></h2>
            </div>
            <Link to="/tournaments/all" className="px-12 py-5 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] text-[12px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/40 transition-all rounded-[1.5rem] italic flex items-center gap-6 group shadow-inner">
                FULL_REGISTRY <FiArrowRight className="group-hover:translate-x-3 transition-transform" strokeWidth={3} />
            </Link>
          </div>

          <AnimatePresence mode="wait">
            {isLoading ? (
              <div className="h-[750px] bg-[var(--theme-bg-alt)] rounded-[6rem] animate-pulse border-4 border-dashed border-[var(--theme-border)]/50" />
            ) : featured ? (
              <motion.div
                key={featured.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative overflow-hidden rounded-[7rem] border-2 border-[var(--theme-border)] bg-[var(--theme-card)] group shadow-4xl"
              >
                <div className="flex flex-col lg:flex-row min-h-[750px] bg-white">
                  <div className="lg:w-1/2 relative bg-[var(--theme-text)] overflow-hidden border-r-2 border-[var(--theme-border)]">
                    <img src={images.tournamentHero} alt={featured.name} className="w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-[10s] grayscale" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[var(--theme-text)] via-transparent to-transparent" />
                    <div className="absolute top-20 left-20 flex items-center gap-8 bg-[var(--theme-bg)]/80 backdrop-blur-2xl px-10 py-6 rounded-[3rem] border-2 border-white/5 shadow-4xl group-hover:scale-105 transition-transform duration-700">
                      <div className="w-20 h-20 bg-[var(--theme-primary)] rounded-[1.8rem] flex items-center justify-center text-white shadow-4xl group-hover:rotate-12 transition-all border-2 border-white/10">
                        <FiZap size={40} strokeWidth={3} />
                      </div>
                      <div className="space-y-2">
                        <p className="text-[13px] font-black uppercase tracking-[0.5em] text-[var(--theme-text)] italic leading-none">PRIORITY_TARGET</p>
                        <p className="text-[11px] font-black uppercase tracking-[0.4em] text-[var(--theme-primary)] opacity-80 leading-none">{featured.type || 'PROTOCOL_ALPHA'}</p>
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-1/2 p-20 lg:p-32 flex flex-col justify-center space-y-20 relative z-10 bg-[var(--theme-card)]">
                    <div className="space-y-10">
                       <div className="flex flex-wrap gap-6">
                            <span className="px-8 py-3 rounded-2xl bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] text-[12px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic shadow-inner">
                                {featured.game?.toUpperCase() || 'CORE_ENGINE'}
                            </span>
                            <span className="px-8 py-3 rounded-2xl bg-[var(--status-success)]/10 border-2 border-[var(--status-success)]/20 text-[12px] font-black uppercase tracking-[0.5em] text-[var(--status-success)] italic animate-pulse">
                                SECURED_PROTOCOLS_V4
                            </span>
                       </div>
                       <h3 className="text-7xl md:text-[9rem] font-black uppercase tracking-tighter text-[var(--theme-text)] leading-[0.8] italic group-hover:text-[var(--theme-primary)] transition-colors duration-700">
                        {featured.name}
                       </h3>
                    </div>
                    <div className="grid grid-cols-2 gap-20 border-t-2 border-b-2 border-dashed border-[var(--theme-border)]/50 py-16">
                      <div className="space-y-6">
                        <p className="text-[13px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic opacity-30 leading-none">BOUNTY_POOL_STAT</p>
                        <p className="text-6xl lg:text-8xl font-black text-[var(--theme-primary)] uppercase italic leading-none tracking-tighter transition-all hover:scale-110 cursor-default">{featured.prize}</p>
                      </div>
                      <div className="space-y-6 text-right">
                        <p className="text-[13px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic opacity-30 leading-none">SLOT_MATRIX_ALLOC</p>
                        <p className="text-6xl lg:text-8xl font-black text-[var(--theme-text)] uppercase italic leading-none tracking-tighter opacity-80">{featured.slots || '32'}_NODES</p>
                      </div>
                    </div>
                    <div className="pt-8">
                      <button
                        onClick={() => navigate(`/tournaments/${featured.slug || featured.id}`)}
                        className="w-full xl:w-fit px-24 py-10 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-[3rem] text-[14px] font-black uppercase tracking-[0.6em] hover:bg-[var(--theme-primary)] hover:text-white transition-all inline-flex items-center justify-center gap-10 shadow-4xl italic group/btn active:scale-95"
                      >
                        ACCESS_ENGAGEMENT_HUB <FiArrowUpRight size={32} className="group-hover/btn:translate-x-4 group-hover/btn:-translate-y-4 transition-transform duration-500" strokeWidth={5} />
                      </button>
                    </div>
                    <div className="hidden xl:flex absolute right-16 top-1/2 -translate-y-1/2 flex-col gap-10">
                      <button onClick={nextFeatured} className="w-24 h-24 bg-[var(--theme-primary)] text-white rounded-[2rem] flex items-center justify-center transition-all shadow-[0_0_60px_rgba(var(--theme-primary-rgb),0.5)] hover:scale-110 active:scale-90 border-4 border-white/5 group/next shadow-2xl">
                        <HiArrowRight size={40} className="group-hover/next:translate-x-4 transition-transform duration-500" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </section>

      {/* BLOCK 4: BUILT FOR REAL COMPETITORS STRIP */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-8 lg:px-20 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
             <div className="space-y-4">
                <p className="text-[11px] font-black uppercase tracking-[0.5em] text-green-900 opacity-40">System_Integrity_v4</p>
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic text-gray-950">Built for Real <br/><span className="text-transparent text-stroke-thin opacity-30">Competitors</span></h2>
             </div>
             <div className="w-32 h-2 bg-green-900 rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
             {[
               { title: "Fair Play Guaranteed", desc: "Anti-cheat integration, verified player profiles, and dispute resolution built in." },
               { title: "Smart Brackets & Matchmaking", desc: "Automated bracket generation. Seeded by verified rank and performance history." },
               { title: "Tournament-Grade Experience", desc: "Registration, check-in, results, and prize distribution — all in one place." },
               { title: "Real Rewards, Real Wins", desc: "Tangible prizes, platform XP, profile achievements, and permanent tournament history." }
             ].map((f, i) => (
               <div key={i} className="bg-white border-2 border-gray-100 rounded-[3rem] p-10 shadow-sm hover:shadow-2xl transition-all hover:-translate-y-4 group">
                  <div className="w-12 h-12 bg-green-900/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-green-900 group-hover:text-white transition-all">
                     <span className="text-sm font-black italic">0{i+1}</span>
                  </div>
                  <h3 className="text-xl font-black uppercase italic tracking-tight mb-4 text-gray-950 leading-tight">{f.title}</h3>
                  <p className="text-xs text-gray-500 font-bold leading-relaxed uppercase tracking-wider opacity-60 group-hover:opacity-100 transition-opacity italic">{f.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* EXISTING: PERFORMANCE ARCHITECTURE */}
      <section className="py-56 relative overflow-hidden bg-[var(--theme-bg-alt)] border-y-4 border-dashed border-[var(--theme-border)]/50">
        <div className="container mx-auto px-8 lg:px-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-48 items-center">
            <div className="space-y-24">
              <div className="space-y-8">
                <div className="flex items-center gap-8">
                   <FiGlobe className="text-[var(--theme-primary)] animate-spin-slow scale-150" />
                   <span className="text-[14px] font-black uppercase tracking-[0.8em] text-[var(--theme-primary)] italic">THE_NEXUS_ADVANTAGE_V4</span>
                </div>
                <h2 className="text-7xl md:text-[10rem] font-black uppercase tracking-tighter leading-[0.75] italic text-[var(--theme-text)]">ENGINEERED <br/> <span className="text-transparent text-stroke-thin opacity-20">FOR_COMBAT.</span></h2>
              </div>
              <div className="grid gap-20">
                {FEATURES.map((f, i) => (
                  <div key={i} className="flex gap-12 group/f">
                    <div className="w-28 h-28 bg-[var(--theme-card)] border-4 border-[var(--theme-border)] rounded-[3.5rem] flex items-center justify-center text-5xl text-[var(--theme-text-muted)] group-hover/f:bg-[var(--theme-text)] group-hover/f:text-[var(--theme-bg)] group-hover/f:border-transparent transition-all shadow-xl group-hover/f:rotate-12 duration-1000 shadow-inner">
                      {React.cloneElement(f.icon, { size: 48, strokeWidth: 3 })}
                    </div>
                    <div className="space-y-4 py-4 flex-1">
                      <h4 className="text-4xl font-black uppercase italic tracking-tighter text-[var(--theme-text)] group-hover/f:text-[var(--theme-primary)] transition-colors duration-500">{f.title}</h4>
                      <p className="text-[var(--theme-text-muted)] text-[15px] font-bold leading-relaxed max-w-lg italic opacity-50 uppercase tracking-[0.3em] group-hover/f:opacity-80 transition-opacity">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative group/vis">
              <div className="aspect-[4/5] rounded-[8rem] overflow-hidden border-4 border-[var(--theme-border)] relative shadow-4xl">
                <img src={images.tournamentHero} alt="Tournament Performance" className="w-full h-full object-cover opacity-20 group-hover/vis:scale-110 transition-transform duration-[15s] grayscale" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-bg)] via-transparent to-transparent opacity-90" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-56 h-56 rounded-[5rem] bg-[var(--theme-primary)]/10 border-4 border-[var(--theme-primary)]/30 backdrop-blur-3xl flex items-center justify-center text-[var(--theme-primary)] animate-pulse group-hover/vis:scale-125 transition-transform duration-[5s] shadow-[0_0_100px_rgba(var(--theme-primary-rgb),0.2)]">
                    <FiAward size={96} strokeWidth={4} />
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-16 -left-16 p-16 bg-[var(--theme-card)] border-4 border-[var(--theme-border)] shadow-[0_0_100px_rgba(0,0,0,0.4)] space-y-8 rounded-[4.5rem] relative overflow-hidden group/tel hover:border-[var(--theme-primary)]/40 transition-all">
                <div className="flex items-center gap-6 relative z-10 border-b-2 border-dashed border-[var(--theme-border)]/50 pb-6 opacity-40">
                  <FiActivity className="text-[var(--theme-primary)]" size={28} strokeWidth={4} />
                  <span className="text-[13px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic">TOURNAMENT_SYNC_V4.08</span>
                </div>
                <div className="flex items-end gap-10 relative z-10">
                  <p className="text-7xl font-black uppercase italic tracking-tighter text-[var(--theme-text)] leading-none transition-all group-hover/tel:text-[var(--theme-primary)]">1,242</p>
                  <div className="flex items-center gap-3 mb-2 px-4 py-2 bg-[var(--status-success-soft)] rounded-full border-2 border-[var(--status-success)]/20 shadow-xl transition-all group-hover/tel:scale-110">
                    <FiTrendingUp className="text-[var(--status-success)]" size={24} strokeWidth={4} />
                    <span className="text-[11px] font-black text-[var(--status-success)] italic uppercase tracking-widest">+12.4%_SYNC</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 5: CTA STRIP AT BOTTOM */}
      <section className="py-32 bg-[#052e0a] text-center relative overflow-hidden border-t-4 border-green-500/20 group/arena">
        <div className="absolute inset-0 opacity-10 grayscale pointer-events-none group-hover/arena:opacity-20 transition-opacity duration-1000" style={{ backgroundImage: `url(${images.tournamentHero})`, backgroundSize: 'cover' }} />
        <div className="container mx-auto px-8 relative z-10 space-y-12">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
             <h2 className="text-4xl md:text-7xl font-black text-white mb-6 tracking-tighter uppercase italic leading-[0.8] transition-all group-hover/arena:scale-105 duration-700">The Arena is Open. <br/><span className="text-transparent text-stroke-thin-white opacity-40">Are You Ready?</span></h2>
             <div className="flex flex-wrap gap-8 justify-center pt-8">
               <Link to="/tournaments/all" className="px-16 py-6 bg-white text-green-950 rounded-2xl text-xs font-black uppercase tracking-[0.5em] italic shadow-4xl hover:bg-green-100 transition-all active:scale-95">Browse Tournaments</Link>
               <button onClick={() => navigate('/signup')} className="px-16 py-6 border-2 border-white/20 text-white rounded-2xl text-xs font-black uppercase tracking-[0.5em] italic hover:bg-white/10 transition-all active:scale-95">Create Your Profile</button>
             </div>
          </motion.div>
        </div>
      </section>

      {/* EXISTING: MISSION CALL (Keeping for completeness as requested) */}
      <section className="py-64 bg-[var(--theme-text)] relative overflow-hidden group/call">
        <div className="container mx-auto px-8 text-center space-y-24 relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-12"
          >
            <h2 className="text-7xl md:text-[12rem] font-black uppercase tracking-tighter italic text-[var(--theme-bg)] leading-[0.75]">READY_FOR_ENGAGEMENT?</h2>
            <p className="text-[var(--theme-bg)]/60 text-[14px] md:text-[18px] tracking-[0.6em] uppercase max-w-5xl mx-auto font-black leading-relaxed italic border-x-4 border-[var(--theme-bg)]/10 px-24">
                REGISTER_FOR_SHARD. SURPASS_THE_CURRENT_ELITE_CADRE.
            </p>
          </motion.div>
          <div className="flex flex-wrap gap-12 justify-center pt-12">
            <Link to="/tournaments/all" className="px-24 py-10 bg-[var(--theme-primary)] text-white rounded-[4rem] text-[15px] font-black uppercase tracking-[0.7em] italic shadow-4xl hover:scale-110 active:scale-95 transition-all flex items-center gap-10 border-4 border-white/5 font-black">
              ACCESS_TOURNAMENT_HUB <FiArrowRight strokeWidth={5} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
