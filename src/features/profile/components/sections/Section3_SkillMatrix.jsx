import React, { useState } from 'react';
import { FiCheckCircle, FiPlus, FiCpu, FiExternalLink, FiAward } from 'react-icons/fi';
import { SKILL_TAXONOMY } from '@/shared/data/skillTaxonomy';

const SkillPill = ({ skill, isOwner, onVerify }) => (
  <div className="flex items-center gap-3 px-4 py-2 bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-2xl group/skill hover:border-[var(--theme-primary)]/40 transition-all shadow-sm">
    <div className="flex items-center gap-2">
      {skill.is_verified ? (
        <FiCheckCircle className="text-[var(--theme-primary)] shrink-0" size={12} strokeWidth={3} />
      ) : (
        <div className="w-2.5 h-2.5 rounded-full bg-[var(--theme-text-muted)] opacity-20 shrink-0" />
      )}
      <span className="text-[11px] font-black uppercase tracking-widest text-[var(--theme-text)] italic opacity-90">{skill.name}</span>
    </div>
    
    {!skill.is_verified && isOwner && (
      <button 
        onClick={() => onVerify(skill)}
        className="ml-2 text-[8px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)] opacity-0 group-hover/skill:opacity-100 transition-opacity hover:underline"
      >
        VERIFY_NOW
      </button>
    )}
  </div>
);

const Section3_SkillMatrix = ({ profileData, isOwner }) => {
  const [activeCategory, setActiveCategory] = useState(null);
  const domainSkills = SKILL_TAXONOMY[profileData?.type] || {};
  const categories = Object.keys(domainSkills);

  // Group user skills by taxomony category
  const skillsByCategory = categories.reduce((acc, cat) => {
    acc[cat] = profileData?.skills?.filter(s => domainSkills[cat].includes(s.name)) || [];
    return acc;
  }, {});

  const unlistedSkills = profileData?.skills?.filter(s => 
    !categories.some(cat => domainSkills[cat].includes(s.name))
  ) || [];

  return (
    <div className="bg-[var(--theme-card)]/50 backdrop-blur-2xl rounded-[3rem] border-2 border-[var(--theme-border)] p-10 hover:border-[var(--theme-primary)]/40 transition-all shadow-sm group relative overflow-hidden">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-6 bg-[var(--theme-primary)] rounded-full" />
          <h3 className="text-xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">Skill_Inventory.v2</h3>
        </div>
        {isOwner && (
          <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-primary)] hover:underline italic">
            <FiPlus size={14} /> INITIALIZE_NEW
          </button>
        )}
      </div>

      <div className="space-y-12">
        {categories.map((cat) => (
          <div key={cat} className="space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-40 italic block px-2 mb-6">
              {cat.replace(/ /g, '_').toUpperCase()}.DAT
            </h4>
            <div className="flex flex-wrap gap-4">
              {skillsByCategory[cat].map((skill, i) => (
                <SkillPill key={i} skill={skill} isOwner={isOwner} />
              ))}
              {isOwner && (
                <button className="px-4 py-2 border-2 border-dashed border-[var(--theme-border)] rounded-2xl text-[9px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] hover:border-[var(--theme-primary)]/40 transition-all italic flex items-center gap-2 opacity-60 hover:opacity-100">
                  <FiPlus size={10} /> ADD_FRAGMENT
                </button>
              )}
            </div>
          </div>
        ))}

        {unlistedSkills.length > 0 && (
          <div className="space-y-4 pt-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-40 italic block px-2 mb-6">UNMAPPED_SHARDS.HEX</h4>
            <div className="flex flex-wrap gap-4">
              {unlistedSkills.map((skill, i) => (
                <SkillPill key={i} skill={skill} isOwner={isOwner} />
              ))}
            </div>
          </div>
        )}
      </div>

      <FiAward size={150} className="absolute bottom-[-30px] right-[-30px] opacity-[0.02] text-[var(--theme-primary)] -rotate-12 pointer-events-none" />
    </div>
  );
};

export default Section3_SkillMatrix;
