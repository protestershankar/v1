import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiZap, FiGithub, FiTwitter, FiYoutube, FiMessageCircle } from 'react-icons/fi';

/**
 * Footer Component - Theme-Aware Command Nexus Aesthetic
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    column1: [
      { name: 'Games Discovery', path: '/games' },
      { name: 'Latest Broadcasts', path: '/blog' },
      { name: 'Shard Submission', path: '/write-blog' },
    ],
    column2: [
      { name: 'Esports Nexus', path: '/esports' },
      { name: 'Sphere Protocol', path: '/about' },
      { name: 'Nexus Careers', path: '/career' },
      { name: 'Access Support', path: '/contact' },
    ],
    social: [
      { icon: <FiGithub />,  path: '#', label: 'Github' },
      { icon: <FiTwitter />, path: '#', label: 'Twitter' },
      { icon: <FiYoutube />, path: '#', label: 'Youtube' },
      { icon: <FiMessageCircle />, path: '#', label: 'Discord' },
    ]
  };

  return (
    <footer className="relative w-full bg-[var(--theme-card)] border-t border-[var(--theme-border)] pt-24 pb-12 overflow-hidden">
      {/* Background Artifact */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[var(--theme-primary)] opacity-5 blur-[120px] rounded-full pointer-events-none translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-24">
          
          {/* Logo + Mission Control */}
          <div className="lg:col-span-4 space-y-10">
            <Link to="/" className="flex items-center gap-4 group" aria-label="GzoneSphere Home">
              <div className="w-12 h-12 bg-[var(--theme-primary)] rounded-xl flex items-center justify-center text-[var(--theme-text-inverse)] shadow-2xl group-hover:rotate-6 transition-transform">
                <FiZap size={24} strokeWidth={3} />
              </div>
              <span className="text-xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic">GzoneSphere</span>
            </Link>
            <p className="text-[12px] font-medium leading-relaxed text-[var(--theme-text-muted)] max-w-sm italic opacity-80 uppercase tracking-widest">
              The ultimate infrastructure for global gaming culture, decentralized esports, and synchronized creative shards.
            </p>
            <div className="flex items-center gap-5">
              {footerLinks.social.map((social, i) => (
                <a key={i} href={social.path} className="w-10 h-10 rounded-xl bg-[var(--theme-bg-alt)] border border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/30 transition-all hover:scale-110 shadow-sm">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Rapid Links Column 1 */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text)] italic">Operations</h4>
            <div className="flex flex-col gap-4">
              {footerLinks.column1.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-[11px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-all italic hover:translate-x-1"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Rapid Links Column 2 */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text)] italic">Community</h4>
            <div className="flex flex-col gap-4">
              {footerLinks.column2.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-[11px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-all italic hover:translate-x-1"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter / Transmission Hub */}
          <div className="lg:col-span-4 space-y-8">
            <h4 className="text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text)] italic">Synchronize News</h4>
            <p className="text-[11px] font-medium text-[var(--theme-text-muted)] leading-relaxed italic opacity-60 uppercase tracking-wider">
              Access real-time telemetry on the latest game releases, tournament stabilities, and community operations.
            </p>
            <div className="flex flex-col gap-4">
              <div className="relative group">
                <input
                  type="email"
                  placeholder="Enter hub address (email)"
                  className="w-full px-8 py-5 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl text-[11px] font-black text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-primary)]/50 transition-all shadow-inner italic"
                />
                <button
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-[var(--theme-primary)] text-white rounded-xl flex items-center justify-center shadow-xl shadow-[var(--theme-primary)]/20 hover:scale-110 active:scale-95 transition-all"
                >
                  <FiArrowUpRight size={20} strokeWidth={3} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* System Logs & Copyright */}
        <div className="pt-12 border-t border-[var(--theme-border)] flex flex-col md:flex-row items-center justify-between gap-8 opacity-40">
          <p className="text-[9px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] italic">
            © {currentYear} GZONESPHERE NETWORK. BUILT FOR THE FUTURE OF THE WEB.
          </p>
          <div className="flex items-center gap-8 text-[8px] font-black uppercase tracking-widest">
            <Link to="/terms" className="hover:text-[var(--theme-text)] transition-colors">Terms of Exchange</Link>
            <Link to="/privacy" className="hover:text-[var(--theme-text)] transition-colors">Truth Protocol</Link>
            <div className="px-3 py-1 bg-[var(--theme-bg-alt)] border border-[var(--theme-border)] rounded-full flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-[var(--status-success)] rounded-full animate-pulse shadow-[0_0_8px_rgba(var(--status-success-rgb),0.5)]" />
              <span className="text-[9px] font-black uppercase tracking-widest text-[var(--status-success)] italic">SYSTEMS OPTIMAL</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
