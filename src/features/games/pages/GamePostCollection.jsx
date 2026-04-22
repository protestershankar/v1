import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiHeart, FiBookmark, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { usePageTheme } from '@/app/providers/ThemeProvider';
import { images } from '@/shared/data/images';
import { useGames } from '@/services/mutators/useGames';
import { useBlogs } from '@/services/mutators/useBlogs';

/* ── Placeholder Card ──────────────────────────────────────── */
function PlaceholderImage({ src, color = "#1a1a2e", label, className = "" }) {
  return (
    <div
      className={`w-full overflow-hidden flex items-center justify-center ${className}`}
      style={{ backgroundColor: src ? 'transparent' : color }}
    >
      {src ? (
        <img src={src} alt={label || "image"} className="w-full h-full object-cover" />
      ) : label && (
        <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[var(--theme-text)]/20 italic">
          {label}
        </span>
      )}
    </div>
  );
}

const CATEGORIES = ["All", "Action", "Arcade", "Shooter", "FPS", "Battle Royale", "RPG", "Strategy", "Simulation", "Racing", "Sports", "Mobile"];
const PLATFORMS_FILTER = ["PC", "PlayStation", "Xbox", "Mobile"];

export default function GamePostCollection() {
  usePageTheme('collection');
  const [activeCategory, setActiveCategory] = useState("All");
  const [activePlatform, setActivePlatform] = useState(null);
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(24);
  const galleryRef = useRef(null);

  const scrollLeft = () => galleryRef.current?.scrollBy({ left: -320, behavior: 'smooth' });
  const scrollRight = () => galleryRef.current?.scrollBy({ left: 320, behavior: 'smooth' });

  // React Query hooks for reactive data fetching
  const { data: trendingGames = [], isLoading: gamesLoading } = useGames({ featured: true });
  const { data: featuredBlogs = [], isLoading: blogsLoading } = useBlogs({ featured: true });

  const loading = gamesLoading || blogsLoading;

  const filteredGames = trendingGames.filter(game => {
    const matchesCategory = activeCategory === "All" || game.genre === activeCategory || game.genres?.includes(activeCategory);
    const matchesPlatform = !activePlatform || (game.platforms && game.platforms.includes(activePlatform));
    const matchesSearch = !search || game.title?.toLowerCase().includes(search.toLowerCase()) || game.genres?.some(g => g.toLowerCase().includes(search.toLowerCase())) || game.developer?.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesPlatform && matchesSearch;
  });
  const visibleGames = filteredGames.slice(0, visibleCount);

  return (
    <div className="theme-collection bg-[var(--theme-bg)] min-h-screen text-[var(--theme-text)] selection:bg-[var(--theme-primary)]/30">
      
      {/* 1. HERO BANNER */}
      <section className="bg-[#0F172A] py-20 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-[var(--theme-primary)]/10 to-transparent pointer-events-none" />
        
        <div className="container-global relative z-10 px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Discover Games on GzoneSphere
          </h1>
          <p className="text-white/60 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed font-medium">
            Explore games by platform, category, and genre. Find detailed game profiles and meaningful gaming communities.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/games" className="gzs-btn-primary px-10 py-4 text-sm font-bold uppercase tracking-widest">
              Explore Games
            </Link>
            <Link to="/blog" className="gzs-btn-outline !text-white !border-white/20 hover:!bg-white/10 px-10 py-4 text-sm font-bold uppercase tracking-widest">
              Browse Blog
            </Link>
          </div>
        </div>
      </section>

      {/* 2. PLATFORM SELECTOR STRIP */}
      <section className="py-10 bg-[var(--theme-bg)] border-b border-[var(--theme-border)]">
        <div className="container-global flex flex-wrap justify-center gap-6">
          {PLATFORMS_FILTER.map(p => (
            <button
              key={p}
              onClick={() => setActivePlatform(activePlatform === p ? null : p)}
              className={`px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all duration-300 border h-fit ${
                activePlatform === p
                  ? "bg-[var(--theme-primary)] text-white border-[var(--theme-primary)] shadow-xl shadow-[var(--theme-primary)]/20 scale-105"
                  : "bg-white text-[#374151] border-gray-100 hover:border-[var(--theme-primary)]/50 hover:shadow-lg"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </section>

      {/* 3. CATEGORY PILLS ROW */}
      <section className="py-8 bg-[var(--theme-bg-alt)]/30 border-b border-[var(--theme-border)]/50">
        <div className="container-global">
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide px-4">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-6 py-2.5 rounded-[1.25rem] text-[11px] font-black uppercase tracking-widest transition-all duration-300 border ${
                  activeCategory === cat
                    ? "bg-[var(--theme-primary)] text-white border-[var(--theme-primary)] shadow-lg shadow-[var(--theme-primary)]/10"
                    : "bg-white/80 backdrop-blur-sm text-[#64748B] border-gray-100 hover:text-[var(--theme-text)] hover:shadow-md"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 3: GAME GALLERY CAROUSEL */}
      <section className="py-12 bg-[var(--theme-bg)] border-b border-[var(--theme-border)]">
        <div className="container-global px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--theme-primary)] mb-2">Game Gallery</p>
              <h2 className="text-2xl font-bold text-[var(--theme-text)] tracking-tight">Featured Games</h2>
            </div>
            <div className="flex gap-3">
              <button onClick={scrollLeft} className="w-10 h-10 rounded-xl border border-[var(--theme-border)] bg-white flex items-center justify-center hover:border-[var(--theme-primary)] transition-all">
                <FiChevronLeft size={18} />
              </button>
              <button onClick={scrollRight} className="w-10 h-10 rounded-xl bg-[var(--theme-primary)] text-white flex items-center justify-center hover:bg-[var(--theme-primary-dark)] transition-all">
                <FiChevronRight size={18} />
              </button>
            </div>
          </div>
          <div ref={galleryRef} className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide">
            {loading ? Array(5).fill(0).map((_, i) => (
              <div key={i} className="flex-shrink-0 w-[280px] h-[180px] rounded-2xl bg-[var(--theme-card)] animate-pulse border border-[var(--theme-border)]" />
            )) : trendingGames.map(game => (
              <Link key={game.id} to={`/games/${game.slug}`} className="flex-shrink-0 w-[280px] group">
                <div className="relative h-[180px] rounded-2xl overflow-hidden border border-[var(--theme-border)] group-hover:border-[var(--theme-primary)] transition-all">
                  <img src={game.banner_url || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400'} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={game.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex gap-2 mb-1 flex-wrap">
                      {(game.platforms || ['PC']).map(p => (
                        <span key={p} className="text-[9px] font-semibold px-2 py-0.5 rounded bg-white/20 text-white backdrop-blur-sm">{p}</span>
                      ))}
                      <span className="text-[9px] font-semibold px-2 py-0.5 rounded bg-[var(--theme-primary)]/80 text-white">{game.genres?.[0] || game.genre}</span>
                    </div>
                    <p className="text-sm font-bold text-white line-clamp-1">{game.title}</p>
                    {game.short_description && <p className="text-xs text-white/70 line-clamp-1 mt-0.5">{game.short_description}</p>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* GAMES GRID SECTION */}
      <section className="py-20 container-global px-6">
        <div className="mb-8">
          <div className="relative max-w-md">
            <input
              type="text"
              placeholder="Search games, genres, developers..."
              value={search}
              onChange={e => { setSearch(e.target.value); setVisibleCount(24); }}
              className="w-full px-5 py-3 pl-11 rounded-xl border border-[var(--theme-border)] bg-white text-sm text-[var(--theme-text)] outline-none focus:border-[var(--theme-primary)] transition-all"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--theme-text-muted)] text-base">🔍</span>
          </div>
        </div>
        {/* 4. SECTION LABEL */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--theme-primary)] mb-1">
              Trending Games
            </p>
            <h2 className="text-4xl font-black text-[var(--theme-text)] tracking-tighter uppercase italic">
              Featured <span className="text-transparent text-stroke-thin opacity-30">Collection</span>
            </h2>
          </div>
          <div className="flex items-center gap-4 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl px-6 py-3 shadow-inner">
             <span className="text-[10px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] italic opacity-50">Showing:</span>
             <span className="text-sm font-black text-[var(--theme-primary)]">{Math.min(visibleCount, filteredGames.length)} of {filteredGames.length}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {loading ? (
            Array(8).fill(0).map((_, i) => (
              <div key={i} className="h-[480px] bg-[var(--theme-card)] animate-pulse rounded-[3rem] border border-[var(--theme-border)] shadow-sm" />
            ))
          ) : filteredGames.length > 0 ? (
            visibleGames.map(game => (
              <div key={game.id} className="group relative bg-[var(--theme-card)] rounded-[3rem] overflow-hidden border border-[var(--theme-border)] hover:border-[var(--theme-primary)]/40 transition-all duration-700 hover:-translate-y-4 hover:shadow-[0_30px_60px_-15px_rgba(var(--theme-primary-rgb),0.1)]">
                <div className="h-80 relative overflow-hidden">
                  <PlaceholderImage src={game.banner_url || images.valorant} className="h-full group-hover:scale-110 transition-transform duration-1000 ease-out" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="absolute top-6 left-6">
                     <span className="px-4 py-1.5 bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-[9px] font-black uppercase tracking-widest text-white italic">
                        {game.genre}
                     </span>
                  </div>
                </div>
                
                <div className="p-10 bg-[var(--theme-card)] flex flex-col items-center text-center">
                  <h3 className="font-black uppercase tracking-tight mb-2 text-[var(--theme-text)] text-xl font-heading leading-tight group-hover:text-[var(--theme-primary)] transition-colors">
                    {game.title}
                  </h3>
                  <div className="w-10 h-1 bg-[var(--theme-primary)]/20 rounded-full mb-6 group-hover:w-20 group-hover:bg-[var(--theme-primary)] transition-all duration-500" />
                  
                  <Link
                    to={`/games/${game.slug}`}
                    className="gzs-btn-primary !w-full no-underline !text-[10px] !py-4 !rounded-2xl !font-black !tracking-widest italic"
                  >
                    EXPLORE GAME <FiArrowUpRight size={16} strokeWidth={3} />
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-40 text-center space-y-8 bg-[var(--theme-bg-alt)]/50 rounded-[4rem] border-2 border-dashed border-[var(--theme-border)]">
              <div className="text-6xl opacity-20 italic font-black text-[var(--theme-primary)]">404_NULL</div>
              <p className="text-[14px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] opacity-30 italic">
                NO_GAMES_MATCHING_FILTERS
              </p>
            </div>
          )}
        </div>

        {visibleCount < filteredGames.length && (
          <div className="text-center mt-14">
            <button
              onClick={() => setVisibleCount(v => v + 24)}
              className="gzs-btn-secondary px-12 py-4"
            >
              Load More Games ({filteredGames.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </section>

      {/* 6. EDITORIAL HUB */}
      <section className="py-24 container-global mb-20 bg-[var(--theme-bg-alt)]/50 rounded-[4rem] p-12 lg:p-24 border border-[var(--theme-border)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--theme-secondary)]/5 blur-[120px] rounded-full -mr-32 -mt-32" />
        
        <div className="max-w-4xl mx-auto text-center mb-20">
            <h2 className="text-5xl font-black mb-6 tracking-tighter uppercase italic">
                Blogs & <span className="text-transparent text-stroke-thin">Guides</span>
            </h2>
            <div className="w-24 h-1.5 bg-[var(--theme-primary)] mx-auto rounded-full mb-8" />
            <p className="gzs-body-sm uppercase tracking-[0.3em] font-black max-w-lg mx-auto opacity-60">
                Recent articles and guides tagged to games.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {loading ? (
            Array(3).fill(0).map((_, i) => <div key={i} className="h-[480px] bg-[var(--theme-card)] animate-pulse rounded-[3rem] border border-[var(--theme-border)]" />)
          ) : featuredBlogs.map(post => (
            <div key={post.id} className="group bg-[var(--theme-card)] rounded-[3rem] overflow-hidden border border-[var(--theme-border)] hover:border-[var(--theme-primary)]/30 transition-all duration-700 hover:-translate-y-4 hover:shadow-3xl">
              <div className="h-60 relative overflow-hidden">
                <PlaceholderImage src={post.image || images.blogHero} className="h-full group-hover:scale-110 transition-transform duration-1000 ease-out" />
                <div className="absolute top-8 left-8 z-10">
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] bg-[var(--theme-primary)] text-[var(--theme-text-inverse)] px-4 py-2 rounded-xl shadow-2xl scale-110">
                        {post.category}
                    </span>
                </div>
              </div>
              <div className="p-10 space-y-6">
                <h3 className="font-black text-2xl leading-[1.1] text-[var(--theme-text)] uppercase font-heading tracking-tight group-hover:text-[var(--theme-primary)] transition-colors">
                  {post.title}
                </h3>
                <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed line-clamp-2 font-medium italic opacity-60 group-hover:opacity-100 transition-opacity">
                  Exploring the critical mechanics and cultural impact of today's most influential gaming experiences.
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-[var(--theme-border)]/50">
                  <Link to={`/blog/${post.id}`} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)] hover:underline transition-all no-underline italic">
                    Read Story <FiArrowUpRight size={14} strokeWidth={3} />
                  </Link>
                  <div className="flex gap-4 text-[var(--theme-text-muted)] opacity-30 group-hover:opacity-100 transition-opacity">
                    <FiHeart size={20} className="cursor-pointer hover:text-red-500 transition-colors" />
                    <FiBookmark size={20} className="cursor-pointer hover:text-[var(--theme-primary)] transition-colors" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-20">
          <Link to="/blog" className="gzs-btn-secondary !rounded-2xl !px-12 !py-5 !font-black !uppercase !tracking-widest italic shadow-2xl shadow-black/5">
            View All Critical Analysis
          </Link>
          <Link to="/blog?category=Games" className="text-xs font-semibold text-[var(--theme-primary)] hover:underline mt-4 inline-block">View All →</Link>
        </div>
      </section>
    </div>
  );
}
