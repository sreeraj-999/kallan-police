import { ArrowLeft, Trophy, Play } from 'lucide-react';
import Scoreboard from '../components/Scoreboard.jsx';
import { calculateRoundPoints } from '../utils/scoreCalculator.js';

export default function ScoreboardPage({
  gameState,
  onBack,
  onStartNewGame,
}) {
  const hasGame = Boolean(gameState && Array.isArray(gameState.players) && gameState.players.length > 0);

  const currentRoundPointsTotal = hasGame
    ? Object.values(
        gameState.currentRoundResult?.pointsByPlayer ||
          calculateRoundPoints(gameState.assignments || {})
      ).reduce((sum, val) => sum + val, 0)
    : 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
            Live Standings
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-amber-50">
            Scoreboard &amp; History
          </h1>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/90 px-4 py-2.5 text-sm font-bold text-slate-100 hover:border-amber-400/50 hover:bg-slate-800 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      </div>

      {!hasGame ? (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/75 p-10 text-center shadow-xl">
          <Trophy className="mx-auto mb-3 h-12 w-12 text-amber-400/70" />
          <h2 className="font-display text-xl font-bold text-amber-50">
            No Active Match Yet
          </h2>
          <p className="mt-2 text-sm text-slate-400 max-w-md mx-auto">
            Start a new game with at least 4 players to track live scores, rankings, and round-by-round history.
          </p>
          <button
            type="button"
            onClick={onStartNewGame}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg hover:from-amber-300 hover:to-yellow-400 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Start New Game</span>
          </button>
        </div>
      ) : (
        <Scoreboard
          players={gameState.players}
          roundNumber={gameState.roundNumber}
          roundHistory={gameState.roundHistory || []}
          currentRoundPointsTotal={currentRoundPointsTotal}
        />
      )}
    </div>
  );
}
