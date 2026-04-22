import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import LiveTicker from './shared/LiveTicker';
import ProfileCardStack from './shared/ProfileCardStack';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden" style={{ backgroundColor: '#0F172A' }}>
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(29,106,219,0.12) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(22,163,74,0.08) 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />

      <div className="section-container relative z-10 py-32 lg:py-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column */}
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
            {/* Status pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}>
              <span className="w-2 h-2 rounded-full bg-green-400" style={{ animation: 'pulse 2s ease-in-out infinite' }} />
              <span className="text-xs font-semibold text-white/80 tracking-[0.08em]">The Future of Gaming, Unified</span>
            </div>

            {/* Main headline */}
            <h1 className="font-black uppercase text-white leading-none mb-6" style={{ fontFamily: 'Impact, Arial Narrow, Arial Black, sans-serif', fontSize: 'clamp(3rem, 8vw, 5.5rem)', letterSpacing: '-0.04em' }}>
              GzoneSphere is where<br />
              <span style={{ color: '#1D6ADB' }}>gaming lives.</span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg md:text-xl mb-8 max-w-[540px]" style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.65 }}>
              Where gamers, creators, and companies meet — to compete, build, and grow together.
            </p>

            {/* Stat pills */}
            <div className="flex flex-wrap gap-3 mb-10">
              {['$200B+ Market', '3B+ Gamers', 'Phase 1 Live'].map(s => (
                <span key={s} className="text-xs font-medium px-3 py-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.7)' }}>{s}</span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/onboarding/start" className="gzs-btn-dark">Create Your Profile →</Link>
              <Link to="/about" className="gzs-btn-ghost-dark">Explore Platform</Link>
            </div>
          </motion.div>

          {/* Right column — card stack, desktop only */}
          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          >
            <ProfileCardStack />
          </motion.div>
        </div>
      </div>

      {/* Ticker */}
      <LiveTicker />
    </section>
  );
}
