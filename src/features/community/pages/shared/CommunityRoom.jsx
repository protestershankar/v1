import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiHash, FiUsers, FiArrowLeft, FiMoreVertical, FiPaperclip, FiPlus, FiActivity } from 'react-icons/fi';
import ChatInput from '../../components/Chat/ChatInput';
import ChatMessage from '../../components/Chat/ChatMessage';
import OnlineUsers from '../../components/Chat/OnlineUsers';
import ChannelSidebar from '../../components/ChannelSidebar';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_CHAT_MESSAGES } from '@/shared/data/communityData';

const MOCK_ONLINE_USERS = [
    { id: 1, username: 'ArtisanDev', isMod: false, status: 'Coding in UE5', avatar: 'A' },
    { id: 2, username: 'VectorZ', isMod: true, status: 'Managing community', avatar: 'V' },
    { id: 3, username: 'PixelNova', isMod: false, status: 'Designing assets', avatar: 'P' },
    { id: 4, username: 'CodeMaster', isMod: false, status: 'Debugging logic', avatar: 'C' },
];

const FAKE_SENDERS = ['Alpha_X', 'CyberRunner', 'LogicGate', 'NeonPulse', 'ViperStrike'];
const FAKE_MESSAGES = [
    'Just pushed a new update to the repo.',
    'Has anyone tried the new lighting system?',
    'LFG for the weekend tournament! Need 2 more.',
    'Does anyone have a fix for the networking lag?',
    'The showcase today was incredible.',
    'Check out the latest branch for the project.',
];

