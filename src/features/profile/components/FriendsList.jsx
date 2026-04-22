import { useState } from 'react';
import { FiMessageSquare, FiUserMinus, FiSearch } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { MOCK_FRIENDS } from '@/shared/data/profileData';

const TYPE_LABEL = {
    dev: 'Dev',
    esports: 'Esports',
    content: 'Content',
    business: 'Business',
    art: 'Art',
    writing: 'Writing',
    music: 'Music',
};

export default function FriendsList({ className = '' }) {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [friends, setFriends] = useState(MOCK_FRIENDS);

    const filtered = friends.filter(f =>
        !search ||
        f.user.display_name.toLowerCase().includes(search.toLowerCase()) ||
        f.user.username.toLowerCase().includes(search.toLowerCase())
    );

    const unfriend = (friendId) => {
        if (window.confirm('Remove this friend?')) {
            setFriends(prev => prev.filter(f => f.id !== friendId));
        }
    };

    return (
        <div className={`bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl overflow-hidden ${className}`}>
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--theme-border)]">
                <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text)]">
                    Friends <span className="text-[var(--theme-text-muted)] font-normal">({filtered.length})</span>
                </h3>
                <div className="flex items-center gap-2 bg-[var(--theme-bg-alt)] border border-[var(--theme-border)] rounded-lg px-2.5">
                    <FiSearch size={11} className="text-[var(--theme-text-muted)]" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="py-1.5 bg-transparent text-xs text-[var(--theme-text)] outline-none w-28"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
            </div>

            {/* List */}
            <div className="divide-y divide-[var(--theme-border)]">
                {filtered.length === 0 ? (
                    <div className="py-10 text-center text-xs text-[var(--theme-text-muted)]">No friends found</div>
                ) : filtered.map(friend => (
                    <div key={friend.id} className="flex items-center gap-3 px-5 py-3 hover:bg-[var(--theme-bg-alt)] transition-colors group">
                        {/* Avatar */}
                        <img
                            src={friend.user.avatar_url}
                            alt={friend.user.display_name}
                            className="w-9 h-9 rounded-full object-cover shrink-0 border border-[var(--theme-border)]"
                        />

                        {/* Info */}
                        <div className="flex-1 min-w-0 cursor-pointer" onClick={() => navigate(`/u/${friend.user.username}`)}>
                            <p className="text-xs font-bold text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors truncate">
                                {friend.user.display_name}
                            </p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="text-[10px] text-[var(--theme-text-muted)]">@{friend.user.username}</span>
                                {friend.mutual_friends > 0 && (
                                    <span className="text-[10px] text-[var(--theme-text-muted)]">· {friend.mutual_friends} mutual</span>
                                )}
                            </div>
                        </div>

                        {/* Sub-profile badges */}
                        <div className="hidden sm:flex items-center gap-1">
                            {friend.user.sub_profiles?.slice(0, 2).map(type => (
                                <span key={type} className="px-1.5 py-0.5 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] text-[9px] font-bold rounded-md">
                                    {TYPE_LABEL[type] || type}
                                </span>
                            ))}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={() => navigate('/messages')}
                                className="p-1.5 hover:bg-[var(--theme-primary)]/10 hover:text-[var(--theme-primary)] text-[var(--theme-text-muted)] rounded-lg transition-colors"
                                title="Message"
                            >
                                <FiMessageSquare size={13} />
                            </button>
                            <button
                                onClick={() => unfriend(friend.id)}
                                className="p-1.5 hover:bg-red-50 hover:text-red-500 text-[var(--theme-text-muted)] rounded-lg transition-colors"
                                title="Unfriend"
                            >
                                <FiUserMinus size={13} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
