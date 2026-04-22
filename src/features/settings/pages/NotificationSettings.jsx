import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiChevronLeft, FiToggleLeft, FiToggleRight } from 'react-icons/fi';

const NOTIFICATION_GROUPS = [
    {
        group: 'Skills & Verification',
        items: [
            { id: 'skill-verified', label: 'Skill Verifications', desc: 'When a skill proof is approved or rejected by reviewers' },
            { id: 'skill-submitted', label: 'Proof Submitted', desc: 'Confirmation when your verification proof is received' },
        ],
    },
    {
        group: 'Company & Opportunities',
        items: [
            { id: 'company-invites', label: 'Company Invites', desc: 'Structured invitations from companies to apply' },
            { id: 'hiring-room', label: 'Job Openings', desc: 'When new opportunities match your verified skills' },
        ],
    },
    {
        group: 'Community',
        items: [
            { id: 'community-mentions', label: 'Community Mentions', desc: 'When someone mentions or replies to you in a channel' },
            { id: 'lfg-matches', label: 'LFG Matches', desc: 'When a Looking for Group post matches your profile' },
        ],
    },
    {
        group: 'Profile Tips',
        items: [
            { id: 'career-path', label: 'Profile Suggestions', desc: 'Suggestions to strengthen your sub-profiles' },
        ],
    },
];

export default function NotificationSettings() {
    const navigate = useNavigate();
    const defaultState = {};
    NOTIFICATION_GROUPS.forEach(g => g.items.forEach(item => { defaultState[item.id] = true; }));
    const [enabled, setEnabled] = useState(defaultState);

    const toggle = (id) => setEnabled(prev => ({ ...prev, [id]: !prev[id] }));

    return (
        <div className="min-h-screen bg-[var(--theme-bg)] theme-community font-body pb-24 lg:pb-8">

            <div className="bg-[var(--theme-card)] border-b border-[var(--theme-border)] px-6 py-4">
                <div className="max-w-2xl mx-auto flex items-center gap-3">
                    <button onClick={() => navigate('/settings')} className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-colors uppercase tracking-widest">
                        <FiChevronLeft size={14} /> Settings
                    </button>
                    <span className="text-[var(--theme-text-muted)]">/ </span>
                    <span className="text-[11px] font-black uppercase tracking-widest text-[var(--theme-text)]">Notifications</span>
                </div>
            </div>

            <div className="max-w-2xl mx-auto px-4 md:px-8 py-8 space-y-6">
                {NOTIFICATION_GROUPS.map(group => (
                    <div key={group.group} className="bg-[var(--theme-card)] rounded-2xl border border-[var(--theme-border)] overflow-hidden">
                        <div className="px-5 py-3 border-b border-[var(--theme-border)] bg-[var(--theme-bg-alt)]">
                            <p className="text-[10px] font-black uppercase tracking-widest text-[var(--theme-text-muted)]">{group.group}</p>
                        </div>
                        <div>
                            {group.items.map((item, idx) => (
                                <div
                                    key={item.id}
                                    className={`flex items-start justify-between gap-4 px-5 py-4 ${idx < group.items.length - 1 ? 'border-b border-[var(--theme-border)]' : ''}`}
                                >
                                    <div className="flex-1">
                                        <p className="text-[13px] font-bold text-[var(--theme-text)] mb-0.5">{item.label}</p>
                                        <p className="text-[11px] text-[var(--theme-text-muted)]">{item.desc}</p>
                                    </div>
                                    <button onClick={() => toggle(item.id)} className={`flex-shrink-0 mt-0.5 transition-colors ${enabled[item.id] ? 'text-[var(--theme-primary)]' : 'text-[var(--theme-text-muted)]'}`}>
                                        {enabled[item.id] ? <FiToggleRight size={26} /> : <FiToggleLeft size={26} />}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
