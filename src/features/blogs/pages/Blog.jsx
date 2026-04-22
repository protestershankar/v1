import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiArrowUpRight, FiFilter, FiChevronDown, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { Helmet } from 'react-helmet-async';

import BlogCard from '@/shared/components/BlogCard';
import { usePageTheme } from '@/app/providers/ThemeProvider';
import { images } from '@/shared/data/images';
import { useBlogs } from '@/services/mutators/useBlogs';
import { useFeaturedGames } from '@/services/mutators/useGames';

const CATEGORIES = ["All", "Games", "Esports", "News", "Articles", "Health", "Products", "Trending", "Most Read"];
const SORT_OPTIONS = [
  { label: 'Most Recently Added', value: 'latest' },
  { label: 'Most Read', value: 'popular' },
  { label: 'Most Liked', value: 'likes' },
  { label: 'Trending Today', value: 'trending' },
];

export default function Blog() {
  const navigate = useNavigate();
  usePageTheme('blog');

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSort, setSelectedSort] = useState('latest');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const [recentlyAddedPage, setRecentlyAddedPage] = useState(0);
  const [mostReadPage, setMostReadPage] = useState(0);

  // React Query hooks for blog data
  const { data: blogs = [], isLoading } = useBlogs({ 
    category: selectedCategory === 'All' ? undefined : selectedCategory,
    sort: selectedSort 
  });
  const { data: featuredGames = [], isLoading: gamesLoading } = useFeaturedGames();

  // Combine server data with local sorting for pagination logic
  const filteredBlogs = [...blogs].filter(p => selectedCategory === 'All' || p.category?.toLowerCase() === selectedCategory.toLowerCase());
  
  const sortedBlogs = [...filteredBlogs].sort((a, b) => {
    if (selectedSort === 'popular') return (b.view_count || b.like_count || b.likes || 0) - (a.view_count || a.like_count || a.likes || 0);
    if (selectedSort === 'likes') return (b.like_count || b.likes || 0) - (a.like_count || a.likes || 0);
    if (selectedSort === 'trending') return (b.engagement || 0) - (a.engagement || 0);
    return new Date(b.published_at || b.date || b.updated || 0) - new Date(a.published_at || a.date || a.updated || 0);
  });

  const mostReadBlogs = [...blogs].sort((a, b) => (b.view_count || b.like_count || b.likes || 0) - (a.view_count || a.like_count || a.likes || 0));

  const ITEMS_PER_GROUP = 3;
  const recentSlice = sortedBlogs.slice(recentlyAddedPage * ITEMS_PER_GROUP, (recentlyAddedPage + 1) * ITEMS_PER_GROUP);
  const mostReadSlice = mostReadBlogs.slice(mostReadPage * ITEMS_PER_GROUP, (mostReadPage + 1) * ITEMS_PER_GROUP);

  const prevRecent = () => setRecentlyAddedPage(p => Math.max(0, p - 1));
  const nextRecent = () => setRecentlyAddedPage(p => (p + 1) * ITEMS_PER_GROUP < sortedBlogs.length ? p + 1 : p);

  const prevMostRead = () => setMostReadPage(p => Math.max(0, p - 1));
  const nextMostRead = () => setMostReadPage(p => (p + 1) * ITEMS_PER_GROUP < mostReadBlogs.length ? p + 1 : p);

  return (
    <div className="theme-blog min-h-screen bg-[var(--theme-bg)] font-inter text-[var(--theme-text)]">
      <Helmet>
        <title>Blogs & Guides | GzoneSphere Editorial Hub</title>
        <meta name="description" content="Explore expert gaming insights, reviews, and guides curated by the community." />
      </Helmet>

      {/* BLOCK 1: HERO BANNER */}
      <section className="bg-[var(--theme-bg-section)] py-20 text-center border-b border-[var(--theme-border)]">
        <div className="container-global px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-[var(--theme-text)] mb-4 tracking-tight uppercase">
            Blogs & Guides
          </h1>
          <p className="text-lg text-[var(--theme-text-muted)] max-w-2xl mx-auto font-medium">
            Insights, reviews, and expert articles powered by your gaming community.
          </p>
        </div>
      </section>

      {/* BLOCK 2: STICKY FILTER BAR */}
      <div className="sticky top-0 z-50 bg-white border-b border-[#E2E8F0] py-4 px-6 shadow-sm backdrop-blur-md bg-white/90">
        <div className="container-global flex items-center justify-between">
          <div className="relative">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl border border-gray-200 hover:border-[var(--theme-primary)] transition-all font-bold text-xs uppercase tracking-widest"
            >
              <FiFilter size={16} /> Filter <FiChevronDown className={`transition-transform duration-300 ${isFilterOpen ? 'rotate-180' : ''}`} />
            </button>
            {isFilterOpen && (
              <div className="absolute top-full left-0 mt-3 w-56 bg-white border border-gray-100 rounded-2xl shadow-2xl p-3 z-[60] animate-in fade-in slide-in-from-top-2">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setSelectedCategory(cat); setIsFilterOpen(false); }}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-colors ${
                      selectedCategory === cat 
                        ? 'bg-[var(--theme-primary)] text-white' 
                        : 'hover:bg-gray-50 text-gray-500 hover:text-[var(--theme-primary)]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Sort by:</span>
            <select 
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
              className="bg-transparent border-none outline-none font-black text-xs uppercase tracking-widest text-[var(--theme-primary)] cursor-pointer py-2 pr-4"
            >
              {SORT_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* BLOCK 3: RECENTLY ADDED */}
      <section className="py-24 container-global px-6">
        <div className="flex items-end justify-between mb-12">
          <div className="space-y-3">
             <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-primary)]">Recently Added</p>
             <h2 className="text-3xl md:text-4xl font-black text-[var(--theme-text)] tracking-tighter uppercase italic">
                Latest <span className="text-transparent text-stroke-thin opacity-30">Field Updates</span>
             </h2>
             <p className="text-sm text-[var(--theme-text-muted)] font-medium max-w-lg">Insights, updates, and guides connected to popular games and genres.</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={prevRecent} 
              disabled={recentlyAddedPage === 0}
              className="w-12 h-12 rounded-2xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all disabled:opacity-30 disabled:cursor-not-allowed group"
            >
              <FiChevronLeft className="group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <button 
              onClick={nextRecent} 
              disabled={(recentlyAddedPage + 1) * ITEMS_PER_GROUP >= sortedBlogs.length}
              className="w-12 h-12 rounded-2xl bg-[var(--theme-primary)] text-white flex items-center justify-center hover:bg-[var(--theme-primary-dark)] transition-all disabled:opacity-30 disabled:cursor-not-allowed group shadow-lg shadow-[var(--theme-primary)]/20"
            >
              <FiChevronRight className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {isLoading ? Array(3).fill(0).map((_, i) => <div key={i} className="h-[460px] bg-gray-50 animate-pulse rounded-[2.5rem] border border-gray-100" />) :
            recentSlice.map(post => <BlogCard key={post.id} id={post.slug || post.id} {...post} image={post.image || post.featured_image_url} likes={post.likes || post.like_count} />)
          }
        </div>
      </section>

      {/* BLOCK 4: MOST READ BLOGS & GUIDES */}
      <section className="py-24 bg-[var(--theme-bg-alt)]/30 border-y border-[var(--theme-border)]">
        <div className="container-global px-6">
          <div className="flex items-end justify-between mb-12">
            <div className="space-y-3">
               <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-primary)]">Popular Content</p>
               <h2 className="text-3xl md:text-4xl font-black text-[var(--theme-text)] tracking-tighter uppercase italic">
                  Most Read <span className="text-transparent text-stroke-thin opacity-30">Blogs & Guides</span>
               </h2>
               <p className="text-sm text-[var(--theme-text-muted)] font-medium">The community's most essential reading material.</p>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={prevMostRead} 
                disabled={mostReadPage === 0}
                className="w-12 h-12 rounded-2xl border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <FiChevronLeft />
              </button>
              <button 
                onClick={nextMostRead} 
                disabled={(mostReadPage + 1) * ITEMS_PER_GROUP >= mostReadBlogs.length}
                className="w-12 h-12 rounded-2xl bg-[var(--theme-primary)] text-white flex items-center justify-center hover:bg-[var(--theme-primary-dark)] transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-lg shadow-[var(--theme-primary)]/20"
              >
                <FiChevronRight />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {isLoading ? Array(3).fill(0).map((_, i) => <div key={i} className="h-[460px] bg-white animate-pulse rounded-[2.5rem] border border-gray-100" />) :
              mostReadSlice.map(post => <BlogCard key={post.id} id={post.slug || post.id} {...post} image={post.image || post.featured_image_url} likes={post.likes || post.like_count} />)
            }
          </div>
        </div>
      </section>

      {/* BLOCK 5: CTA SECTION */}
      <section className="bg-[var(--theme-bg-section)] py-20 text-center relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[var(--theme-primary)]/5 blur-[100px] rounded-full" />
        <div className="container-global px-6 relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-[var(--theme-text)] mb-6 tracking-tight uppercase italic">Have something worth sharing?</h2>
          <p className="text-[var(--theme-text-muted)] text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Write guides, reviews, or analysis for the GzoneSphere community and build your reputation.
          </p>
          <button 
            onClick={() => window.alert('Writing interface is coming soon for GzoneSphere members!')}
            className="gzs-btn-primary px-12 py-5 font-black uppercase tracking-[0.2em] text-sm italic shadow-2xl shadow-[var(--theme-primary)]/30"
          >
            Write a Blog <FiArrowUpRight size={18} className="ml-2 inline-block" />
          </button>
        </div>
      </section>

      {/* BLOCK 6: GAME GALLERY STRIP */}
      <section className="py-24 container-global px-6">
        <div className="flex flex-col items-center mb-12">
           <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-primary)] mb-4">GzoneSphere Registry</h3>
           <div className="w-12 h-1 bg-gray-200 rounded-full" />
        </div>
        <div className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide px-4">
          {gamesLoading ? Array(6).fill(0).map((_, i) => <div key={i} className="flex-shrink-0 w-44 h-60 bg-gray-50 animate-pulse rounded-[2rem]" />) :
            featuredGames.map(game => (
              <Link key={game.id} to={`/games/${game.slug}`} className="flex-shrink-0 group w-44">
                <div className="relative h-60 rounded-[2rem] overflow-hidden border-2 border-transparent group-hover:border-[var(--theme-primary)] transition-all duration-700 shadow-xl overflow-hidden">
                  <img 
                    src={game.banner_url || images.valorant} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" 
                    alt={game.title} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <div className="absolute bottom-6 left-6 right-6 text-center transform group-hover:translate-y-[-4px] transition-transform">
                     <p className="text-[10px] font-black uppercase tracking-widest text-white leading-tight">{game.title}</p>
                  </div>
                </div>
              </Link>
            ))
          }
        </div>
        <p className="text-center text-[10px] font-black uppercase tracking-[0.2em] text-gray-300 mt-12 italic opacity-50">SYNCED_WITH_METADATA_REGISTRY_v4.2</p>
      </section>
    </div>
  );
}
