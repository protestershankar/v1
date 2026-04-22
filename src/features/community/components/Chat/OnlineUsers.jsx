import React from 'react';

const OnlineUsers = ({ users }) => {
    return (
        <div className="w-64 h-full bg-[var(--theme-card)] border-l border-[var(--theme-border)] hidden lg:flex flex-col">
            <div className="p-6 border-b border-[var(--theme-border)]">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-[var(--theme-text-muted)]">Sphere Online — {users.length}</h3>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {users.map((user) => (
                    <div key={user.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-[var(--theme-bg-alt)] transition-colors cursor-pointer group">
                        <div className="relative">
                            <div className="w-10 h-10 rounded-xl bg-[var(--theme-bg-alt)] overflow-hidden shadow-sm">
                                {user.avatar ? (
                                    <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center font-black text-[var(--theme-text-muted)]">
                                        {user.username?.[0] || 'G'}
                                    </div>
                                )}
                            </div>
                            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-[var(--theme-card)] rounded-full shadow-sm" />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                                <span className={`text-[10px] font-black uppercase tracking-tight truncate ${user.isMod ? 'text-[var(--theme-primary)]' : 'text-[var(--theme-text)]'}`}>
                                    {user.username}
                                </span>
                                {user.isMod && (
                                    <span className="w-2 h-2 bg-[var(--theme-primary)]/20 rounded-full" />
                                )}
                            </div>
                            <span className="text-[8px] font-black uppercase text-[var(--theme-text-muted)] block truncate">
                                {user.status || 'Active in Sphere'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OnlineUsers;
