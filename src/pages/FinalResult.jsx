import { useState } from 'react';
import { Crown, Trophy, RotateCcw, Home, Users, UserPlus, Sparkles } from 'lucide-react';
import Leaderboard from '../components/Leaderboard.jsx';
import RoundHistory from '../components/RoundHistory.jsx';
import { getSortedLeaderboard } from '../utils/scoreCalculator.js';

export default function FinalResult({
  gameState,
  onPlayAgainSamePlayers,
  onPlayAgainNewPlayers,
  onBackToHome,
}) {
  const [showPlayAgainChoice, setShowPlayAgainChoice] = useState(false);

  const ranked = getSortedLeaderboard(gameState.players);
  const topScore = ranked[0]?.score ?? 0;
  const winners = ranked.filter((p) => p.score === topScore);
  const totalRounds = gameState.roundHistory?.length || gameState.roundNumber;

  const winnerHeading =
    winners.length > 1
      ? winners.map((w) => w.name).join(' & ')
      : winners[0]?.name || 'Champion';

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
      {/* Winner Celebration Card */}
      <div className="relative overflow-hidden rounded-3xl border-2 border-amber-400/60 bg-gradient-to-br from-amber-950/60 via-slate-900 to-amber-900/30 p-7 sm:p-10 text-center shadow-2xl animate-pop-in">
        {/* Confetti accents */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-around opacity-85">
          <span className="confetti-dot h-3 w-3 rounded-full bg-amber-300" />
          <span className="confetti-dot h-2.5 w-2.5 rounded-full bg-rose-400" style={{ animationDelay: '0.3s' }} />
          <span className="confetti-dot h-3 w-3 rounded-full bg-emerald-400" style={{ animationDelay: '0.7s' }} />
          <span className="confetti-dot h-2.5 w-2.5 rounded-full bg-sky-400" style={{ animationDelay: '1.1s' }} />
          <span className="confetti-dot h-3 w-3 rounded-full bg-yellow-400" style={{ animationDelay: '1.4s' }} />
        </div>

        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border-2 border-amber-300/60 bg-gradient-to-br from-amber-300 to-amber-500 text-slate-950 shadow-xl shadow-amber-500/30 animate-float-slow">
          <Crown className="w-10 h-10" />
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-amber-300">
          <Sparkles className="w-3.5 h-3.5" />
          Grand Finale • {totalRounds} {totalRounds === 1 ? 'Round' : 'Rounds'} Played
        </span>

        <h1 className="mt-4 font-display text-3xl sm:text-5xl font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-300 to-amber-500">
          {winners.length > 1 ? 'Co-Champions!' : 'Overall Winner!'}
        </h1>

        <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-amber-50">
          {winnerHeading}
        </p>

        <p className="mt-1 inline-flex items-center gap-1.5 text-base font-bold text-amber-300">
          <Trophy className="w-4 h-4" />
          <span>{topScore.toLocaleString()} Total Points</span>
        </p>
      </div>

      {/* Final Leaderboard */}
      <div className="mt-8">
        <h2 className="mb-4 font-display text-xl font-bold text-amber-200">
          Final Standings
        </h2>
        <Leaderboard players={gameState.players} showHistoryDetails />
      </div>

      {/* Action Buttons */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => setShowPlayAgainChoice(true)}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 px-6 py-4 text-base font-extrabold text-slate-950 shadow-xl shadow-amber-500/25 hover:from-amber-300 hover:to-yellow-400 cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Play Again</span>
        </button>

        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-800/90 px-6 py-4 text-base font-bold text-slate-100 hover:border-amber-400/50 hover:bg-slate-800 cursor-pointer"
        >
          <Home className="w-5 h-5 text-amber-300" />
          <span>Back to Home</span>
        </button>
      </div>

      {/* Round History Summary */}
      {gameState.roundHistory && gameState.roundHistory.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 font-display text-xl font-bold text-amber-200">
            Match Round History
          </h2>
          <RoundHistory roundHistory={gameState.roundHistory} />
        </div>
      )}

      {/* Play Again Options Modal */}
      {showPlayAgainChoice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-pop-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl border border-amber-500/30 bg-[#0e1729] p-6 shadow-2xl">
            <h3 className="font-display text-xl font-bold text-amber-50">
              Start a Fresh Match
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              All scores will be reset to zero. Would you like to keep the same players or enter new names?
            </p>

            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setShowPlayAgainChoice(false);
                  onPlayAgainSamePlayers();
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg hover:from-amber-300 hover:to-yellow-400 cursor-pointer"
              >
                <Users className="w-4 h-4" />
                <span>Reuse Same Players ({gameState.players.length})</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowPlayAgainChoice(false);
                  onPlayAgainNewPlayers();
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-amber-500/40 bg-amber-500/10 px-5 py-3.5 text-sm font-bold text-amber-200 hover:bg-amber-500/20 cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Edit or Enter New Names</span>
              </button>

              <button
                type="button"
                onClick={() => setShowPlayAgainChoice(false)}
                className="w-full rounded-2xl border border-slate-700 bg-slate-800/80 px-5 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-800 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