const toDisplayMsg = (m, isAuthor = false) => ({
    id: m.id,
    username: m.sender?.display_name || m.username || 'Unknown',
    content: m.content,
    timestamp: m.sent_at
        ? new Date(m.sent_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        : m.timestamp || '',
    isAuthor,
    role: m.sender?.role || '',
});

export default function CommunityRoom() {
    const { branch, channel } = useParams();
    const navigate = useNavigate();
    const [messages, setMessages] = useState(MOCK_CHAT_MESSAGES.map(m => toDisplayMsg(m)));
    const [isTyping, setIsTyping] = useState(false);
    const [typingUser, setTypingUser] = useState('');
    const scrollRef = useRef(null);

    const scrollToBottom = () => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    };

    useEffect(() => { scrollToBottom(); }, [messages, isTyping]);

    // Simulate live messages
    useEffect(() => {
        const interval = setInterval(() => {
            if (Math.random() > 0.7) {
                const sender = FAKE_SENDERS[Math.floor(Math.random() * FAKE_SENDERS.length)];
                setTypingUser(sender);
                setIsTyping(true);
                setTimeout(() => {
                    setMessages(prev => [...prev.slice(-49), {
                        id: Date.now(),
                        username: sender,
                        content: FAKE_MESSAGES[Math.floor(Math.random() * FAKE_MESSAGES.length)],
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        isAuthor: false,
                        role: '',
                    }]);
                    setIsTyping(false);
                }, 3000);
            }
        }, 10000);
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
        <div className="flex h-full bg-[var(--theme-card)]/40 backdrop-blur-3xl border-2 border-[var(--theme-border)] rounded-[3rem] overflow-hidden relative shadow-6xl">
            
            {/* Left Channel Sidebar */}
            <div className="hidden lg:block shrink-0">
                <ChannelSidebar />
            </div>

            <div className="flex-1 flex flex-col h-full min-w-0">
                {/* Header */}
                <header className="px-8 py-6 border-b-2 border-dashed border-[var(--theme-border)]/50 flex items-center justify-between bg-[var(--theme-bg-alt)]/20 shrink-0 z-10">
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => navigate(-1)}
                            className="lg:hidden w-12 h-12 flex items-center justify-center hover:bg-[var(--theme-text)] hover:text-[var(--theme-bg)] rounded-2xl transition-all border-2 border-[var(--theme-border)] text-[var(--theme-text-muted)] group/back"
                        >
                            <FiArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <div className="w-14 h-14 bg-[var(--theme-text)] rounded-[1.5rem] flex items-center justify-center text-[var(--theme-primary)] shadow-4xl border-2 border-white/5 relative group/icon overflow-hidden">
                            <FiHash size={24} strokeWidth={3} className="group-hover:rotate-12 transition-transform relative z-10" />
                            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--theme-primary)]/20 to-transparent" />
                        </div>
                        <div>
                            <div className="flex items-center gap-4">
                                <h1 className="text-2xl font-black uppercase tracking-tighter text-[var(--theme-text)] leading-none italic">
                                    {channel?.replace(/-/g, ' ') || 'general'}
                                </h1>
                                <span className="text-[10px] font-black text-[var(--theme-primary)] opacity-30 mt-1 italic tracking-[0.4em]">v4.08_STABLE</span>
                            </div>
                            <div className="flex items-center gap-3 mt-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-[var(--status-success)] animate-pulse shadow-[0_0_12px_rgba(var(--status-success-rgb),1)]" />
                                <span className="text-[11px] text-[var(--status-success)] font-black uppercase tracking-[0.5em] italic drop-shadow-sm">
                                    {branch || 'community'} // LIVE_PROTOCOL
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-2.5 bg-[var(--theme-card)] px-5 py-2.5 rounded-2xl border-2 border-[var(--theme-border)] shadow-inner group/users cursor-help">
                            <FiUsers size={16} className="text-[var(--theme-primary)] group-hover:scale-110 transition-transform" />
                            <span className="text-[12px] font-black text-[var(--theme-text)] italic tracking-widest">1,242</span>
                        </div>
                        <button className="w-12 h-12 flex items-center justify-center hover:bg-[var(--theme-bg-alt)] rounded-2xl transition-all text-[var(--theme-text-muted)] border-2 border-transparent hover:border-[var(--theme-border)]">
                            <FiMoreVertical size={20} />
                        </button>
                    </div>
                </header>

                {/* Messages */}
                <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth">
                    <div className="flex flex-col justify-end min-h-full">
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
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="flex items-center gap-2 mt-3"
                                >
                                    <div className="w-7 h-7 rounded-lg bg-[var(--theme-bg-alt)] animate-pulse" />
                                    <div className="px-3 py-2 bg-[var(--theme-bg-alt)] rounded-xl rounded-bl-none border border-[var(--theme-border)]">
                                        <div className="flex gap-1">
                                            {[0, 150, 300].map(delay => (
                                                <span key={delay} className="w-1 h-1 bg-[var(--theme-text-muted)] rounded-full animate-bounce" style={{ animationDelay: `${delay}ms` }} />
                                            ))}
                                        </div>
                                    </div>
                                    <span className="text-[9px] font-bold text-[var(--theme-text-muted)] uppercase tracking-widest">{typingUser} is typing...</span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Input */}
                <div className="p-4 border-t border-[var(--theme-border)] bg-[var(--theme-card)] shrink-0">
                    <ChatInput
                        onSend={handleSend}
                        placeholder={`Message #${channel || 'general'}...`}
                    />
                    
                    {/* Message Limit Guard (Phase 8.1 / 603) */}
                    <div className="mt-3 py-2 px-4 bg-[var(--theme-primary)]/5 rounded-xl border border-[var(--theme-primary)]/20 flex items-center justify-between">
                         <div className="flex items-center gap-3">
                            <FiActivity size={10} className="text-[var(--theme-primary)]" />
                            <span className="text-[9px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] italic">Limited transmission mode active // 5 msgs left this cycle</span>
                         </div>
                         <button className="text-[9px] font-black uppercase text-[var(--theme-primary)] tracking-widest hover:underline italic">UPGRADE_UPLINK →</button>
                    </div>

                    <div className="mt-4 flex items-center justify-between px-1">
                        <div className="flex gap-3">
                            <button className="text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-colors">
                                <FiPaperclip size={15} />
                            </button>
                            <button className="text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-colors">
                                <FiPlus size={15} />
                            </button>
                        </div>
                        <span className="text-[8px] font-bold text-[var(--theme-text-muted)] uppercase tracking-widest">End-to-end encrypted</span>
                    </div>
                </div>
            </div>

            {/* Online users sidebar */}
            <div className="hidden lg:block w-72 border-l-2 border-dashed border-[var(--theme-border)]/50 bg-[var(--theme-bg-alt)]/20 relative overflow-hidden backdrop-blur-3xl group/sidebar">
                <OnlineUsers users={MOCK_ONLINE_USERS} />
                <FiActivity size={400} className="absolute bottom-[-100px] right-[-100px] opacity-[0.02] text-[var(--theme-primary)] rotate-12 group-hover/sidebar:rotate-45 transition-transform duration-[12s] pointer-events-none" />
            </div>
        </div>
    );
}
