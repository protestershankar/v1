import { useState } from 'react';
import { FiUserPlus, FiUserCheck, FiSearch } from 'react-icons/fi';
import { MOCK_FOLLOWERS } from '@/shared/data/profileData';

const TYPE_LABEL = {
    dev: 'Game Dev',
    esports: 'Esports',
    content: 'Content',
    business: 'Business',
    art: 'Art',
    writing: 'Writing',
    music: 'Music',
};

export default function FollowersList({ subProfileId, className = '' }) {
    const [search, setSearch] = useState('');
    const [followingBack, setFollowingBack] = useState({});

    const followers = MOCK_FOLLOWERS.filter(f =>
        !subProfileId || f.followed_sub_id === subProfileId
    ).filter(f =>
        !search ||
        f.user.display_name.toLowerCase().includes(search.toLowerCase()) ||
        f.user.username.toLowerCase().includes(search.toLowerCase())
    );

    const toggleFollow = (userId) => {
        setFollowingBack(prev => ({ ...prev, [userId]: !prev[userId] }));
    };

    return (
        <div className={`bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl overflow-hidden ${className}`}>
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--theme-border)]">
                <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text)]">
                    Followers <span className="text-[var(--theme-text-muted)] font-normal">({followers.length})</span>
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
                {followers.length === 0 ? (
                    <div className="py-10 text-center text-xs text-[var(--theme-text-muted)]">No followers yet</div>
                ) : followers.map(follower => {
                    const isFollowingBack = followingBack[follower.user.id];
                    return (
                        <div key={follower.follower_user_id} className="flex items-center gap-3 px-5 py-3 hover:bg-[var(--theme-bg-alt)] transition-colors">
                            {/* Avatar */}
                            <img
                                src={follower.user.avatar_url}
                                alt={follower.user.display_name}
                                className="w-9 h-9 rounded-full object-cover shrink-0 border border-[var(--theme-border)]"
                            />

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                    <p className="text-xs font-bold text-[var(--theme-text)] truncate">{follower.user.display_name}</p>
                                </div>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                    <span className="text-[10px] text-[var(--theme-text-muted)]">@{follower.user.username}</span>
                                    {follower.user.sub_profiles?.slice(0, 2).map(type => (
                                        <span key={type} className="px-1.5 py-0.5 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] text-[9px] font-bold rounded-md">
                                            {TYPE_LABEL[type] || type}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Follow back */}
                            <button
                                onClick={() => toggleFollow(follower.user.id)}
                                className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg border transition-all shrink-0 ${
                                    isFollowingBack
                                        ? 'bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] border-[var(--theme-border)]'
                                        : 'bg-[var(--theme-primary)] text-white border-[var(--theme-primary)] hover:opacity-90'
                                }`}
                            >
                                {isFollowingBack ? <FiUserCheck size={11} strokeWidth={3} /> : <FiUserPlus size={11} strokeWidth={3} />}
                                {isFollowingBack ? 'Following' : 'Follow'}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
