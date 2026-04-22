import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import React from 'react';

/**
 * SectionHeader — Primary Domain Label Component
 */
function SectionHeader({
  title,
  subtitle = '',
  showNavigation = false,
  onPrev,
  onNext,
  align = 'left',
}) {
  const alignmentClass = align === 'center' ? 'text-center flex-col items-center' : 'text-left';

  return (
    <div className={`flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 ${alignmentClass}`}>
      <div className={`space-y-4 ${align === 'center' ? 'flex flex-col items-center' : ''}`}>
        <div className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
            <div className="w-1.5 h-6 bg-[var(--theme-primary)] rounded-full shadow-[0_0_12px_rgba(var(--theme-primary-rgb),0.4)]" />
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">
                {title}
            </h2>
        </div>
        
        {subtitle && (
          <p className="text-[var(--theme-text-muted)] text-[12px] font-medium max-w-2xl italic uppercase tracking-widest opacity-60 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {/* Navigation Arrows */}
      {showNavigation && (
        <div className="flex items-center gap-3 shrink-0 bg-[var(--theme-card)] p-2 rounded-2xl border border-[var(--theme-border)] shadow-sm">
          <button
            onClick={onPrev}
            className="w-10 h-10 flex items-center justify-center bg-[var(--theme-bg-alt)] hover:bg-[var(--theme-card)] text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] rounded-xl transition-all border border-[var(--theme-border)] shadow-sm group"
            aria-label="Previous"
          >
            <FiArrowLeft size={16} strokeWidth={3} className="group-active:-translate-x-1 transition-transform" />
          </button>
          <button
            onClick={onNext}
            className="w-10 h-10 flex items-center justify-center bg-[var(--theme-primary)] text-white rounded-xl transition-all shadow-lg shadow-[var(--theme-primary)]/20 active:scale-95 group"
            aria-label="Next"
          >
            <FiArrowRight size={16} strokeWidth={3} className="group-active:translate-x-1 transition-transform" />
          </button>
        </div>
      )}
    </div>
  );
}

export default SectionHeader;
