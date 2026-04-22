import React from 'react';

const ChatMessage = ({ message }) => {
    return (
        <div className="flex gap-4 p-3 rounded-2xl hover:bg-[var(--theme-bg-alt)] transition-colors group">
            <div className="w-10 h-10 flex-shrink-0 bg-[var(--theme-bg-alt)] rounded-xl overflow-hidden shadow-inner border border-[var(--theme-border)]">
                {message.avatar ? (
                    <img src={message.avatar} alt={message.username} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center font-black text-[var(--theme-text-muted)] opacity-50">
                        {message.username?.[0] || 'G'}
                    </div>
                )}
            </div>
            
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-black uppercase tracking-tight text-[var(--theme-text)] leading-none">
                        {message.username}
                    </span>
                    <span className="text-[8px] font-black uppercase text-[var(--theme-text-muted)] opacity-40 leading-none">
                        {message.timestamp}
                    </span>
                    {message.isAuthor && (
                        <span className="text-[8px] font-black uppercase bg-[var(--theme-primary)] text-[var(--theme-text-inverse)] px-1.5 py-0.5 rounded shadow-sm scale-90">
                            You
                        </span>
                    )}
                </div>
                
                <p className="text-sm font-medium text-[var(--theme-text)] opacity-80 leading-relaxed break-words">
                    {message.content}
                </p>
            </div>
        </div>
    );
};

export default ChatMessage;
