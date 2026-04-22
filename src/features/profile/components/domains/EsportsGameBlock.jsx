import React from 'react';
import { FiAward, FiCommand, FiGlobe, FiSmartphone, FiMonitor } from 'react-icons/fi';

const GameStatCard = ({ game }) => (
  <div className="bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-[2.5rem] p-8 space-y-6 group/game hover:border-[var(--theme-primary)]/40 transition-all shadow-sm">
    <div className="flex justify-between items-start">
       <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-primary)] group-hover/game:scale-110 group-hover/game:rotate-6 transition-all shadow-inner">
             <FiAward size={20} />
          </div>
          <div>
             <h4 className="text-xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic group-hover/game:text-[var(--theme-primary)] transition-colors">{game.title}</h4>
             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] opacity-60 italic">@{game.ign || 'USER_NOT_SET'}</span>
          </div>
       </div>
       <div className="px-3 py-1 bg-[var(--theme-primary)]/5 border border-[var(--theme-primary)]/20 rounded-full text-[9px] font-black uppercase tracking-widest text-[var(--theme-primary)]">
          {game.region || 'GLOBAL'}
       </div>
    </div>

    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-dashed border-[var(--theme-border)]">
       <div>
          <span className="block text-[8px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-40 mb-1">PEAK_RANK</span>
          <span className="block text-sm font-black text-[var(--theme-text)] uppercase italic">{game.rank || 'UNRANKED'}</span>
       </div>
       <div className="text-right">
          <span className="block text-[8px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-40 mb-1">PLATFORM</span>
          <span className="flex items-center justify-end gap-2 text-sm font-black text-[var(--theme-text)] uppercase italic">
             {game.platform === 'PC' ? <FiMonitor size={12} /> : <FiSmartphone size={12} />}
             {game.platform || 'CROSS'}
          </span>
       </div>
    </div>

    {game.tournaments?.length > 0 && (
      <div className="pt-4 space-y-3">
         <span className="block text-[8px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-40 italic">TOURNAMENT_LOGS</span>
         <div className="space-y-2">
            {game.tournaments.slice(0, 2).map((t, i) => (
              <div key={i} className="flex justify-between items-center text-[10px] font-black uppercase italic tracking-tight text-[var(--theme-text-muted)]">
                 <span>{t.name}</span>
                 <span className="text-[var(--status-success)]">{t.result}</span>
              </div>
            ))}
         </div>
      </div>
    )}
  </div>
);

const EsportsGameBlock = ({ data, isOwner }) => {
  const games = data?.esports_games || [];

  return (
    <div className="space-y-10 mt-12">
      <div className="flex items-center justify-between px-2">
         <div className="flex items-center gap-4">
            <div className="w-1.5 h-6 bg-[var(--domain-esports)] rounded-full" />
            <h3 className="text-xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">Competitive_Roster.sys</h3>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         {games.map((game, i) => (
           <GameStatCard key={i} game={game} />
         ))}
         {isOwner && (
            <div className="bg-[var(--theme-card)]/40 border-4 border-dashed border-[var(--theme-border)] rounded-[2.5rem] p-12 flex flex-col items-center justify-center gap-4 group hover:border-[var(--domain-esports)]/40 transition-all cursor-pointer">
               <FiCommand size={40} className="text-[var(--theme-text-muted)] opacity-20 group-hover:scale-110 transition-transform" />
               <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] italic">INITIALIZE_GAME_MODULE</p>
            </div>
         )}
      </div>
    </div>
  );
};

export default EsportsGameBlock;
