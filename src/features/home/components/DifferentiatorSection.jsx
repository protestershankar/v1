import { motion } from 'framer-motion';
import SectionHeading from './shared/SectionHeading';

const CARDS = [
  { title: 'One Unified Gaming Identity', body: 'A single profile powers tournaments, content, careers, and communities. No more fragmented presence.' },
  { title: 'All-in-One Ecosystem', body: 'Esports, careers, marketplace, content, art, music, and chat — with cross-feature intelligence that compounds value with every action.' },
  { title: 'Real Income Pathways', body: 'Cash prizes, playtesting gigs, creator tips, marketplace commissions — built to earn, not just engage.', accent: true },
  { title: 'Structured, Not Chaotic', body: 'One organised community hub instead of endless Discord servers. Smart discovery. One identity — no server hopping.' },
];

export default function DifferentiatorSection() {
  return (
    <section className="section-dark">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center max-w-2xl mx-auto mb-14">
          <SectionHeading light>What makes GzoneSphere different.</SectionHeading>
          <p className="mt-4 text-base md:text-lg" style={{ color: 'rgba(255,255,255,0.65)' }}>We did not build another app. We built the infrastructure gaming was always missing.</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {CARDS.map((c, i) => (
            <motion.div key={c.title} className="gzs-card-dark rounded-2xl p-7" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}>
              <h3 className="text-base font-bold mb-2" style={{ color: c.accent ? '#4ADE80' : '#FFFFFF' }}>{c.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>{c.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
