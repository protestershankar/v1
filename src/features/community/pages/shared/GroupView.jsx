import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
    FiArrowLeft, FiUsers, FiLock, FiGlobe, FiSettings, 
    FiMoreVertical, FiPaperclip, FiPlus, FiUserPlus,
    FiShield, FiActivity, FiZap, FiBox, FiMessageSquare,
    FiCheck, FiSearch, FiSmartphone, FiCode, FiMusic, FiEdit3
} from 'react-icons/fi';
import ChatInput from '../../components/Chat/ChatInput';
import ChatMessage from '../../components/Chat/ChatMessage';
import OnlineUsers from '../../components/Chat/OnlineUsers';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_GROUPS } from '@/shared/data/communityData';

const MOCK_MEMBERS = [
    { id: 1, username: 'ArtisanDev', role: 'owner', status: 'Coding in UE5', avatar: 'A', isMod: true },
    { id: 2, username: 'VectorZ', role: 'moderator', status: 'Managing community', avatar: 'V', isMod: true },
    { id: 3, username: 'PixelNova', role: 'member', status: 'Designing assets', avatar: 'P', isMod: false },
    { id: 4, username: 'GzoneSys', role: 'moderator', status: 'Active', avatar: 'G', isMod: true },
    { id: 5, username: 'CodeMaster', role: 'member', status: 'Debugging logic', avatar: 'C', isMod: false },
];

const INITIAL_MESSAGES = [
    { id: 1, username: 'ArtisanDev', content: "Welcome to the group! Let's get started with intros.", timestamp: '9:00 AM', isAuthor: false, role: 'Owner' },
    { id: 2, username: 'VectorZ', content: "Hey everyone! Excited to be here. Let's build something great.", timestamp: '9:05 AM', isAuthor: false, role: 'Moderator' },
    { id: 3, username: 'PixelNova', content: "Ready to collaborate! What's our first project?", timestamp: '9:10 AM', isAuthor: false, role: '' },
];

const FAKE_SENDERS = ['CodeMaster', 'PixelNova', 'GzoneSys'];
const FAKE_MESSAGES = [
    'Made progress on the prototype today!',
    'Should we schedule a group call this weekend?',
    'Check out this reference I found.',
    'Anyone have bandwidth to review my draft?',
    'Great progress everyone, keep it up!',
];

