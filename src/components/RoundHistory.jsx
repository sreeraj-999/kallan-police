import { CheckCircle2, XCircle, History, Search } from 'lucide-react';
import { CHARACTERS } from '../utils/characterDistribution.js';
import { CharacterIcon } from './CharacterArtwork.jsx';

export default function RoundHistory({ roundHistory }) {
  if (!roundHistory || roundHistory.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center">
        <History className="mx-auto mb-2 h-8 w-8 text-slate-500" />
        <p className="text-sm font-semibold text-slate-300">No completed rounds yet.</p>
        <p className="mt-1 text-xs text-slate-400">
          Complete your first round to see full character and investigation logs here.
        </p>
      </div>
    );
  }

  const ordered = [...roundHistory].reverse();

  return (
    <div className="space-y-4">
      {ordered.map((round) => {
        const policeEntry = round.playerBreakdown.find(
          (p) => p.playerId === round.policePlayerId
        );
        const suspectEntry = round.playerBreakdown.find(
          (p) => p.playerId === round.suspectPlayerId
        );
        const kallanEntry = round.playerBreakdown.find(
          (p) => p.playerId === round.kallanPlayerId
        );

        return (
          <div
            key={round.roundNumber}
            className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 shadow-lg"
          >
            {/* Round Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-950/60 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 font-display text-xs font-extrabold text-amber-300">
                  ROUND {round.roundNumber}
                </span>
                <span className="text-xs sm:text-sm text-slate-300">
                  Police: <strong className="text-blue-300">{policeEntry?.playerName}</strong>
                </span>
              </div>

              <div
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  round.isCorrectGuess
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                    : 'bg-red-500/15 text-red-300 border border-red-500/30'
                }`}
              >
                {round.isCorrectGuess ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Kallan Caught</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Kallan Escaped</span>
                  </>
                )}
              </div>
            </div>

            {/* Investigation Summary */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-slate-800/60 px-4 py-2.5 text-xs text-slate-300 sm:px-5">
              <span className="inline-flex items-center gap-1.5">
                <Search className="w-3.5 h-3.5 text-amber-400" />
                Suspect Accused:{' '}
                <strong className="text-amber-200">{suspectEntry?.playerName}</strong>
              </span>
              <span>
                Actual Kallan:{' '}
                <strong className="text-red-300">{kallanEntry?.playerName}</strong>
              </span>
            </div>

            {/* Player Breakdown Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 p-4 sm:p-5">
              {round.playerBreakdown.map((item) => {
                const char = CHARACTERS[item.characterId];
                return (
                  <div
                    key={item.playerId}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs ${
                      item.wasSuspected
                        ? 'border-amber-400/40 bg-amber-500/10'
                        : 'border-slate-800 bg-slate-950/50'
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate font-bold text-slate-100">
                          {item.playerName}
                        </span>
                        {item.wasSuspected && (
                          <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                            Accused
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 flex items-center gap-1 text-slate-400">
                        <CharacterIcon characterId={item.characterId} className="w-3 h-3 text-amber-300" />
                        <span>{char?.name || item.characterId}</span>
                      </div>
                    </div>

                    <span className="shrink-0 font-bold text-emerald-300">
                      +{item.pointsEarned}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
