import { Trophy, BookOpen, Home, Sparkles } from 'lucide-react';
import { GAME_STAGES } from '../utils/gameLogic.js';

export default function Navbar({
  stage,
  roundNumber,
  hasActiveGame,
  onGoHome,
  onOpenScoreboard,
  onOpenRules,
}) {
  if (stage === GAME_STAGES.HOME) {
    return null;
  }

  return (
    <header className="sticky top-0 z-30 border-b border-amber-500/20 bg-[#070b14]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="font-display block whitespace-nowrap text-sm sm:text-base font-extrabold tracking-wider text-amber-300">
              KALLAN &amp; POLICE
            </span>
            <span className="font-malayalam block text-[11px] text-amber-200/70 leading-tight">
              കള്ളനും പോലീസും
            </span>
          </div>
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          {hasActiveGame && (
            <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-300">
              Round {roundNumber}
            </span>
          )}

          {hasActiveGame && stage !== GAME_STAGES.SCOREBOARD && (
            <button
              type="button"
              onClick={onOpenScoreboard}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs sm:text-sm font-semibold text-amber-100 hover:border-amber-500/40 hover:bg-slate-800 transition-colors cursor-pointer"
              title="View Scoreboard"
            >
              <Trophy className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">Scoreboard</span>
            </button>
          )}

          {stage !== GAME_STAGES.RULES && (
            <button
              type="button"
              onClick={onOpenRules}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-200 hover:border-amber-500/40 hover:bg-slate-800 transition-colors cursor-pointer"
              title="Game Rules"
            >
              <BookOpen className="w-4 h-4 text-amber-300" />
              <span className="hidden sm:inline">Rules</span>
            </button>
          )}

          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-200 hover:border-amber-500/40 hover:bg-slate-800 transition-colors cursor-pointer"
            title="Home"
          >
            <Home className="w-4 h-4 text-slate-300" />
            <span className="hidden sm:inline">Home</span>
          </button>
        </div>
      </div>
    </header>
  );
}
