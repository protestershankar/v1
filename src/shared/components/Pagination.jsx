import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import React from 'react';

/**
 * Pagination Component — Theme-Aware Command Nexus Edition
 */
function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  variant = 'default',
}) {
  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange?.(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange?.(currentPage + 1);
    }
  };

  const buttonBase = "w-12 h-12 flex items-center justify-center transition-all italic font-black text-[10px] uppercase tracking-widest";
  const activeClass = "bg-[var(--theme-primary)] text-[var(--theme-text-inverse)] shadow-2xl shadow-[var(--theme-primary)]/30 rounded-2xl scale-110";
  const inactiveClass = "text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] hover:bg-[var(--theme-bg-alt)] rounded-2xl";
  const arrowClass = "bg-[var(--theme-bg-alt)] border border-[var(--theme-border)] text-[var(--theme-text)] hover:bg-[var(--theme-primary)] hover:text-white rounded-2xl shadow-sm";

  return (
    <div className="flex flex-col items-center gap-6 mt-16 scale-90 md:scale-100">
      <div className="flex items-center gap-4 bg-[var(--theme-card)] p-3 rounded-[2.5rem] border border-[var(--theme-border)] shadow-sm">
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          className={`${buttonBase} ${arrowClass} disabled:opacity-20 disabled:grayscale disabled:cursor-not-allowed`}
          aria-label="Previous page"
        >
          <HiArrowLeft size={18} strokeWidth={2} />
        </button>

        {variant === 'default' && (
          <div className="flex items-center gap-2 px-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              // Simple responsive logic: show max 5 pages or ellipses
              if (totalPages > 7) {
                if (page !== 1 && page !== totalPages && (page < currentPage - 1 || page > currentPage + 1)) {
                  if (page === currentPage - 2 || page === currentPage + 2) {
                     return <span key={page} className="text-[var(--theme-text-muted)] opacity-30">...</span>;
                  }
                  return null;
                }
              }

              return (
                <button
                  key={page}
                  onClick={() => onPageChange?.(page)}
                  className={`${buttonBase} ${page === currentPage ? activeClass : inactiveClass}`}
                >
                  {page}
                </button>
              );
            })}
          </div>
        )}

        {variant === 'arrows-only' && (
          <div className="px-6">
            <span className="text-[10px] font-black uppercase text-[var(--theme-text)] italic tracking-[0.2em]">
               Page {currentPage} <span className="text-[var(--theme-text-muted)] opacity-30">of</span> {totalPages}
            </span>
          </div>
        )}

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className={`${buttonBase} ${arrowClass} disabled:opacity-20 disabled:grayscale disabled:cursor-not-allowed`}
          aria-label="Next page"
        >
          <HiArrowRight size={18} strokeWidth={2} />
        </button>
      </div>
      
      <p className="text-[8px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">Domain Navigation Protocol active</p>
    </div>
  );
}

export default Pagination;
