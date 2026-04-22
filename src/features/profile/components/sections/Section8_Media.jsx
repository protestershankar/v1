import React from 'react';
import { FiLink, FiGithub, FiTwitter, FiYoutube, FiTwitch, FiLinkedin, FiInstagram, FiPlus, FiGlobe } from 'react-icons/fi';

const SocialLink = ({ platform, url }) => {
  const icons = {
    github: FiGithub,
    twitter: FiTwitter,
    youtube: FiYoutube,
    twitch: FiTwitch,
    linkedin: FiLinkedin,
    instagram: FiInstagram,
    default: FiGlobe
  };
  
  const Icon = icons[platform.toLowerCase()] || icons.default;
  
  return (
    <a 
      href={url} 
      target="_blank" 
      rel="noreferrer"
      className="flex items-center gap-4 p-5 bg-[var(--theme-bg-alt)]/60 rounded-2xl border-2 border-transparent hover:border-[var(--theme-primary)]/40 hover:bg-[var(--theme-card)] transition-all group/link"
    >
      <div className="w-10 h-10 rounded-xl bg-[var(--theme-card)] border-2 border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-text-muted)] group-hover/link:text-[var(--theme-primary)] group-hover/link:scale-110 group-hover/link:rotate-6 transition-all shadow-sm">
        <Icon size={18} />
      </div>
      <div>
        <span className="block text-[8px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] opacity-60 italic mb-0.5">{platform}</span>
        <span className="block text-[11px] font-black uppercase tracking-widest text-[var(--theme-text)] italic group-hover/link:text-[var(--theme-primary)] transition-colors truncate max-w-[120px]">
          {url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]}
        </span>
      </div>
    </a>
  );
};

const Section8_Media = ({ profileData, isOwner }) => {
  const links = profileData?.external_links || [];

  return (
    <div className="bg-[var(--theme-card)]/50 backdrop-blur-2xl rounded-[3rem] border-2 border-[var(--theme-border)] p-10 hover:border-[var(--theme-primary)]/40 transition-all shadow-sm group">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-6 bg-[var(--theme-primary)] rounded-full" />
          <h3 className="text-xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">External_Nodes.map</h3>
        </div>
        {isOwner && (
          <button className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-primary)] hover:underline italic">MANAGE_LINKS</button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {links.map((link, i) => (
          <SocialLink key={i} platform={link.platform} url={link.url} />
        ))}
        {links.length === 0 && (
          <div className="py-12 text-center opacity-20 border-2 border-dashed border-[var(--theme-border)] rounded-2xl">
             <p className="text-[9px] font-black uppercase tracking-[0.5em] italic">No external uplink established</p>
          </div>
        )}
        {isOwner && (
          <button className="w-full py-5 bg-[var(--theme-bg-alt)] border-2 border-dashed border-[var(--theme-border)] rounded-2xl flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/40 transition-all italic mt-2 opacity-60 hover:opacity-100">
             <FiPlus size={16} /> ADD_NEW_NODE
          </button>
        )}
      </div>

      <div className="mt-10 pt-8 border-t-2 border-dashed border-[var(--theme-border)]/50">
         <div className="flex items-center gap-4 opacity-30 group-hover:opacity-100 transition-opacity">
            <FiLink className="text-[var(--theme-primary)]" />
            <span className="text-[9px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic">UPLINK_STATUS: STABLE</span>
         </div>
      </div>
    </div>
  );
};

export default Section8_Media;
