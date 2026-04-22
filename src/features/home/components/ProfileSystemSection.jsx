import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionOverline from './shared/SectionOverline';
import SectionHeading from './shared/SectionHeading';
import ProfileCardStack from './shared/ProfileCardStack';

const DOMAINS = [
  { label: 'Game Dev', color: '#4F46E5', bg: '#EEF2FF' },
  { label: 'Esports', color: '#16A34A', bg: '#F0FDF4' },
  { label: 'Content', color: '#EA580C', bg: '#FFF7ED' },
  { label: 'Business', color: '#0891B2', bg: '#ECFEFF' },
  { label: 'Art', color: '#C026D3', bg: '#FDF4FF' },
  { label: 'Writing', color: '#059669', bg: '#ECFDF5' },
  { label: 'Audio', color: '#2563EB', bg: '#EFF6FF' },
];

const DIFFERENTIATORS = [
  { label: 'One Unified Identity', desc: 'One profile powers everything — tournaments, content, careers, and communities.' },
  { label: 'Real Income Pathways', desc: 'Cash prizes, playtesting gigs, creator tips, and marketplace commissions.' },
  { label: 'Structured, Not Chaotic', desc: 'One organised hub instead of endless Discord servers. Smart discovery.' },
];

export default function ProfileSystemSection() {
  return (
    <section className="section-white">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <SectionOverline>The Identity System</SectionOverline>
            <SectionHeading>One profile. Seven dimensions.</SectionHeading>
            <p className="mt-4 text-base md:text-lg text-[#64748B] max-w-[65ch] mb-6" style={{ lineHeight: 1.65 }}>
              Your gaming life does not fit one box. GzoneSphere gives you a Master Profile and up to seven domain sub-profiles, each with verified skills and proof of work.
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {DOMAINS.map(d => (
                <span key={d.label} className="text-xs font-semibold px-3 py-1.5 rounded-full" style={{ background: d.bg, color: d.color }}>{d.label}</span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 mb-10">
              <Link to="/onboarding/start" className="gzs-btn-primary">Build Your Profile →</Link>
              <Link to="/profile/how-it-works" className="text-sm font-semibold text-[#1D6ADB] flex items-center gap-1 hover:underline">See How It Works →</Link>
            </div>
            <div className="space-y-4">
              {DIFFERENTIATORS.map(d => (
                <div key={d.label} className="flex gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#DBEAFE] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-[#1D6ADB]" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A]">{d.label}</p>
                    <p className="text-sm text-[#64748B]">{d.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div className="hidden lg:block" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }}>
            <ProfileCardStack />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
