import React from 'react';
import { FiShield } from 'react-icons/fi';

/**
 * TrustLevelBadge - Qualitative trust levels (Low/Medium/High/Elite).
 * Used per-skill (§6.3) and master (§6.2).
 */
export function TrustLevelBadge({ level = 'Low', size = 'sm' }) {
    const themes = {
        Elite: 'bg-[var(--theme-primary)] text-white border-[var(--theme-primary)]/20 shadow-2xl shadow-[var(--theme-primary)]/30 italic',
        High: 'bg-[var(--theme-bg-alt)] text-[var(--theme-text)] border-[var(--theme-border)] shadow-xl italic font-black',
        Medium: 'bg-[var(--theme-bg-alt)]/50 text-[var(--theme-text-muted)] border-[var(--theme-border)] italic font-bold opacity-80',
        Low: 'bg-transparent text-[var(--theme-text-muted)] border-[var(--theme-border)] uppercase opacity-40'
    };

    return (
        <div className={`rounded-full border px-6 py-2.5 flex items-center gap-3 font-black tracking-widest transition-all hover:scale-[1.03] cursor-default ${themes[level] || themes.Low} ${size === 'lg' ? 'text-[11px]' : 'text-[9px]'}`}>
            <FiShield className={size === 'lg' ? 'text-lg' : 'text-sm'} strokeWidth={3} />
            {level === 'Low' ? 'Self-Declared' : `${level.toUpperCase()} TRUST`}
        </div>
    );
}
