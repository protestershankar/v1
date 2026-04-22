import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionOverline from './shared/SectionOverline';
import SectionHeading from './shared/SectionHeading';

const SECTIONS = [
  { title: 'Games', desc: 'Every game, one hub. Detailed GamePost pages with storylines, guides, specs, and community.', stat: '340+ games', link: '/games', bg: '#F0F9FF', accent: '#0EA5E9', border: '#BAE6FD' },
  { title: 'Blogs & Guides', desc: 'The editorial layer. Reviews, analysis, health guides, industry news — written for gamers.', stat: '850+ articles', link: '/blog', bg: '#FFFBEB', accent: '#D97706', border: '#FDE68A' },
  { title: 'Tournaments', desc: 'Compete for real. From casual brackets to championship cups. Esports, art, writing, and more.', stat: '12 active tournaments', link: '/tournaments', bg: '#F0FDF4', accent: '#16A34A', border: '#BBF7D0' },
  { title: 'Profiles', desc: 'Your verified gaming identity. One master profile. Seven domain sub-profiles. Skills that prove themselves.', stat: 'How it works →', link: '/profile/how-it-works', bg: '#FAF5FF', accent: '#7C3AED', border: '#DDD6FE' },
  { title: 'Community', desc: 'Find your people. Nine domain branches. Real-time chat, LFG boards, showcase, events.', stat: '280 members online', link: '/community', bg: '#FFF7ED', accent: '#EA580C', border: '#FED7AA' },
  { title: 'Career', desc: 'Turn passion into profession. Jobs, playtesting, mentorship — all gaming-focused.', stat: 'Coming Phase 2 →', link: '#', bg: '#F8FAFC', accent: '#64748B', border: '#CBD5E1', comingSoon: true },
];

export default function PlatformSections() {
  return (
    <section className="section-grey">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center max-w-2xl mx-auto mb-14">
          <SectionOverline>What's on GzoneSphere</SectionOverline>
          <SectionHeading>Everything you need. All in one place.</SectionHeading>
          <p className="mt-4 text-base md:text-lg text-[#64748B]">Six interconnected sections, all connected through your profile.</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SECTIONS.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }}>
              <Link to={s.link} className="block rounded-2xl p-7 h-full transition-all duration-200 hover:-translate-y-1 hover:shadow-md" style={{ background: s.bg, border: `1px solid ${s.border}` }}>
                <h3 className="text-lg font-bold mb-2" style={{ color: '#0F172A' }}>{s.title}</h3>
                <p className="text-sm leading-relaxed mb-4 text-[#64748B]">{s.desc}</p>
                <span className="text-xs font-semibold" style={{ color: s.accent }}>{s.stat}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
