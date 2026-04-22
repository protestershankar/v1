import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
    FiHome, FiUser, FiZap, FiUsers, FiCompass, FiActivity, FiLogOut, 
    FiMenu, FiX, FiBell, FiSearch, FiFileText, FiAward, FiSettings, 
    FiMessageSquare, FiChevronDown, FiShield, FiCpu, FiTarget
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/app/providers/AuthProvider';
import SearchOverlay from './SearchOverlay';
import NotificationDropdown from './NotificationDropdown';

// System Design Alignment - Navigation Structure
const PUBLIC_NAV_ITEMS = [
    { path: '/games',      icon: FiZap,      label: 'Games',       id: 'nav-public-games' },
    { path: '/tournaments', icon: FiAward,    label: 'Tournaments', id: 'nav-public-tournaments' },
    { path: '/blog',       icon: FiFileText, label: 'Blogs',       id: 'nav-public-blog' },
    { path: '/about',      icon: FiCompass,  label: 'About Us',    id: 'nav-public-about' },
    { path: '/contact',    icon: FiMessageSquare, label: 'Contact', id: 'nav-public-contact' },
    { path: '/discovery',  icon: FiSearch,   label: 'Profiles',    id: 'nav-public-profiles' },
];

const AUTH_NAV_ITEMS = [
    { path: '/home',       icon: FiActivity, label: 'Feed',        id: 'nav-auth-home' },
    { path: '/games',      icon: FiZap,      label: 'Games',       id: 'nav-auth-games' },
    { path: '/tournaments', icon: FiAward,    label: 'Tournaments', id: 'nav-auth-tournaments' },
    { path: '/blog',       icon: FiFileText, label: 'Blogs',       id: 'nav-auth-blog' },
    { path: '/community',  icon: FiUsers,    label: 'Community',   id: 'nav-auth-community' },
    { path: '/discovery',  icon: FiSearch,   label: 'Profiles',    id: 'nav-auth-profiles' },
];

const EXPLORE_ITEMS = [
    { path: '/games',      label: 'Browse Games', icon: FiZap },
    { path: '/discovery',  label: 'Talent Discovery', icon: FiSearch },
    { path: '/blog',       label: 'Platform Blog', icon: FiFileText },
    { path: '/career',     label: 'Career Hub',   icon: FiTarget },
    { path: '/about',      label: 'Our Story',    icon: FiCompass },
];

