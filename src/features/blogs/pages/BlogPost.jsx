import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { FiArrowUpRight, FiHeart, FiShare2, FiBookmark, FiMessageSquare, FiTwitter, FiLink, FiUser } from 'react-icons/fi';
import { Helmet } from 'react-helmet-async';

import { usePageTheme } from '@/app/providers/ThemeProvider';
import BlogCard from '@/shared/components/BlogCard';
import { images } from '@/shared/data/images';
import { useBlog, useBlogs } from '@/services/mutators/useBlogs';

const HERO_BG = 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=1920';

export default function BlogPost() {
  const { slug } = useParams();
  usePageTheme('blog');
  const placeholderWhite = 'https://picsum.photos/200/120?random=sidebar';

  // Main blog content
  const { data: post, isLoading: postLoading } = useBlog(slug);
  
  // Related & Featured content
  const { data: allBlogs = [], isLoading: blogsLoading } = useBlogs({ limit: 12 });

  const loading = postLoading || blogsLoading;

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--theme-bg)] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[var(--theme-primary)] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[var(--theme-bg)] flex items-center justify-center p-6 text-center">
        <div className="space-y-6">
          <h1 className="text-4xl font-black uppercase italic tracking-tighter">Post_Not_Found</h1>
          <Link to="/blog" className="gzs-btn-primary inline-block">← Back to Editorial Hub</Link>
        </div>
      </div>
    );
  }

  const related = allBlogs.filter(b => (b.category === post.category || b.genre === post.genre) && b.slug !== slug).slice(0, 3);
  const featured = (allBlogs.filter(b => b.featured).length > 0 ? allBlogs.filter(b => b.featured) : allBlogs).slice(0, 3);
  const wordCount = post.description?.split(/\s+/).length || 500;
  const readTime = Math.ceil(wordCount / 200);

  return (
    <div className="theme-blog min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] selection:bg-[var(--theme-primary)]/30">
      <Helmet>
        <title>{post.title} | GzoneSphere Editorial</title>
        <meta name="description" content={post.description} />
      </Helmet>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16">
          
          {/* LEFT COLUMN: MAIN ARTICLE */}
          <article className="space-y-12 min-w-0">
            {/* Article Hero Header */}
            <header className="space-y-8">
              <div className="relative group">
                <img 
                  src={post.image || HERO_BG} 
                  className="w-full aspect-video object-cover rounded-[2.5rem] shadow-2xl border border-[var(--theme-border)]/50" 
                  alt={post.title} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-6">
                <span className="px-5 py-2 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] text-[10px] font-black uppercase tracking-[0.2em] rounded-full border border-[var(--theme-primary)]/20 shadow-sm">
                  {post.category || 'REGISTRY_ENTRY'}
                </span>
                <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] italic">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[var(--theme-bg-alt)] border border-[var(--theme-border)] flex items-center justify-center p-1 overflow-hidden">
                       <img src={post.author?.avatar || "https://i.pravatar.cc/150?u=gs_gen"} className="w-full h-full object-cover rounded-xl" alt="author" />
                    </div>
                    <span className="text-[var(--theme-text)]">{post.author?.name || 'GzoneSphere Staff'}</span>
                  </div>
                  <span className="opacity-20 hidden sm:block">/</span>
                  <span className="opacity-60">{post.date || 'April 13, 2026'}</span>
                  <span className="opacity-20 hidden sm:block">/</span>
                  <span className="text-[var(--theme-primary)]">{readTime} MIN_READ</span>
                </div>
              </div>

              <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic leading-[0.9] text-[var(--theme-text)]">
                {post.title}
              </h1>
            </header>

            {/* Article Body */}
            <div className="prose prose-lg lg:prose-xl max-w-none text-[var(--theme-text-muted)] leading-relaxed space-y-8 font-medium">
               <div className="bg-[var(--theme-bg-alt)]/50 border-l-8 border-[var(--theme-primary)] p-10 rounded-r-3xl italic text-2xl font-black text-[var(--theme-text)] leading-snug tracking-tight">
                  "{post.description}"
               </div>
               <div className="space-y-6" dangerouslySetInnerHTML={{ __html: post.content || `
                  <p>In the rapidly evolving landscape of 2026, terminal-based community hubs like GzoneSphere represent the next logical step in digital identity consolidation. By bridging the gap between raw metric data and community-driven verification, we are building a more transparent gaming future.</p>
                  <h3>Technical Integration</h3>
                  <p>The core of our strategy relies on high-fidelity proof-of-work modules. Whether it's a verified kill-streak in a tournament or a concept art portfolio submitted through the art domain, every action compounds into a unified identity shard.</p>
                  <p>This decentralized approach to reputation management ensures that skill is recognized across all seven core domains, from development to competitive esports.</p>
               ` }} />
            </div>

            {/* Engagement Bar */}
            <div className="flex flex-wrap items-center gap-10 py-10 border-y-2 border-dashed border-[var(--theme-border)]/50">
              <button className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] hover:text-[var(--theme-primary)] transition-all group">
                <FiHeart className="text-[var(--theme-primary)] group-hover:scale-120 transition-transform" size={20} /> {post.likes || 0} LIKES
              </button>
              <button className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] hover:text-[var(--theme-primary)] transition-all group">
                 <FiShare2 size={20} className="group-hover:rotate-[-15deg] transition-transform" /> SHARE_STORY
              </button>
              <button className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] hover:text-[var(--theme-primary)] transition-all group">
                 <FiBookmark size={20} className="group-hover:translate-y-[-2px] transition-transform" /> SAVE_TO_REGISTRY
              </button>
            </div>

            {/* Author Card */}
            <div className="bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[3rem] p-10 flex flex-col md:flex-row gap-10 items-center md:items-start shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--theme-primary)]/5 blur-[40px] rounded-full -mr-16 -mt-16" />
              <img src={post.author?.avatar || "https://i.pravatar.cc/150?u=gs_auth"} className="w-28 h-28 rounded-[2rem] object-cover border-4 border-white shadow-2xl relative z-10" alt="author" />
              <div className="flex-1 text-center md:text-left space-y-6 relative z-10">
                <div className="space-y-3">
                   <h3 className="text-2xl font-black uppercase italic tracking-tighter text-[var(--theme-text)]">{post.author?.name || 'GzoneSphere Staff'}</h3>
                   <p className="text-[13px] text-[var(--theme-text-muted)] font-medium leading-relaxed opacity-60">
                      {post.author?.bio || 'Strategic intelligence lead specializing in community meta-analysis and decentralized reputation systems within the Sphere.'}
                   </p>
                </div>
                <div className="flex flex-wrap justify-center md:justify-start gap-2">
                  {['EDITORIAL_OPS', 'STRATEGY_NODE', 'COMMUNITY_COORD'].map(s => (
                    <span key={s} className="px-4 py-1.5 bg-[var(--theme-bg-alt)] border border-[var(--theme-border)] rounded-xl text-[9px] font-black uppercase tracking-widest text-[var(--theme-text-muted)]">{s}</span>
                  ))}
                </div>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4 border-t border-[var(--theme-border)]/50">
                   <button className="gzs-btn-primary !py-3 !px-8 !text-[9px] !rounded-xl">FOLLOW_OPERATOR</button>
                   <Link to={`/u/${post.author?.name?.toLowerCase() || 'staff'}`} className="text-[9px] font-black uppercase tracking-[0.2em] flex items-center gap-2 hover:text-[var(--theme-primary)] transition-all italic">VIEW_SUB_PROFILE <FiArrowUpRight size={14} /></Link>
                </div>
              </div>
            </div>

            {/* Comments Section */}
            <section className="space-y-10 pt-16">
              <div className="flex items-center justify-between border-b-2 border-[var(--theme-border)] pb-6">
                <h3 className="text-3xl font-black uppercase tracking-tighter italic flex items-center gap-4">
                  <FiMessageSquare className="text-[var(--theme-primary)]" /> LOG_FEED <span className="text-sm font-normal opacity-30 tracking-widest">(12_ENTRIES)</span>
                </h3>
                <div className="flex items-center gap-4 text-[9px] font-black uppercase tracking-[0.3em]">
                  <span className="opacity-30">SORT_ORDER:</span>
                  <button className="text-[var(--theme-primary)] underline underline-offset-4">MOST_LIKED</button>
                  <button className="opacity-30 hover:opacity-100 transition-opacity">CHRONOLOGICAL</button>
                </div>
              </div>
              
              <div className="space-y-8">
                {[1, 2].map(i => (
                  <div key={i} className="bg-[var(--theme-bg-alt)]/30 border border-[var(--theme-border)] rounded-[2.5rem] p-8 space-y-6 hover:border-[var(--theme-primary)]/20 transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-white border-2 border-[var(--theme-border)] flex items-center justify-center font-black text-xs italic">U_{i}</div>
                        <div>
                          <p className="text-xs font-black uppercase tracking-tight">Operator_0{i}_Node</p>
                          <span className="text-[8px] font-black uppercase tracking-[0.3em] text-[var(--theme-primary)] opacity-50">CORE_CONTRIBUTOR</span>
                        </div>
                      </div>
                      <span className="text-[9px] font-black text-gray-400 opacity-40">{i}H_AGO</span>
                    </div>
                    <p className="text-[15px] text-[var(--theme-text-muted)] font-medium leading-relaxed italic border-l-2 border-gray-200 pl-6 py-1">
                      Critical assessment validated. The implementation of identity shards across multiple domains is the breakthrough the community has been waiting for.
                    </p>
                    <div className="flex items-center gap-6 pt-2">
                      <button className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-gray-400 hover:text-[var(--theme-primary)] transition-all">
                        <FiHeart size={14} /> 24_LIKES
                      </button>
                      <button className="text-[9px] font-black uppercase tracking-widest text-gray-400 hover:text-[var(--theme-primary)] transition-all">
                        REPLY_TO_NODE
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-[var(--theme-bg)] border-2 border-dashed border-[var(--theme-border)] rounded-[3rem] p-16 text-center space-y-6 opacity-80">
                 <p className="text-xs font-black uppercase tracking-[0.5em] opacity-40 italic">AUTH_REQUIRED_FOR_LOG_ACCESS</p>
                 <Link to="/auth/login" className="gzs-btn-outline !py-3 !px-12 inline-block shadow-lg shadow-black/5">SIGN_IN_OPERATOR</Link>
              </div>
            </section>
          </article>

          {/* RIGHT COLUMN: SIDEBAR */}
          <aside className="space-y-12">
            <div className="sticky top-28 space-y-12">
              
              {/* Share Panel */}
              <div className="bg-white border-2 border-[var(--theme-border)] rounded-[3rem] p-10 shadow-xl space-y-8 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--theme-secondary)]/5 blur-[30px] rounded-full" />
                 <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 relative z-10">Broadcast_Story</h4>
                 <div className="flex flex-col gap-4 relative z-10">
                    <button className="w-full py-4 rounded-2xl bg-[#1DA1F2] text-white font-black text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:scale-[1.02] transition-all shadow-xl shadow-blue-500/20 active:scale-95 italic">
                       <FiTwitter size={18} /> Social_Relay
                    </button>
                    <button className="w-full py-4 rounded-2xl bg-gray-50 border-2 border-gray-100 font-black text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:border-[var(--theme-primary)] transition-all active:scale-95 italic">
                       <FiLink size={18} /> Copy_Reference
                    </button>
                 </div>
              </div>

              {/* Game Tag Card */}
              {post.game_slug && (
                <Link to={`/games/${post.game_slug}`} className="block group">
                  <div className="bg-white border-2 border-[var(--theme-border)] rounded-[3rem] p-10 shadow-xl group-hover:border-[var(--theme-primary)] transition-all duration-500 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--theme-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-6 relative z-10">Core_Linked_Game</p>
                    <div className="flex items-center gap-6 relative z-10">
                        <div className="w-20 h-20 rounded-[1.5rem] bg-gray-100 overflow-hidden border-2 border-[var(--theme-border)] group-hover:rotate-6 transition-transform duration-700">
                           <img src={images.valorant} className="w-full h-full object-cover grayscale group-hover:grayscale-0" alt="game" />
                        </div>
                        <div className="min-w-0">
                           <h5 className="font-black uppercase tracking-tighter group-hover:text-[var(--theme-primary)] transition-colors leading-none text-xl truncate italic">{post.game_slug.replace('-', '_')}</h5>
                           <span className="text-[9px] font-black uppercase tracking-widest text-[var(--theme-primary)] opacity-40 mt-1 block">VERIFIED_REGISTRY</span>
                        </div>
                    </div>
                  </div>
                </Link>
              )}

              {/* Featured Blogs Side */}
              <div className="bg-[var(--theme-bg-alt)]/30 border-2 border-[var(--theme-border)] rounded-[3rem] p-10 shadow-sm space-y-10">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Featured_Archives</h4>
                 <div className="space-y-8">
                    {featured.map(f => (
                      <Link key={f.id} to={`/blog/${f.slug || f.id}`} className="flex gap-4 group items-center">
                        <div className="w-20 h-16 rounded-[1rem] overflow-hidden flex-shrink-0 border-2 border-white shadow-md group-hover:scale-105 transition-all">
                          <img src={f.image || placeholderWhite} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt={f.title} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-black uppercase italic leading-tight group-hover:text-[var(--theme-primary)] transition-colors line-clamp-2 tracking-tight">{f.title}</p>
                          <span className="text-[8px] font-black uppercase tracking-widest text-[var(--theme-primary)] opacity-50 mt-1 block">{f.category || 'GUIDE'}</span>
                        </div>
                      </Link>
                    ))}
                 </div>
              </div>

              {/* Related Side Panel */}
              <div className="bg-white border-2 border-[var(--theme-border)] rounded-[3rem] p-10 shadow-sm space-y-10">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Related_Nodes</h4>
                  <div className="space-y-8">
                     {related.slice(0, 3).map(r => (
                       <Link key={r.id} to={`/blog/${r.slug || r.id}`} className="flex gap-4 group items-center">
                         <div className="w-16 h-16 rounded-[1rem] overflow-hidden flex-shrink-0 border border-gray-100 bg-gray-50 flex items-center justify-center">
                           <img src={r.image || placeholderWhite} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt={r.title} />
                         </div>
                         <div className="min-w-0">
                           <p className="text-[10px] font-bold text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors line-clamp-2 leading-tight uppercase tracking-tight">{r.title}</p>
                           <div className="flex items-center gap-2 mt-2">
                              <FiHeart size={10} className="text-[var(--theme-primary)]" />
                              <span className="text-[9px] font-black text-gray-300">{r.likes || 0}_VAL</span>
                           </div>
                         </div>
                       </Link>
                     ))}
                  </div>
               </div>

               {/* Author's other posts */}
               {allBlogs.filter(b => b.author_name === post.author?.name && b.slug !== slug).length > 0 && (
                 <div className="bg-white border-2 border-[var(--theme-border)] rounded-[3rem] p-10 shadow-sm space-y-8">
                   <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">
                     More from {post.author?.name || 'this author'}
                   </h4>
                   <div className="space-y-6">
                     {allBlogs
                       .filter(b => b.author_name === post.author?.name && b.slug !== slug)
                       .slice(0, 3)
                       .map(b => (
                         <Link key={b.id} to={`/blog/${b.slug || b.id}`} className="block text-[11px] font-bold text-[var(--theme-text)] hover:text-[var(--theme-primary)] transition-colors line-clamp-2 leading-tight">
                           {b.title}
                         </Link>
                       ))}
                   </div>
                 </div>
               )}

            </div>
          </aside>
        </div>
      </div>

      {/* FOOTER SECTIONS */}
      <div className="border-t-2 border-dashed border-[var(--theme-border)]/50 pt-24 bg-[var(--theme-bg-alt)]/20">
         {/* Related Blogs Strip */}
         <section className="container-global px-6 pb-32">
            <div className="flex flex-col items-center text-center mb-16 space-y-4">
               <p className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-primary)]">Sequence_Expansion</p>
               <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic leading-none">
                  Related <span className="text-transparent text-stroke-thin opacity-30">Knowledge_Nodes</span>
               </h2>
               <div className="w-20 h-1 bg-gray-200 rounded-full" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               {related.length > 0 ? related.map(r => (
                  <BlogCard key={r.id} id={r.slug || r.id} {...r} />
               )) : allBlogs.slice(0, 3).map(r => (
                  <BlogCard key={r.id} id={r.slug || r.id} {...r} />
               ))}
            </div>
         </section>

         {/* CTA SECTION */}
         <section className="bg-[var(--theme-bg-section)] py-24 text-center relative overflow-hidden border-t-2 border-[var(--theme-border)]">
           <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[100%] bg-[var(--theme-primary)]/5 blur-[120px] rounded-full" />
           <div className="container-global px-6 relative z-10">
             <h2 className="text-4xl md:text-6xl font-black text-[var(--theme-text)] mb-8 tracking-tighter uppercase italic leading-[0.8]">
                Have something worth <br/><span className="text-transparent text-stroke-thin opacity-20">SHARING?</span>
             </h2>
             <p className="text-[var(--theme-text-muted)] text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed font-medium opacity-60">
               Write guides, reviews, or analysis for the GzoneSphere community and build your reputation within the Sphere.
             </p>
             <button 
               onClick={() => window.alert('Node contribution interface coming soon for all Sphere operators!')}
               className="gzs-btn-primary px-16 py-6 font-black uppercase tracking-[0.3em] text-xs italic shadow-[0_20px_40px_-10px_rgba(var(--theme-primary-rgb),0.3)] transition-all hover:scale-105"
             >
               PUBLISH_STORY <FiArrowUpRight size={20} className="ml-3 inline-block" strokeWidth={3} />
             </button>
           </div>
         </section>
      </div>
    </div>
  );
}
