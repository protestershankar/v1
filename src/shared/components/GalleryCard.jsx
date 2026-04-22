import { Link } from 'react-router-dom';

/**
 * GalleryCard — Domain Visual Artifact
 */
function GalleryCard({ image, title, category, to = '#' }) {
    return (
        <Link to={to} className="flex-shrink-0 w-72 md:w-80 lg:w-96 group cursor-pointer relative overflow-hidden rounded-[2.5rem] border border-[var(--theme-border)] shadow-sm hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] block">
            <div className="relative h-48 md:h-56 lg:h-64 overflow-hidden bg-[var(--theme-bg-alt)]">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                
                {/* Overlay: Cinematic Shading */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-card)] via-[var(--theme-card)]/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end space-y-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {category && (
                        <div className="flex items-center gap-2">
                             <div className="w-1 h-3 bg-[var(--theme-primary)] rounded-full shadow-[0_0_8px_rgba(var(--theme-primary-rgb),0.6)]" />
                             <span className="text-[var(--theme-primary)] text-[9px] font-black uppercase tracking-[0.4em] italic leading-none">
                                {category}
                            </span>
                        </div>
                    )}
                    {title && (
                        <h3 className="text-[var(--theme-text)] font-black text-2xl uppercase tracking-tighter italic leading-[1.1] group-hover:text-white transition-colors">
                            {title}
                        </h3>
                    )}
                </div>
                
                {/* Hover Glow */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[var(--theme-primary)]/20 rounded-[2.5rem] transition-all duration-500 pointer-events-none" />
            </div>
        </Link>
    );
}

export default GalleryCard;
