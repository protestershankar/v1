import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { HiChevronDown, HiChevronRight } from 'react-icons/hi';
import { 
    FiGrid, FiCodepen, FiBookOpen, FiAward, FiUsers, FiMessageSquare, 
    FiImage, FiBarChart2, FiDatabase, FiSettings, FiActivity, FiTerminal, FiHash, FiCheckCircle 
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_TREE = [
    { label: 'DASHBOARD', to: '/admin/dashboard', icon: <FiGrid />, end: true },
    {
        label: 'GAMES',
        to: '/admin/games',
        icon: <FiCodepen />,
        children: [
            { label: 'All Game Posts', to: '/admin/games' },
            { label: 'Create New', to: '/admin/games/create' },
        ],
    },
    {
        label: 'BLOGS',
        to: '/admin/blogs',
        icon: <FiBookOpen />,
        children: [
            { label: 'All Posts', to: '/admin/blogs' },
            { label: 'Create New', to: '/admin/blogs/create' },
        ],
    },
    {
        label: 'TOURNAMENTS',
        to: '/admin/tournaments',
        icon: <FiAward />,
        children: [
            { label: 'All Tournaments', to: '/admin/tournaments' },
            { label: 'Create New', to: '/admin/tournaments/create' },
            { label: 'Sponsors', to: '/admin/sponsors' },
        ],
    },
    {
        label: 'USERS',
        to: '/admin/users',
        icon: <FiUsers />,
        children: [
            { label: 'All Users', to: '/admin/users' },
            { label: 'Identity Audit', to: '/admin/logs' },
        ],
    },
    {
        label: 'VERIFICATION',
        to: '/admin/verification',
        icon: <FiCheckCircle />,
        children: [
            { label: 'Pending Queue', to: '/admin/verification' },
            { label: 'Verified Database', to: '/admin/verification/history' },
        ],
    },
    {
        label: 'COMMUNITY',
        to: '/admin/community',
        icon: <FiMessageSquare />,
        children: [
            { label: 'Branches & Channels', to: '/admin/community' },
            { label: 'Moderation', to: '/admin/community/moderation' },
            { label: 'Groups', to: '/admin/community/groups' },
            { label: 'Events', to: '/admin/community/events' },
        ],
    },
    { label: 'MEDIA', to: '/admin/media', icon: <FiImage /> },
    { label: 'ANALYTICS', to: '/admin/analytics', icon: <FiBarChart2 /> },
    { label: 'SYSTEM_SYNC', to: '/admin/monitoring', icon: <FiActivity /> },
    { label: 'SETTINGS', to: '/admin/settings', icon: <FiSettings /> },
];

function SidebarLink({ to, end, label, icon, sub = false }) {
    return (
        <NavLink
            to={to}
            end={end}
            className={({ isActive }) =>
                `admin-nav-link flex items-center gap-6 ${isActive ? 'active' : ''} ${sub ? 'pl-10 text-[10px] opacity-40' : ''}`
            }
        >
            {({ isActive }) => (
                <>
                    {!sub && icon && <span className="text-lg opacity-60 group-hover:opacity-100 transition-opacity">{icon}</span>}
                    <span className="flex-1">{label}</span>
                    {isActive && <motion.div layoutId="activeNav" className="absolute left-0 w-1.5 h-10 bg-[var(--theme-primary)] rounded-r-full shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.5)]" />}
                </>
            )}
        </NavLink>
    );
}

function SidebarGroup({ item }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="space-y-1">
            <div className="flex items-center group">
                <div className="flex-1 relative">
                    <NavLink
                        to={item.to}
                        className={({ isActive }) => `admin-nav-link flex items-center gap-6 ${isActive ? 'active' : ''}`}
                    >
                        <span className="text-lg opacity-60 group-hover:opacity-100 transition-opacity">{item.icon}</span>
                        <span className="flex-1">{item.label}</span>
                    </NavLink>
                </div>
                <button
                    onClick={() => setOpen(o => !o)}
                    className="absolute right-8 p-1 text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-all z-20"
                    aria-label="Toggle submenu"
                >
                    <motion.div animate={{ rotate: open ? 180 : 0 }}>
                        <HiChevronDown size={14} />
                    </motion.div>
                </button>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-2 space-y-1 border-l-2 border-dashed border-[var(--theme-border)] ml-14 overflow-hidden"
                    >
                        {item.children.map(child => (
                            <SidebarLink key={child.to} to={child.to} label={child.label} sub />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

const AdminSidebar = () => (
    <aside className="admin-sidebar">
        <div className="mb-14 px-4 flex items-center gap-6">
            <div className="w-12 h-12 bg-[var(--theme-text)] rounded-[1.2rem] flex items-center justify-center text-[var(--theme-bg)] shadow-4xl relative overflow-hidden group">
                 <FiTerminal size={22} strokeWidth={3} className="relative z-10" />
                 <div className="absolute inset-0 bg-gradient-to-tr from-[var(--theme-primary)]/20 to-transparent" />
            </div>
            <div className="flex flex-col">
                <span className="text-[12px] font-black uppercase tracking-[0.5em] text-[var(--theme-text)] italic leading-none">NEXUS</span>
                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[var(--theme-primary)] italic leading-none mt-1 opacity-60">ADMIN_v4</span>
            </div>
        </div>
        
        <div className="flex-1 space-y-2 overflow-y-auto pr-2 custom-scrollbar">
            {NAV_TREE.map(item =>
                item.children ? (
                    <SidebarGroup key={item.to} item={item} />
                ) : (
                    <SidebarLink key={item.to} to={item.to} end={item.end} label={item.label} icon={item.icon} />
                )
            )}
        </div>

        <div className="mt-auto pt-10 border-t-2 border-dashed border-[var(--theme-border)] pb-4">
             <div className="flex items-center gap-6 px-4 py-6 bg-[var(--theme-bg-alt)]/50 rounded-[2rem] border-2 border-[var(--theme-border)] shadow-inner group cursor-crosshair">
                 <div className="w-10 h-10 rounded-xl bg-[var(--status-success)] flex items-center justify-center text-white shadow-4xl animate-pulse">
                     <FiActivity size={16} strokeWidth={3} />
                 </div>
                 <div className="flex flex-col">
                     <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-text)] italic leading-none">SYSTEM_SYNC</span>
                     <span className="text-[8px] font-black uppercase tracking-[0.4em] text-[var(--status-success)] italic leading-none mt-1">OPTIMAL_v4</span>
                 </div>
             </div>
        </div>
    </aside>
);

export default AdminSidebar;
