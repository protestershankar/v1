import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiX, FiArrowRight, FiZap, FiFileText, FiUser, FiHash, FiTrendingUp } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { MOCK_GAMES_LIST } from '@/shared/data/gamesData';
import { MOCK_BLOGS } from '@/shared/data/blogData';

const SearchOverlay = ({ isOpen, onClose }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState({ games: [], blogs: [], users: [] });
    const inputRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (isOpen) {
            inputRef.current?.focus();
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    useEffect(() => {
        if (!query.trim()) {
            setResults({ games: [], blogs: [], users: [] });
            return;
        }

        const q = query.toLowerCase();
        
        // Mock searching
        const filteredGames = (MOCK_GAMES_LIST || []).filter(g => 
            g.title.toLowerCase().includes(q) || g.slug.toLowerCase().includes(q)
        ).slice(0, 3);

        const filteredBlogs = (MOCK_BLOGS || []).filter(b => 
            b.title.toLowerCase().includes(q) || b.slug.toLowerCase().includes(q)
        ).slice(0, 3);

        // Dummy users for now
        const filteredUsers = [
            { id: 'u1', username: 'khali_dev', role: 'Art & Visual' },
            { id: 'u2', username: 'wizard_vlr', role: 'Esports' }
        ].filter(u => u.username.toLowerCase().includes(q)).slice(0, 2);

        setResults({ games: filteredGames, blogs: filteredBlogs, users: filteredUsers });
    }, [query]);

    const handleNavigate = (path) => {
        onClose();
        navigate(path);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[1000] bg-[var(--theme-bg)]/80 backdrop-blur-2xl flex flex-col items-center pt-32 px-6"
                >
                    <div className="w-full max-w-4xl space-y-12">
                        {/* Search Input Area */}
                        <div className="relative group">
                            <FiSearch className="absolute left-8 top-1/2 -translate-y-1/2 text-[var(--theme-primary)] opacity-40 group-focus-within:opacity-100 transition-all" size={32} />
                            <input 
                                ref={inputRef}
                                type="text"
                                placeholder="TRACE_SEARCH(GAMES, BLOGS, OPERATORS)..."
                                className="w-full bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[3rem] py-10 pl-24 pr-24 text-xl font-black italic uppercase tracking-widest text-[var(--theme-text)] outline-none focus:border-[var(--theme-primary)]/60 shadow-6xl placeholder:opacity-20 transition-all"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Escape' && onClose()}
                            />
                            <button 
                                onClick={onClose}
                                className="absolute right-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-[var(--theme-bg-alt)] rounded-2xl text-[var(--theme-text-muted)] hover:text-[var(--status-error)] transition-all"
                            >
                                <FiX size={24} />
                            </button>
                        </div>

                        {/* Search Results */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                            {/* Games Column */}
                            <div className="space-y-6">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] opacity-30 italic px-4">GZONESPHERE_SHARDS</h3>
                                <div className="space-y-4">
                                    {results.games.map(game => (
                                        <ResultItem 
                                            key={game.id}
                                            icon={<FiZap />}
                                            title={game.title}
                                            sub={game.genres?.[0]}
                                            onClick={() => handleNavigate(`/games/${game.slug}`)}
                                        />
                                    ))}
                                    {query && results.games.length === 0 && <p className="px-4 text-[10px] font-bold text-[var(--theme-text-muted)] italic opacity-20">NO_ARENA_SYNC</p>}
                                </div>
                            </div>

                            {/* Blogs Column */}
                            <div className="space-y-6">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] opacity-30 italic px-4">TRUTH_PROTOCOLS</h3>
                                <div className="space-y-4">
                                    {results.blogs.map(blog => (
                                        <ResultItem 
                                            key={blog.id}
                                            icon={<FiFileText />}
                                            title={blog.title}
                                            sub={blog.category}
                                            onClick={() => handleNavigate(`/blog/${blog.slug}`)}
                                        />
                                    ))}
                                    {query && results.blogs.length === 0 && <p className="px-4 text-[10px] font-bold text-[var(--theme-text-muted)] italic opacity-20">NO_LOG_ENTRY</p>}
                                </div>
                            </div>

                            {/* Users Column */}
                            <div className="space-y-6">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] opacity-30 italic px-4">OPERATOR_NODES</h3>
                                <div className="space-y-4">
                                    {results.users.map(user => (
                                        <ResultItem 
                                            key={user.id}
                                            icon={<FiUser />}
                                            title={user.username}
                                            sub={user.role}
                                            onClick={() => handleNavigate(`/u/${user.username}`)}
                                        />
                                    ))}
                                    {query && results.users.length === 0 && <p className="px-4 text-[10px] font-bold text-[var(--theme-text-muted)] italic opacity-20">NO_ACTIVE_TRACE</p>}
                                </div>
                            </div>
                        </div>

                        {/* Trending / Shortcuts */}
                        {!query && (
                            <div className="flex flex-wrap gap-4 pt-12 border-t border-dashed border-[var(--theme-border)] opacity-30">
                                <span className="text-[10px] font-black uppercase tracking-widest italic mr-4">TRENDING_SYNC:</span>
                                {['#VALORANT', '#UE5_OPTIMIZATION', '#WINTER_MAJOR', '#TALENT_ART', '#GZONE_PROTOCOL'].map(tag => (
                                    <button 
                                        key={tag}
                                        onClick={() => setQuery(tag.substring(1))}
                                        className="text-[9px] font-black uppercase tracking-widest hover:text-[var(--theme-primary)] transition-colors"
                                    >
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

const ResultItem = ({ icon, title, sub, onClick }) => (
    <div 
        onClick={onClick}
        className="group flex items-center gap-5 p-4 bg-[var(--theme-card)]/40 hover:bg-[var(--theme-text)] rounded-3xl border border-[var(--theme-border)] hover:border-transparent transition-all cursor-pointer shadow-sm hover:translate-x-2"
    >
        <div className="w-10 h-10 bg-[var(--theme-bg-alt)] group-hover:bg-[var(--theme-bg)] rounded-xl flex items-center justify-center text-[var(--theme-primary)] group-hover:scale-110 transition-all border border-[var(--theme-border)]">
            {icon}
        </div>
        <div className="flex-1 min-w-0">
            <h4 className="text-[12px] font-black uppercase tracking-tighter text-[var(--theme-text)] group-hover:text-[var(--theme-bg)] truncate italic leading-none">{title}</h4>
            <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--theme-text-muted)] group-hover:text-[var(--theme-bg)] opacity-40 group-hover:opacity-70 mt-1 leading-none italic">{sub}</p>
        </div>
        <FiArrowRight className="text-[var(--theme-primary)] opacity-0 group-hover:opacity-100 transition-all" />
    </div>
);

export default SearchOverlay;
