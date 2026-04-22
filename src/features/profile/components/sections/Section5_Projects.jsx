import React from 'react';
import { FiExternalLink, FiVideo, FiImage, FiPlus, FiShare2, FiLayers } from 'react-icons/fi';

const ProjectCard = ({ project, isOwner, domainType }) => (
  <div className="bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[2.5rem] overflow-hidden group/card hover:border-[var(--theme-primary)]/40 transition-all flex flex-col shadow-sm">
    {/* Media Preview */}
    <div className="h-48 bg-[var(--theme-bg-alt)] relative overflow-hidden">
      {project.media?.[0] ? (
        <img 
          src={project.media[0]} 
          alt={project.title} 
          className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-1000" 
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-[var(--theme-text-muted)] opacity-20">
           <FiLayers size={40} />
           <span className="text-[9px] font-black uppercase tracking-[0.4em] mt-4 italic">NO_PREVIEW_UPLINK</span>
        </div>
      )}
      
      {/* Overlay Icons */}
      <div className="absolute top-4 right-4 flex gap-2">
         {project.video_url && <div className="p-2 bg-black/60 backdrop-blur-lg rounded-xl text-white"><FiVideo size={14} /></div>}
         {project.media?.length > 1 && <div className="p-2 bg-black/60 backdrop-blur-lg rounded-xl text-white flex items-center gap-2">
           <FiImage size={14} />
           <span className="text-[10px] font-black">{project.media.length}</span>
         </div>}
      </div>
    </div>

    {/* Content */}
    <div className="p-8 flex-1 flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
           <span className="text-[8px] font-black uppercase tracking-[0.3em] text-[var(--theme-primary)] italic">{project.year || '2024'}</span>
           <h4 className="text-xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic group-hover/card:text-[var(--theme-primary)] transition-colors mt-1">{project.title}</h4>
        </div>
        <a href={project.live_url} target="_blank" rel="noreferrer" className="p-3 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/40 transition-all">
          <FiExternalLink size={14} />
        </a>
      </div>

      <p className="text-xs text-[var(--theme-text-muted)] italic leading-relaxed opacity-60 mb-6 line-clamp-3">
        {project.description}
      </p>

      {/* Domain Specific Fields */}
      <div className="flex flex-wrap gap-2 mt-auto">
        {project.skills?.slice(0, 3).map((skill, i) => (
          <span key={i} className="px-3 py-1 bg-[var(--theme-bg-alt)] rounded-lg text-[9px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] opacity-60 italic">
            {skill}
          </span>
        ))}
      </div>

      {/* Action Hub */}
      {isOwner && (
        <div className="mt-8 pt-6 border-t border-dashed border-[var(--theme-border)] flex items-center justify-between">
           <button className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.3em] text-[var(--theme-primary)] hover:scale-105 transition-all italic">
              <FiShare2 /> SHARE_TO_SHOWCASE
           </button>
           <button className="text-[9px] font-black uppercase tracking-[0.2em] text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] transition-colors italic">
              EDIT_LOG
           </button>
        </div>
      )}
    </div>
  </div>
);

const Section5_Projects = ({ profileData, isOwner }) => {
  const projects = profileData?.projects || [];

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-6 bg-[var(--theme-primary)] rounded-full" />
          <h3 className="text-xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">Manifest_Archive.arc</h3>
        </div>
        {isOwner && (
          <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-primary)] hover:underline italic">
            <FiPlus size={14} /> COMMENCE_UPLOAD
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((proj, i) => (
          <ProjectCard key={i} project={proj} isOwner={isOwner} domainType={profileData?.type} />
        ))}
        {isOwner && projects.length === 0 && (
          <div className="col-span-full py-32 text-center bg-[var(--theme-card)]/40 rounded-[3rem] border-4 border-dashed border-[var(--theme-border)] group hover:border-[var(--theme-primary)]/40 transition-all cursor-pointer">
              <FiPlus size={48} className="mx-auto text-[var(--theme-text-muted)] opacity-20 mb-6 group-hover:scale-125 transition-transform" />
              <p className="text-xl font-black uppercase tracking-tighter text-[var(--theme-text-muted)]">No active projects indexed</p>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-text-muted)] opacity-40 mt-4 italic">Commence initial domain upload protocol</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Section5_Projects;
