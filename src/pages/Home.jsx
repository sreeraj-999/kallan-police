import { useState } from 'react';
import {
  Play,
  RotateCcw,
  Trophy,
  BookOpen,
  Trash2,
  Users,
  Sparkles,
  Cpu,
} from 'lucide-react';
import { CharacterArtwork } from '../components/CharacterArtwork.jsx';
import BrandLogo from '../components/BrandLogo.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';

export default function Home({
  hasUnfinishedGame,
  savedGame,
  onStartNewGame,
  onStartComputerGame,
  onContinueGame,
  onOpenScoreboard,
  onOpenRules,
  onClearSavedGame,
}) {
  const [pendingMode, setPendingMode] = useState(null); // 'friends' | 'computer' | null
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const handleStartClick = (mode) => {
    if (hasUnfinishedGame) {
      setPendingMode(mode);
    } else if (mode === 'computer') {
      onStartComputerGame();
    } else {
      onStartNewGame();
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10 sm:py-14">
      <div className="w-full max-w-2xl">
        {/* Decorative Mini Card Fan */}
        <div className="mb-8 flex items-center justify-center gap-3 sm:gap-5">
          <div className="-rotate-12 transform rounded-2xl border-2 border-amber-400/50 card-cream p-2.5 shadow-xl animate-float-slow">
            <CharacterArtwork characterId="RAJA" size="sm" />
          </div>
          <div className="z-10 -translate-y-2 rounded-2xl border-2 border-blue-500/60 card-cream p-3 shadow-2xl">
            <CharacterArtwork characterId="POLICE" size="sm" />
          </div>
          <div className="rotate-12 transform rounded-2xl border-2 border-zinc-600/70 card-cream p-2.5 shadow-xl animate-float-slow">
            <CharacterArtwork characterId="KALLAN" size="sm" />
          </div>
        </div>

        {/* Hero Title Card */}
        <div className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-slate-900/75 p-6 sm:p-10 text-center shadow-2xl backdrop-blur-md">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

          <div className="mb-3 flex justify-center">
            <BrandLogo size="lg" />
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-amber-300">
            <Sparkles className="w-3.5 h-3.5" />
            Traditional Party Card Game
          </div>

          <h1 className="mt-4 font-display text-[clamp(1.5rem,5.5vw,3.15rem)] font-black tracking-wide sm:tracking-wider whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 drop-shadow-sm">
            KALLAN &amp; POLICE
          </h1>

          <p className="mt-2 font-malayalam text-xl sm:text-2xl font-bold text-amber-200/90">
            കള്ളനും പോലീസും
          </p>

          <p className="mt-3 text-sm sm:text-base font-medium italic text-slate-300">
            &ldquo;Think Smart. Find the Kallan. Win the Game.&rdquo;
          </p>

          {/* Active Game Resume Banner */}
          {hasUnfinishedGame && savedGame && (
            <div className="mt-6 rounded-2xl border border-emerald-500/35 bg-emerald-950/35 px-4 py-3 text-xs sm:text-sm text-emerald-200 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5 font-bold">
                <Users className="w-4 h-4 text-emerald-400" />
                {savedGame.players.length} Players
              </span>
              <span>•</span>
              <span className="font-bold text-amber-300">
                Round {savedGame.roundNumber} in progress
              </span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-8 space-y-3.5">
            {hasUnfinishedGame && (
              <button
                type="button"
                onClick={onContinueGame}
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 px-6 py-4 text-base sm:text-lg font-extrabold text-slate-950 shadow-xl shadow-emerald-500/20 hover:from-emerald-400 hover:to-teal-400 hover:scale-[1.01] transition-all cursor-pointer"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Continue Game</span>
              </button>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleStartClick('friends')}
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 px-6 py-4 text-base font-extrabold text-slate-950 shadow-xl shadow-amber-500/25 hover:from-amber-300 hover:to-yellow-400 hover:scale-[1.01] transition-all cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Start New Game</span>
              </button>

              <button
                type="button"
                onClick={() => handleStartClick('computer')}
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl border-2 border-sky-400/50 bg-sky-500/15 px-6 py-4 text-base font-extrabold text-sky-200 shadow-lg hover:border-sky-300 hover:bg-sky-500/25 hover:scale-[1.01] transition-all cursor-pointer"
              >
                <Cpu className="w-5 h-5 text-sky-300" />
                <span>Play vs Computer</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenScoreboard}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-800/80 px-5 py-3.5 text-sm sm:text-base font-bold text-amber-100 hover:border-amber-400/50 hover:bg-slate-800 transition-all cursor-pointer"
              >
                <Trophy className="w-5 h-5 text-amber-400" />
                <span>Scoreboard</span>
              </button>

              <button
                type="button"
                onClick={onOpenRules}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-800/80 px-5 py-3.5 text-sm sm:text-base font-bold text-slate-100 hover:border-amber-400/50 hover:bg-slate-800 transition-all cursor-pointer"
              >
                <BookOpen className="w-5 h-5 text-amber-300" />
                <span>Game Rules</span>
              </button>
            </div>

            {savedGame && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmClearOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-red-400 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Reset Saved Game Data</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Play on Mobile or Computer • 2+ Friends or Vs Computer • Unlimited rounds
        </p>
        <p className="mt-2 text-center text-xs font-semibold text-amber-300/80">
          Created by <span className="font-bold text-amber-300">Sreeraj</span>
        </p>
      </div>

      <ConfirmDialog
        isOpen={Boolean(pendingMode)}
        title="Start a Brand New Game?"
        message="You currently have an unfinished game in progress. Starting a new game will erase the current scores and round history."
        confirmLabel="Start New Game"
        cancelLabel="Keep Current Game"
        variant="danger"
        onConfirm={() => {
          const mode = pendingMode;
          setPendingMode(null);
          if (mode === 'computer') {
            onStartComputerGame();
          } else {
            onStartNewGame();
          }
        }}
        onCancel={() => setPendingMode(null)}
      />

      <ConfirmDialog
        isOpen={confirmClearOpen}
        title="Delete Saved Game Data?"
        message="This will permanently erase the saved scores, players, and round history from this device."
        confirmLabel="Delete Data"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={() => {
          setConfirmClearOpen(false);
          onClearSavedGame();
        }}
        onCancel={() => setConfirmClearOpen(false)}
      />
    </div>
  );
}