const Navbar = () => {
    const { user, logout, isAuthenticated, isAdmin } = useAuth();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [showExplore, setShowExplore] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isNotifOpen, setIsNotifOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = isAuthenticated ? AUTH_NAV_ITEMS : PUBLIC_NAV_ITEMS;

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 font-body gzs-navbar ${isScrolled ? 'scrolled' : 'transparent'}`}>
                <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20 lg:h-24">
                    
                    {/* Branding */}
                    <div 
                        onClick={() => navigate(isAuthenticated ? '/home' : '/')}
                        className="flex items-center gap-3 cursor-pointer group"
                    >
                        <div className="w-10 h-10 bg-[var(--theme-primary)] rounded-xl flex items-center justify-center text-white shadow-lg group-hover:rotate-6 transition-transform">
                            <FiZap size={20} strokeWidth={3} />
                        </div>
                        <span className={`text-lg font-black tracking-tighter uppercase leading-none italic transition-colors ${!isScrolled ? 'text-white' : 'text-[var(--theme-text)]'}`}>GzoneSphere</span>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-2">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.id}
                                to={item.path}
                                className={({ isActive }) => `nav-link px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all italic ${isActive ? 'bg-[var(--theme-primary)] !text-white shadow-xl' : ''}`}
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </div>

                    {/* Action Hub */}
                    <div className="flex items-center gap-4 lg:gap-8">
                        <div className="hidden sm:flex items-center gap-4">
                            <button 
                                onClick={() => setIsSearchOpen(true)}
                                className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all ${!isScrolled ? 'text-white/60 hover:text-white hover:bg-white/10' : 'text-[var(--theme-text-muted)] hover:bg-[var(--theme-bg-alt)]'}`}
                            >
                                <FiSearch size={20} />
                            </button>
                             {isAuthenticated && (
                                 <div className="relative">
                                     <button 
                                         onClick={() => setIsNotifOpen(!isNotifOpen)}
                                         className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all relative group ${!isScrolled ? 'text-white/60 hover:text-white hover:bg-white/10' : 'text-[var(--theme-text-muted)] hover:bg-[var(--theme-bg-alt)]'}`}
                                     >
                                         <FiBell size={20} />
                                         <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[var(--theme-primary)] rounded-full border-2 border-[var(--theme-card)]" />
                                     </button>
                                     <NotificationDropdown isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
                                 </div>
                            )}
                        </div>

                        {isAuthenticated ? (
                            <div className="relative">
                                <div 
                                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                                    className={`flex items-center gap-3 pl-4 pr-2 py-2 rounded-2xl cursor-pointer transition-all group ${!isScrolled ? 'bg-white/10 border border-white/20 text-white hover:bg-white/20' : 'bg-[var(--theme-bg-alt)] border border-[var(--theme-border)] text-[var(--theme-text)] hover:bg-[var(--theme-card)]'}`}
                                >
                                    <div className="hidden md:flex flex-col items-end">
                                        <span className="text-[9px] font-black uppercase leading-none italic">{user?.username}</span>
                                        <span className="text-[7px] font-black uppercase text-[var(--theme-primary)] leading-none mt-1 opacity-80">TRUST v{user?.trust_level?.toFixed(1) || '1.0'}</span>
                                    </div>
                                    <div className="w-10 h-10 rounded-xl bg-[var(--theme-text)] text-[var(--theme-bg)] flex items-center justify-center text-sm font-black italic shadow-lg">
                                        {user?.username?.[0] || 'U'}
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {showProfileMenu && (
                                        <motion.div 
                                            initial={{ opacity: 0, y: 15, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute top-full right-0 mt-4 w-60 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] p-4 z-[110] backdrop-blur-2xl"
                                        >
                                            <p className="text-[8px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] p-3 opacity-30 italic leading-none">Identity Nexus</p>
                                            <ProfileMenuItem icon={<FiUser />} label="Master HUB" onClick={() => navigate('/profile')} />
                                            {isAdmin && <ProfileMenuItem icon={<FiCpu />} label="Admin Nexus" onClick={() => navigate('/admin')} color="text-[var(--status-warning)]" bg="bg-[var(--status-warning)]/5" />}
                                            <ProfileMenuItem icon={<FiSettings />} label="Settings" onClick={() => navigate('/settings')} />
                                            <div className="h-px bg-[var(--theme-border)] my-3 mx-2 opacity-50" />
                                            <button 
                                                onClick={logout}
                                                className="w-full text-left px-5 py-3.5 rounded-2xl hover:bg-red-500/10 flex items-center gap-4 transition-all text-red-500 group"
                                            >
                                                <FiLogOut className="group-hover:translate-x-1 transition-transform" /> <span className="text-[10px] font-black uppercase italic tracking-widest">SHUTDOWN</span>
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <button 
                                    onClick={() => navigate('/login')}
                                    className={`nav-link text-[10px] font-black uppercase tracking-[0.2em] px-6 py-3 transition-all italic ${isScrolled ? 'nav-btn-login' : ''}`}
                                >
                                    Access Hub
                                </button>
                                <button 
                                    onClick={() => navigate('/signup')}
                                    className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl transition-all italic nav-btn-signup ${!isScrolled ? 'border-2 border-white text-white bg-transparent hover:bg-white hover:text-black' : 'bg-[var(--theme-primary)] text-white shadow-[var(--theme-primary)]/40 hover:scale-105'}`}
                                >
                                    Join Spheres
                                </button>
                            </div>
                        )}

                        {/* Mobile Toggle */}
                        <button 
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className={`lg:hidden w-12 h-12 flex items-center justify-center rounded-2xl transition-all border ${!isScrolled ? 'bg-white/10 border-white/20 text-white' : 'bg-[var(--theme-card)] border-[var(--theme-border)] text-[var(--theme-text)]'}`}
                        >
                            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Fullscreen Menu */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.1 }}
                            className="fixed inset-0 top-0 left-0 w-full h-screen bg-[var(--theme-bg)] z-[90] p-10 pt-32 flex flex-col"
                        >
                            <div className="flex flex-col gap-4">
                                {navItems.map((item) => (
                                    <NavLink
                                        key={item.id}
                                        to={item.path}
                                        onClick={() => setIsMenuOpen(false)}
                                        className={({ isActive }) => `flex items-center gap-8 px-10 py-7 rounded-[2.5rem] text-2xl font-black uppercase tracking-tighter transition-all italic ${isActive ? 'bg-[var(--theme-primary)] text-white shadow-3xl' : 'text-[var(--theme-text-muted)] border-2 border-[var(--theme-border)] shadow-sm hover:border-[var(--theme-primary)]/40'}`}
                                    >
                                        <item.icon size={28} strokeWidth={3} />
                                        {item.label}
                                    </NavLink>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Mobile Bottom Tab Bar (Auth only) - Floating aesthetic */}
            {isAuthenticated && (
                <div className="lg:hidden fixed bottom-10 left-1/2 -translate-x-1/2 w-[90%] max-w-sm h-20 bg-[var(--theme-card)]/90 backdrop-blur-3xl border-2 border-[var(--theme-border)] rounded-[2.5rem] flex items-center justify-around px-4 z-[100] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                    <MobileTab to="/home" icon={FiHome} label="Feed" />
                    <MobileTab to="/tournaments" icon={FiAward} label="Play" />
                    <MobileTab to="/community" icon={FiUsers} label="Hubs" />
                    <MobileTab to="/messages" icon={FiMessageSquare} label="Talk" />
                    <MobileTab to="/profile" icon={FiUser} label="Me" />
                </div>
            )}
            
            <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        </>
    );
};

/* Internal Helper Components */

const ProfileMenuItem = ({ icon, label, onClick, color = "text-[var(--theme-text-muted)]", bg = "hover:bg-[var(--theme-bg-alt)]" }) => (
    <button onClick={onClick} className={`w-full text-left px-5 py-3.5 rounded-2xl flex items-center gap-4 transition-all group ${bg}`}>
        <div className={`transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12 ${color}`}>{icon}</div>
        <span className={`text-[10px] font-black uppercase italic tracking-widest ${color}`}>{label}</span>
    </button>
);

const MobileTab = ({ to, icon: Icon, label }) => (
    <NavLink to={to} className={({ isActive }) => `flex flex-col items-center gap-1.5 transition-all ${isActive ? 'text-[var(--theme-primary)] scale-110' : 'text-gray-400 opacity-40'}`}>
        {({ isActive }) => (
            <>
                <Icon size={24} strokeWidth={isActive ? 3 : 2} />
                <span className="text-[7px] font-black uppercase tracking-widest italic">{label}</span>
            </>
        )}
    </NavLink>
);

export default Navbar;
