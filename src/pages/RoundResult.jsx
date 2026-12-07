import { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  Trophy,
  Flag,
  Sparkles,
} from 'lucide-react';
import CharacterCard from '../components/CharacterCard.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import { calculateRoundPoints, findPlayerByCharacter } from '../utils/scoreCalculator.js';

export default function RoundResult({
  gameState,
  onNextRound,
  onViewScoreboard,
  onEndGame,
}) {
  const [confirmEndOpen, setConfirmEndOpen] = useState(false);

  const { roundNumber, players, assignments, selectedSuspectId, currentRoundResult } =
    gameState;

  const kallanPlayerId =
    currentRoundResult?.kallanPlayerId ||
    findPlayerByCharacter(assignments, 'KALLAN');
  const policePlayerId =
    currentRoundResult?.policePlayerId ||
    findPlayerByCharacter(assignments, 'POLICE');
  const isCorrectGuess = selectedSuspectId === kallanPlayerId;

  const policePlayer = players.find((p) => p.id === policePlayerId);
  const suspectPlayer = players.find((p) => p.id === selectedSuspectId);
  const kallanPlayer = players.find((p) => p.id === kallanPlayerId);
  const pointsByPlayer =
    currentRoundResult?.pointsByPlayer ||
    calculateRoundPoints(assignments, isCorrectGuess);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
      {/* Outcome Hero Banner */}
      <div
        className={`relative overflow-hidden rounded-3xl border-2 p-6 sm:p-8 text-center shadow-2xl animate-pop-in ${
          isCorrectGuess
            ? 'border-emerald-400/60 bg-gradient-to-br from-emerald-950/90 via-slate-900 to-amber-950/50'
            : 'border-red-500/60 bg-gradient-to-br from-red-950/85 via-slate-900 to-zinc-950'
        }`}
      >
        {isCorrectGuess && (
          <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-around opacity-75">
            <span className="confetti-dot h-2.5 w-2.5 rounded-full bg-amber-300" />
            <span className="confetti-dot h-2.5 w-2.5 rounded-full bg-emerald-400" style={{ animationDelay: '0.4s' }} />
            <span className="confetti-dot h-2.5 w-2.5 rounded-full bg-yellow-400" style={{ animationDelay: '0.8s' }} />
            <span className="confetti-dot h-2.5 w-2.5 rounded-full bg-sky-400" style={{ animationDelay: '1.2s' }} />
          </div>
        )}

        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/15 bg-black/30">
          {isCorrectGuess ? (
            <CheckCircle2 className="w-9 h-9 text-emerald-400" />
          ) : (
            <XCircle className="w-9 h-9 text-red-400" />
          )}
        </div>

        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-0.5 text-xs font-bold uppercase tracking-widest text-amber-200">
          <Sparkles className="w-3.5 h-3.5" />
          Round {roundNumber} Result
        </span>

        <h1
          className={`mt-3 font-display text-2xl sm:text-4xl font-black tracking-wide ${
            isCorrectGuess ? 'text-emerald-300' : 'text-red-300'
          }`}
        >
          {isCorrectGuess
            ? 'CORRECT GUESS! THE KALLAN HAS BEEN CAUGHT!'
            : 'WRONG GUESS! THE KALLAN ESCAPED!'}
        </h1>

        <p
          className={`mt-2 text-xs sm:text-sm font-bold ${
            isCorrectGuess ? 'text-emerald-200' : 'text-amber-300'
          }`}
        >
          {isCorrectGuess
            ? 'Police keeps 100 points! Kallan gets 0 points.'
            : "Wrong guess! The Police's 100 points go to the Kallan!"}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-200">
          <span>
            Police: <strong className="text-blue-300">{policePlayer?.name}</strong>
          </span>
          <span>
            Accused: <strong className="text-amber-300">{suspectPlayer?.name}</strong>
          </span>
          <span>
            Actual Kallan: <strong className="text-red-300">{kallanPlayer?.name}</strong>
          </span>
        </div>
      </div>

      {/* All Revealed Character Cards */}
      <div className="mt-8">
        <h2 className="mb-4 font-display text-lg sm:text-xl font-bold text-amber-200 text-center sm:text-left">
          All Characters &amp; Points Awarded
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {players.map((player) => {
            const characterId = assignments[player.id];
            const wasSelected = player.id === selectedSuspectId;
            return (
              <CharacterCard
                key={player.id}
                characterId={characterId}
                playerName={player.name}
                pointsOverride={pointsByPlayer[player.id]}
                badgeText={wasSelected ? "Police's Guess" : undefined}
                compact
                highlight={wasSelected || characterId === 'KALLAN'}
              />
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <button
          type="button"
          onClick={onNextRound}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 px-6 py-4 text-base font-extrabold text-slate-950 shadow-xl shadow-amber-500/25 hover:from-amber-300 hover:to-yellow-400 cursor-pointer"
        >
          <span>Next Round</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={onViewScoreboard}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-amber-500/35 bg-slate-800/90 px-6 py-4 text-base font-bold text-amber-100 hover:bg-slate-800 cursor-pointer"
        >
          <Trophy className="w-5 h-5 text-amber-400" />
          <span>View Scoreboard</span>
        </button>

        <button
          type="button"
          onClick={() => setConfirmEndOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-red-500/35 bg-red-950/40 px-6 py-4 text-base font-bold text-red-200 hover:bg-red-900/50 cursor-pointer"
        >
          <Flag className="w-5 h-5 text-red-400" />
          <span>End Game</span>
        </button>
      </div>

      <ConfirmDialog
        isOpen={confirmEndOpen}
        title="End the Game Now?"
        message={`Are you sure you want to conclude the game after ${roundNumber} ${
          roundNumber === 1 ? 'round' : 'rounds'
        } and crown the final winner?`}
        confirmLabel="End Game & Show Winner"
        cancelLabel="Keep Playing"
        variant="danger"
        onConfirm={() => {
          setConfirmEndOpen(false);
          onEndGame();
        }}
        onCancel={() => setConfirmEndOpen(false)}
      />
    </div>
  );
}
