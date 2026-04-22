import React, { useState } from 'react';
import { 
    FiCheckCircle, FiXCircle, FiExternalLink, FiFilter, 
    FiSearch, FiClock, FiShield, FiMoreHorizontal 
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_QUEUE = [
    { id: 'VRF-4001', user: 'AlexRiver', domain: 'Dev', skill: 'UE5 C++', evidence: 'Github Repo', timestamp: '2h ago' },
    { id: 'VRF-4002', user: 'SarahCraft', domain: 'Art', skill: '3D Modeling', evidence: 'ArtStation', timestamp: '5h ago' },
    { id: 'VRF-4003', user: 'ProGamerX', domain: 'Esports', skill: 'Aim Precision', evidence: 'Tournament VOD', timestamp: '8h ago' },
];

const QueueRow = ({ item, onAction }) => (
    <motion.tr 
        layout
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="group border-b border-[var(--theme-border)] hover:bg-[var(--theme-card)]/50 transition-all"
    >
        <td className="py-6 px-4">
            <span className="text-[10px] font-black uppercase text-[var(--theme-text-muted)] italic opacity-60">{item.id}</span>
        </td>
        <td className="py-6 px-4">
            <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-primary)] font-black text-xs italic">
                    {item.user[0]}
                </div>
                <span className="text-sm font-black uppercase tracking-tight italic text-[var(--theme-text)]">{item.user}</span>
            </div>
        </td>
        <td className="py-6 px-4">
            <span className="px-3 py-1 bg-[var(--theme-bg-alt)] rounded-lg text-[9px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] border border-[var(--theme-border)]/50">
                {item.domain}
            </span>
        </td>
        <td className="py-6 px-4">
            <span className="text-xs font-black uppercase tracking-widest text-[var(--theme-primary)] italic">{item.skill}</span>
        </td>
        <td className="py-6 px-4">
            <a href="#" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-all italic underline underline-offset-4">
                <FiExternalLink /> VIEW_EVIDENCE
            </a>
        </td>
        <td className="py-6 px-4">
            <div className="flex items-center gap-3">
                <FiClock size={12} className="text-[var(--theme-warning)] animate-pulse" />
                <span className="text-[9px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] italic">{item.timestamp}</span>
            </div>
        </td>
        <td className="py-6 px-4 text-right">
             <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                    onClick={() => onAction(item.id, 'approve')}
                    className="p-2.5 bg-[var(--status-success)]/10 text-[var(--status-success)] border border-[var(--status-success)]/20 rounded-xl hover:bg-[var(--status-success)] hover:text-white transition-all shadow-xl shadow-[var(--status-success)]/10"
                >
                    <FiCheckCircle size={14} />
                </button>
                <button 
                    onClick={() => onAction(item.id, 'reject')}
                    className="p-2.5 bg-[var(--status-error)]/10 text-[var(--status-error)] border border-[var(--status-error)]/20 rounded-xl hover:bg-[var(--status-error)] hover:text-white transition-all shadow-xl shadow-[var(--status-error)]/10"
                >
                    <FiXCircle size={14} />
                </button>
             </div>
        </td>
    </motion.tr>
);

const VerificationQueue = () => {
    const [queue, setQueue] = useState(MOCK_QUEUE);

    const handleAction = (id, result) => {
        setQueue(prev => prev.filter(item => item.id !== id));
        // Real API call would go here
    };

    return (
        <div className="space-y-12">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-primary)] mb-2 italic flex items-center gap-4">
                        <FiShield className="animate-pulse" /> AUTHORITY_VERIFICATION_MODULE
                    </p>
                    <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">Pending_Log_Queue</h2>
                </div>
                
                <div className="flex items-center gap-4">
                     <div className="relative">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--theme-text-muted)] opacity-40" />
                        <input 
                            placeholder="SEARCH_BY_ENTITY_ID..." 
                            className="bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl py-3 pl-12 pr-6 text-[10px] font-black uppercase tracking-widest text-[var(--theme-text)] focus:border-[var(--theme-primary)] transition-all outline-none md:w-64"
                        />
                    </div>
                    <button className="p-3 bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-2xl text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-all">
                        <FiFilter />
                    </button>
                </div>
            </header>

            <div className="bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[3rem] overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-[var(--theme-bg-alt)]/50">
                        <tr>
                            <th className="py-6 px-4 text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic">LOG_ID</th>
                            <th className="py-6 px-4 text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic">ENTITY</th>
                            <th className="py-6 px-4 text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic">DOMAIN</th>
                            <th className="py-6 px-4 text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic">SKILL_SHARD</th>
                            <th className="py-6 px-4 text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic">EVIDENCE_LINK</th>
                            <th className="py-6 px-4 text-[9px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic">LIFESPAN</th>
                            <th className="py-6 px-4 text-right"></th>
                        </tr>
                    </thead>
                    <tbody>
                        <AnimatePresence>
                            {queue.map(item => (
                                <QueueRow key={item.id} item={item} onAction={handleAction} />
                            ))}
                        </AnimatePresence>
                        {queue.length === 0 && (
                            <tr>
                                <td colSpan="7" className="py-32 text-center opacity-20">
                                   <FiCheckCircle size={48} className="mx-auto mb-6" />
                                   <p className="text-xl font-black uppercase tracking-[0.5em] italic">Queue_Synchronized</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <footer className="flex justify-between items-center opacity-30 pt-8 border-t-2 border-dashed border-[var(--theme-border)]">
                 <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] italic">Authorized Node: ADMIN_v4_ROOT</span>
                 <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] italic">Total Backlog: {queue.length} Entries</span>
            </footer>
        </div>
    );
};

export default VerificationQueue;