export default function GroupView() {
    const { branch, groupId } = useParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('chat');
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [isTyping, setIsTyping] = useState(false);
    const [typingUser, setTypingUser] = useState('');
    const [joined, setJoined] = useState(false);
    const scrollRef = useRef(null);

    const group = MOCK_GROUPS.find(g => String(g.id) === String(groupId)) || MOCK_GROUPS[0];

    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [messages, isTyping]);

    useEffect(() => {
        const interval = setInterval(() => {
            if (Math.random() > 0.75) {
                const sender = FAKE_SENDERS[Math.floor(Math.random() * FAKE_SENDERS.length)];
                setTypingUser(sender);
                setIsTyping(true);
                setTimeout(() => {
                    setMessages(prev => [...prev, {
                        id: Date.now(),
                        username: sender,
                        content: FAKE_MESSAGES[Math.floor(Math.random() * FAKE_MESSAGES.length)],
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        isAuthor: false,
                        role: '',
                    }]);
                    setIsTyping(false);
                }, 2500);
            }
        }, 12000);
        return () => clearInterval(interval);
    }, []);

    const handleSend = (content) => {
        setMessages(prev => [...prev, {
            id: Date.now(),
            username: 'Me',
            content,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isAuthor: true,
            role: '',
        }]);
    };

    return (
        <div className="flex flex-col h-full bg-[var(--theme-bg)] relative overflow-hidden selection:bg-[var(--theme-primary)]/30">
            
            {/* Cinematic Cluster Background Artifact */}
            <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[var(--theme-primary)]/5 blur-[120px] rounded-full pointer-events-none" />

            {/* ── CLUSTER HEADER ── */}
            <div className="bg-[var(--theme-card)]/40 backdrop-blur-3xl border-b-2 border-dashed border-[var(--theme-border)] p-12 lg:p-16 relative z-10 shrink-0">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
                    <div className="flex items-center gap-8">
                         <button
                            onClick={() => navigate(`/community/${branch}/groups`)}
                            className="w-16 h-16 flex items-center justify-center bg-[var(--theme-bg-alt)] hover:bg-[var(--theme-primary)] hover:text-white rounded-[1.8rem] border-2 border-[var(--theme-border)] text-[var(--theme-text-muted)] group transition-all shadow-4xl"
                        >
                            <FiArrowLeft size={24} strokeWidth={3} className="group-hover:-translate-x-1 transition-transform" />
                        </button>

                        <div className="w-24 h-24 rounded-[2.5rem] bg-[var(--theme-text)] text-[var(--theme-bg)] flex items-center justify-center text-4xl font-black italic shadow-6xl rotate-3">
                            {group?.name?.[0] || 'C'}
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-5">
                                <h1 className="text-5xl font-black uppercase tracking-tighter text-[var(--theme-text)] leading-none italic">
                                    {group?.name || 'CLUSTER'}
                                </h1>
                                <span className={`flex items-center gap-3 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] italic border-2 ${
                                    group?.visibility === 'public' 
                                    ? 'bg-[var(--status-success)]/10 text-[var(--status-success)] border-[var(--status-success)]/20 shadow-[0_0_20px_rgba(var(--status-success-rgb),0.2)]' 
                                    : 'bg-[var(--status-review)]/10 text-[var(--status-review)] border-[var(--status-review)]/20 shadow-[0_0_20px_rgba(var(--status-review-rgb),0.2)]'
                                }`}>
                                    {group?.visibility === 'public' ? <FiGlobe size={14} /> : <FiLock size={14} />}
                                    {group?.visibility?.toUpperCase() || 'PUBLIC'}
                                </span>
                            </div>
                            <p className="text-[12px] text-[var(--theme-text-muted)] font-black uppercase tracking-[0.4em] italic opacity-40 leading-relaxed max-w-2xl">
                                {group?.description}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-8">
                        <div className="hidden xl:flex items-center gap-12 px-12 border-x-2 border-[var(--theme-border)] border-dashed">
                             <div className="text-center">
                                <p className="text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic mb-2">CONNECTIONS</p>
                                <p className="text-2xl font-black italic text-[var(--theme-text)] uppercase tracking-tighter leading-none">{group?.member_count || 0}</p>
                             </div>
                             <div className="text-center">
                                <p className="text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic mb-2">LATENCY</p>
                                <p className="text-2xl font-black italic text-[var(--status-success)] uppercase tracking-tighter leading-none">0.02 MS</p>
                             </div>
                        </div>

                        {!joined ? (
                            <button
                                onClick={() => setJoined(true)}
                                className="w-full sm:w-auto px-12 py-6 bg-[var(--theme-primary)] text-white hover:bg-[var(--theme-text)] hover:text-[var(--theme-bg)] rounded-[2.5rem] text-[12px] font-black uppercase tracking-[0.6em] transition-all italic shadow-6xl active:scale-95 flex items-center justify-center gap-5 group"
                            >
                                <FiZap strokeWidth={4} className="group-hover:rotate-12 group-hover:scale-125 transition-transform" /> ESTABLISH_SYNC
                            </button>
                        ) : (
                            <div className="px-12 py-6 bg-[var(--status-success)]/10 text-[var(--status-success)] border-4 border-[var(--status-success)]/40 rounded-[2.5rem] text-[12px] font-black uppercase tracking-[0.6em] italic shadow-[0_0_40px_rgba(var(--status-success-rgb),0.2)] flex items-center gap-5">
                                <FiCheck size={18} strokeWidth={5} /> SYNCED_NODE
                            </div>
                        )}
                        <button className="w-16 h-16 flex items-center justify-center bg-[var(--theme-bg-alt)] hover:bg-[var(--theme-primary)] hover:text-white rounded-[1.8rem] border-2 border-[var(--theme-border)] text-[var(--theme-text-muted)] transition-all shadow-4xl">
                            <FiMoreVertical size={24} strokeWidth={3} />
                        </button>
                    </div>
                </div>

                {/* Tactical Tabs */}
                <div className="flex gap-4 mt-16 bg-[var(--theme-bg-alt)]/40 backdrop-blur-3xl p-3 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-inner">
                    {['chat', 'members', 'rules'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 px-10 py-5 rounded-[1.8rem] text-[11px] font-black uppercase tracking-[0.6em] transition-all italic relative overflow-hidden group/tab ${
                                activeTab === tab
                                    ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] shadow-6xl'
                                    : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'
                            }`}
                        >
                            <span className="relative z-10">{tab}_LOGS</span>
                            {activeTab === tab && (
                                <motion.div layoutId="tab-glow" className="absolute inset-0 bg-gradient-to-r from-[var(--theme-primary)]/20 to-transparent" />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* ── CONTENT AREA ── */}
            <div className="flex-1 overflow-hidden relative z-10 p-12 lg:p-16">
                <AnimatePresence mode="wait">
                    {activeTab === 'chat' && (
                        <motion.div
                            key="chat"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            className="flex h-full bg-[var(--theme-card)]/40 backdrop-blur-3xl border-2 border-[var(--theme-border)] rounded-[5rem] overflow-hidden shadow-6xl"
                        >
                            <div className="flex-1 flex flex-col min-w-0 px-12 py-12">
                                <div ref={scrollRef} className="flex-1 overflow-y-auto pr-8 space-y-12">
                                    <div className="flex flex-col justify-end min-h-full">
                                        <div className="mb-16 text-center space-y-4 opacity-20 py-12 border-b-2 border-dashed border-[var(--theme-border)]">
                                            <FiShield className="mx-auto" size={40} />
                                            <p className="text-[10px] font-black uppercase tracking-[0.8em] italic">SECURE_CLUSTER_ESTABLISHED</p>
                                        </div>
                                        {messages.map((msg, idx) => (
                                            <ChatMessage
                                                key={msg.id}
                                                message={msg}
                                                showAvatar={idx === 0 || messages[idx - 1].username !== msg.username}
                                            />
                                        ))}
                                        <AnimatePresence>
                                            {isTyping && (
                                                <motion.div
                                                    initial={{ opacity: 0, x: -20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0 }}
                                                    className="flex items-center gap-6 mt-12 mb-8"
                                                >
                                                    <div className="w-16 h-16 rounded-[1.5rem] bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] animate-pulse flex items-center justify-center text-[var(--theme-text-muted)] italic font-black text-xl">
                                                        {typingUser[0]}
                                                    </div>
                                                    <div className="space-y-2">
                                                        <div className="flex gap-2">
                                                            {[0, 150, 300].map(d => (
                                                                <span key={d} className="w-2 h-2 bg-[var(--theme-primary)] rounded-full animate-bounce" style={{ animationDelay: `${d}ms` }} />
                                                            ))}
                                                        </div>
                                                        <span className="text-[10px] font-black text-[var(--theme-text-muted)] uppercase tracking-[0.4em] italic opacity-30">{typingUser}_INITIALIZING_RECEPTION...</span>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>

                                <div className="mt-12">
                                    <ChatInput onSend={handleSend} placeholder={`RELAY_PACKET_TO_${group?.name?.toUpperCase().replace(/ /g, '_')}...`} />
                                </div>
                            </div>

                            <div className="hidden 2xl:block w-96 border-l-2 border-dashed border-[var(--theme-border)] bg-[var(--theme-bg-alt)]/20 p-12">
                                <div className="space-y-12">
                                    <div>
                                        <p className="text-[11px] font-black uppercase tracking-[0.6em] text-[var(--theme-theme-text-muted)] italic opacity-30 mb-8">ACTIVE_NODES</p>
                                        <OnlineUsers users={MOCK_MEMBERS} />
                                    </div>
                                    <div className="p-8 bg-[var(--theme-card)]/40 rounded-[2.5rem] border-2 border-[var(--theme-border)] space-y-6">
                                        <FiZap className="text-[var(--theme-primary)]" size={24} />
                                        <p className="text-[11px] font-bold text-[var(--theme-text-muted)] italic uppercase tracking-widest leading-relaxed">
                                            Current cluster energy is <span className="text-[var(--status-success)]">OPTIMAL</span>. All sub-processes are operating within stability parameters.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'members' && (
                        <motion.div
                            key="members"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 40 }}
                            className="bg-[var(--theme-card)]/40 backdrop-blur-3xl border-2 border-[var(--theme-border)] rounded-[5rem] overflow-hidden shadow-6xl"
                        >
                            <div className="px-16 py-12 border-b-2 border-dashed border-[var(--theme-border)] flex items-center justify-between bg-[var(--theme-bg-alt)]/30">
                                <div>
                                    <p className="text-3xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">NODE_REGISTRY</p>
                                    <p className="text-[10px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic opacity-40 mt-3">{group?.member_count || MOCK_MEMBERS.length} NODES_CURRENTLY_SYNCED</p>
                                </div>
                                <button className="px-12 py-6 bg-[var(--theme-text)] text-[var(--theme-bg)] hover:bg-[var(--theme-primary)] hover:text-white rounded-[2.5rem] text-[12px] font-black uppercase tracking-[0.6em] transition-all italic shadow-4xl flex items-center gap-5 group">
                                    <FiUserPlus size={18} strokeWidth={4} /> RECRUIT_NODES
                                </button>
                            </div>
                            <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {MOCK_MEMBERS.map(member => (
                                    <div key={member.id} className="p-10 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-[3.5rem] flex items-center gap-8 hover:border-[var(--theme-primary)]/40 hover:shadow-6xl transition-all cursor-pointer group/node relative overflow-hidden">
                                        <div className="w-20 h-20 rounded-[1.8rem] bg-[var(--theme-card)] border-2 border-[var(--theme-border)] flex items-center justify-center text-3xl font-black italic text-[var(--theme-primary)] shrink-0 shadow-4xl group-hover/node:rotate-6 group-hover/node:scale-110 transition-transform relative z-10">
                                            {member.avatar}
                                        </div>
                                        <div className="flex-1 min-w-0 relative z-10 space-y-3">
                                            <div className="flex items-center gap-4">
                                                <p className="text-xl font-black text-[var(--theme-text)] tracking-tighter italic">@{member.username.toUpperCase()}</p>
                                                <div className="w-2.5 h-2.5 rounded-full bg-[var(--status-success)] shadow-[0_0_15px_rgba(var(--status-success-rgb),0.5)] animate-pulse" />
                                            </div>
                                            <div className="flex flex-wrap gap-3">
                                                {member.role === 'owner' && (
                                                    <span className="px-3 py-1 rounded-lg bg-[var(--status-review)]/10 text-[var(--status-review)] text-[8px] font-black uppercase tracking-[0.3em] border-2 border-[var(--status-review)]/20 italic">FOUNDER</span>
                                                )}
                                                {member.isMod && member.role !== 'owner' && (
                                                    <span className="px-3 py-1 rounded-lg bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] text-[8px] font-black uppercase tracking-[0.3em] border-2 border-[var(--theme-primary)]/20 italic">ORACLE_EXP</span>
                                                )}
                                            </div>
                                            <p className="text-[10px] text-[var(--theme-text-muted)] italic font-black uppercase tracking-widest opacity-30 mt-2">{member.status}</p>
                                        </div>
                                        <FiActivity size={100} className="absolute bottom-[-20px] right-[-20px] opacity-[0.03] text-[var(--theme-primary)] group-hover/node:scale-150 transition-transform duration-500" />
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'rules' && (
                        <motion.div
                            key="rules"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-[var(--theme-card)]/40 backdrop-blur-3xl border-4 border-dashed border-[var(--theme-border)] rounded-[5rem] p-24 relative overflow-hidden shadow-6xl min-h-[600px] flex items-center justify-center"
                        >
                            <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-[var(--status-review)]/5 rounded-full blur-[120px] -mr-32 -mt-32" />
                            
                            <div className="max-w-4xl w-full space-y-20 relative z-10 text-center">
                                <div className="space-y-8">
                                    <div className="w-32 h-32 rounded-[3.5rem] bg-[var(--status-review)]/10 border-4 border-[var(--status-review)]/20 flex items-center justify-center shadow-6xl mx-auto group hover:scale-110 transition-transform">
                                        <FiShield size={56} className="text-[var(--status-review)] group-hover:rotate-12 transition-transform" strokeWidth={2.5} />
                                    </div>
                                    <div className="space-y-4">
                                        <h2 className="text-6xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-[0.8]">OPERATIONAL_PROTOCOL</h2>
                                        <p className="text-[11px] font-black text-[var(--theme-text-muted)] uppercase tracking-[1em] italic opacity-30">CLUSTER_GOVERNANCE_SYSTEM_V4.08</p>
                                    </div>
                                </div>

                                <div className="grid gap-12 text-left">
                                    {(group?.rules || '1. Maintain cellular integrity\n2. Broadcast signal with purpose\n3. Zero tolerance for protocol drift').split('\n').map((rule, i) => (
                                        <div key={i} className="group/rule flex gap-12 p-10 bg-[var(--theme-bg-alt)]/40 border-2 border-[var(--theme-border)] rounded-[3rem] hover:border-[var(--theme-primary)]/40 hover:shadow-6xl transition-all hover:-translate-y-2">
                                            <span className="text-4xl font-black italic text-[var(--theme-primary)] opacity-20 group-hover/rule:opacity-100 transition-opacity">0{i + 1}</span>
                                            <div className="space-y-3">
                                                <p className="text-2xl font-black text-[var(--theme-text)] italic tracking-tighter uppercase">{rule.replace(/^\d+\.\s*/, '').split(' ')[0]} <span className="opacity-20">{rule.split(' ').slice(1).join(' ').toUpperCase()}</span></p>
                                                <div className="w-12 h-1 bg-[var(--theme-primary)]/20 group-hover/rule:w-full transition-all duration-500" />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="p-10 bg-[var(--status-error)]/5 border-2 border-[var(--status-error)]/20 rounded-[3rem] flex items-center gap-8 shadow-4xl">
                                    <FiActivity className="text-[var(--status-error)] shrink-0" size={32} />
                                    <p className="text-[12px] text-[var(--theme-text-muted)] font-black uppercase tracking-[0.2em] italic leading-relaxed text-left">
                                        PROTOCOL_VIOLATIONS_TRIGGER_IMMEDIATE_CELLULAR_PURGE. <br/> <span className="text-[var(--status-error)]">NODE_DISCONNECT_IS_FINAL.</span>
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

