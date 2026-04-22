import { useState } from 'react';
import { FiCheck, FiX, FiUsers } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';


// Mock incoming friend requests
const MOCK_REQUESTS = [
    {
        id: 'req1',
        requester_id: 'u5-strategy-mind-uuid',
        user: {
            username: 'strategy_mind',
            display_name: 'Strategy Mind',
            avatar_url: 'https://i.pravatar.cc/150?u=strategy_mind',
            bio: 'Business of Games. Producer & Strategist.',
            sub_profiles: ['business'],
        },
        mutual_friends: 3,
        created_at: '2026-04-06T10:45:00Z',
    },
    {
        id: 'req2',
        requester_id: 'u6-sonic-wave-uuid',
        user: {
            username: 'sonic_wave',
            display_name: 'Sonic Wave',
            avatar_url: 'https://i.pravatar.cc/150?u=sonic_wave',
            bio: 'Sound Designer. Making games sound alive.',
            sub_profiles: ['music'],
        },
        mutual_friends: 1,
        created_at: '2026-04-05T08:20:00Z',
    },
];

const TYPE_LABEL = {
    dev: 'Dev', esports: 'Esports', content: 'Content',
    business: 'Business', art: 'Art', writing: 'Writing', music: 'Music',
};

export default function FriendRequestCard({ request, onAccept, onReject }) {
    const navigate = useNavigate();
    const [actionDone, setActionDone] = useState(null); // 'accepted' | 'rejected'

    if (actionDone) {
        return (
            <div className={`p-4 rounded-xl border text-center text-xs font-bold uppercase tracking-widest transition-all ${
                actionDone === 'accepted'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : 'bg-[var(--theme-bg-alt)] border-[var(--theme-border)] text-[var(--theme-text-muted)]'
            }`}>
                {actionDone === 'accepted' ? '✓ Friend request accepted' : 'Request declined'}
            </div>
        );
    }

    const handleAccept = () => {
        setActionDone('accepted');
        onAccept?.(request.id);
    };

    const handleReject = () => {
        setActionDone('rejected');
        onReject?.(request.id);
    };

    return (
        <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl p-4 hover:shadow-sm transition-all">
            <div className="flex items-start gap-3">
                {/* Avatar */}
                <img
                    src={request.user.avatar_url}
                    alt={request.user.display_name}
                    className="w-11 h-11 rounded-full object-cover shrink-0 border border-[var(--theme-border)] cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => navigate(`/u/${request.user.username}`)}
                />

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                        <button
                            onClick={() => navigate(`/u/${request.user.username}`)}
                            className="text-xs font-bold text-[var(--theme-text)] hover:text-[var(--theme-primary)] transition-colors"
                        >
                            {request.user.display_name}
                        </button>
                        {request.user.sub_profiles?.map(type => (
                            <span key={type} className="px-1.5 py-0.5 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] text-[9px] font-bold rounded-md">
                                {TYPE_LABEL[type] || type}
                            </span>
                        ))}
                    </div>
                    <p className="text-[10px] text-[var(--theme-text-muted)] mt-0.5 truncate">{request.user.bio}</p>

                    {request.mutual_friends > 0 && (
                        <div className="flex items-center gap-1 mt-1.5">
                            <FiUsers size={10} className="text-[var(--theme-text-muted)]" />
                            <span className="text-[10px] text-[var(--theme-text-muted)]">{request.mutual_friends} mutual friend{request.mutual_friends !== 1 ? 's' : ''}</span>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-2 mt-3">
                        <button
                            onClick={handleAccept}
                            className="flex items-center gap-1.5 px-4 py-1.5 bg-[var(--theme-primary)] text-white text-[10px] font-bold uppercase tracking-wider rounded-lg hover:opacity-90 transition-opacity"
                        >
                            <FiCheck size={11} strokeWidth={3} /> Accept
                        </button>
                        <button
                            onClick={handleReject}
                            className="flex items-center gap-1.5 px-4 py-1.5 bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] text-[10px] font-bold uppercase tracking-wider rounded-lg border border-[var(--theme-border)] hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all"
                        >
                            <FiX size={11} strokeWidth={3} /> Decline
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Helper component: renders all pending friend requests
export function FriendRequestsList({ className = '' }) {
    const [requests, setRequests] = useState(MOCK_REQUESTS);

    const handleAccept = (id) => setRequests(p => p.filter(r => r.id !== id));
    const handleReject = (id) => setRequests(p => p.filter(r => r.id !== id));

    if (requests.length === 0) return null;

    return (
        <div className={`space-y-3 ${className}`}>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text)]">
                Friend Requests ({requests.length})
            </h3>
            {requests.map(req => (
                <FriendRequestCard
                    key={req.id}
                    request={req}
                    onAccept={handleAccept}
                    onReject={handleReject}
                />
            ))}
        </div>
    );
}

