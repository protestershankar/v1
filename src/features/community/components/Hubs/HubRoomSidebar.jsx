import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
    FiHash, FiCpu, FiMonitor, FiZap, FiUsers, FiTarget, 
    FiVideo, FiEdit3, FiBriefcase, FiPenTool, FiVolume2,
    FiShield, FiGlobe, FiRadio, FiMic, FiBookOpen, FiActivity 
} from 'react-icons/fi';

const HUB_ROOMS = {
    'dev': [
        { id: 'help', label: 'Help & Learning', icon: FiHash },
        { id: 'engine', label: 'Engine (Unity/UE/Godot)', icon: FiCpu },
        { id: 'systems', label: 'Architecture & Systems', icon: FiMonitor },
        { id: 'ai-net', label: 'AI / Networking', icon: FiZap },
        { id: 'gameplay', label: 'Gameplay Systems', icon: FiTarget },
        { id: 'multiplayer', label: 'Multiplayer', icon: FiUsers },
        { id: 'liveops', label: 'LiveOps', icon: FiActivity },
    ],
    'esports': [
        { id: 'live', label: 'Live Match', icon: FiRadio },
        { id: 'watch', label: 'Watch-Parties', icon: FiVideo },
        { id: 'scrims', label: 'Scrim Requests', icon: FiUsers },
        { id: 'rank', label: 'Rank Sessions', icon: FiHash },
        { id: 'aim', label: 'Aim Training', icon: FiTarget },
        { id: 'strat', label: 'Strategy / Coaching', icon: FiMonitor },
        { id: 'tryouts', label: 'Team Tryouts', icon: FiShield },
        { id: 'igl', label: 'IGL Corner', icon: FiMic },
    ],
    'content': [
        { id: 'yt-twitch', label: 'YouTube / Twitch', icon: FiVideo },
        { id: 'editing', label: 'Editing / Production', icon: FiEdit3 },
        { id: 'growth', label: 'Growth Lab (Expert+)', icon: FiZap },
        { id: 'collab', label: 'Collab Matchboard', icon: FiUsers },
        { id: 'brand', label: 'Brand & Sponsors', icon: FiBriefcase },
        { id: 'events', label: 'Event Hosting', icon: FiRadio },
        { id: 'desk', label: 'The Desk', icon: FiMonitor },
    ],
    'business': [
        { id: 'monetization', label: 'Monetization', icon: FiBriefcase },
        { id: 'publishing', label: 'Publishing / PR', icon: FiGlobe },
        { id: 'governance', label: 'Governance & Policy', icon: FiShield },
        { id: 'metaverse', label: 'Metaverse / Web3', icon: FiCpu },
        { id: 'regulatory', label: 'Regulatory Watch', icon: FiShield },
        { id: 'case-studies', label: 'Case Studies', icon: FiBookOpen },
        { id: 'roundtable', label: 'Roundtables (NDA)', icon: FiUsers },
    ],
    'art': [
        { id: 'critique', label: 'Critique Engine', icon: FiPenTool },
        { id: 'stylized', label: 'Stylized / Anime', icon: FiHash },
        { id: 'realistic', label: 'Realistic / PBR', icon: FiHash },
        { id: 'commission', label: 'Commission Board', icon: FiBriefcase },
        { id: 'challenges', label: 'Art Challenges', icon: FiTarget },
        { id: 'portfolio', label: 'Portfolio Review', icon: FiBookOpen },
        { id: 'briefs', label: 'The Brief Room', icon: FiEdit3 },
    ],
    'writing': [
        { id: 'craft', label: 'Writing Craft', icon: FiEdit3 },
        { id: 'genre', label: 'Genre Focus', icon: FiHash },
        { id: 'red-pen', label: 'The Red Pen', icon: FiTarget },
        { id: 'hiring', label: 'Narrative Hiring', icon: FiBriefcase },
        { id: 'editorial', label: 'Editorial Circle', icon: FiUsers },
        { id: 'script', label: 'Script Review', icon: FiMonitor },
        { id: 'ip', label: 'IP Watch', icon: FiShield },
    ],
    'audio': [
        { id: 'technique', label: 'Composition / SFX', icon: FiVolume2 },
        { id: 'implementation', label: 'Implementation Lab', icon: FiCpu },
        { id: 'commission', label: 'Audio Commission', icon: FiBriefcase },
        { id: 'casting', label: 'Voice Casting', icon: FiMic },
        { id: 'ledger', label: 'License Ledger', icon: FiBookOpen },
        { id: 'listening', label: 'Listening Room', icon: FiRadio },
    ]
};

const HubRoomSidebar = ({ communityId }) => {
    const rooms = HUB_ROOMS[communityId] || [];

    return (
        <div className="w-72 bg-[var(--theme-card)] border-r border-[var(--theme-border)] h-full flex flex-col hidden xl:flex shadow-2xl shadow-black/5">
            <div className="p-8 border-b border-[var(--theme-border)] bg-[var(--theme-bg-alt)]/30 backdrop-blur-xl">
                <h4 className="gzs-label-sm !text-[var(--theme-text-muted)] uppercase !tracking-[0.2em] mb-2 opacity-60">Architecture</h4>
                <div className="gzs-h2 !text-sm flex items-center gap-2 uppercase tracking-tight">Professional Rooms</div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-2 custom-scrollbar">
                {rooms.map((room) => {
                    const Icon = room.icon;
                    return (
                        <NavLink
                            key={room.id}
                            to={`/community/${communityId}/room/${room.id}`}
                            className={({ isActive }) => `
                                group flex items-center gap-4 px-5 py-3 rounded-2xl transition-all duration-500 border border-transparent
                                ${isActive 
                                    ? 'bg-[var(--theme-primary)] text-[var(--theme-text-inverse)] shadow-xl shadow-[var(--theme-primary)]/20 border-white/10' 
                                    : 'text-[var(--theme-text-muted)] hover:bg-[var(--theme-border)]/30 hover:text-[var(--theme-text)] hover:border-[var(--theme-border)]'
                                }
                            `}
                        >
                            <Icon className={`w-4 h-4 transition-colors duration-500`} />
                            <span className="gzs-label-sm uppercase !tracking-widest !text-[11px] font-black">{room.label}</span>
                        </NavLink>
                    );
                })}
            </div>

            <div className="p-6 border-t border-[var(--theme-border)] bg-[var(--theme-bg-alt)]/20">
                <button className="w-full flex items-center justify-between px-5 py-4 bg-[var(--theme-card)] border-2 border-dashed border-[var(--theme-border)] rounded-2xl hover:border-[var(--theme-primary)]/50 hover:bg-[var(--theme-primary)]/5 transition-all group shadow-sm">
                    <span className="gzs-label-sm !text-[10px] group-hover:text-[var(--theme-primary)] uppercase font-black !tracking-widest">Create Private Room</span>
                    <FiHash className="text-[var(--theme-text-muted)] group-hover:text-[var(--theme-primary)] transition-colors" size={16} />
                </button>
            </div>
        </div>
    );
};

export default HubRoomSidebar;
