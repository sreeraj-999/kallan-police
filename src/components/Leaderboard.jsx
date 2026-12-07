import { useState } from 'react';
import { Crown, ChevronDown, ChevronUp, Award } from 'lucide-react';
import { CHARACTERS } from '../utils/characterDistribution.js';
import { getSortedLeaderboard } from '../utils/scoreCalculator.js';
import { CharacterIcon } from './CharacterArtwork.jsx';

export default function Leaderboard({ players, showHistoryDetails = true }) {
  const [expandedPlayerId, setExpandedPlayerId] = useState(null);
  const rankedPlayers = getSortedLeaderboard(players);

  if (rankedPlayers.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center text-slate-400">
        No players registered yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {rankedPlayers.map((player) => {
        const isFirst = player.rank === 1;
        const isExpanded = expandedPlayerId === player.id;
        const hasHistory = player.scoreHistory && player.scoreHistory.length > 0;

        return (
          <div
            key={player.id}
            className={`overflow-hidden rounded-2xl border transition-all ${
              isFirst
                ? 'border-amber-400/60 bg-gradient-to-r from-amber-500/15 via-slate-900/90 to-amber-500/10 shadow-lg shadow-amber-500/10'
                : 'border-slate-800 bg-slate-900/75 hover:border-slate-700'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
              {/* Rank & Name */}
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-base font-black ${
                    player.rank === 1
                      ? 'bg-gradient-to-br from-amber-300 to-amber-500 text-slate-950 shadow-md shadow-amber-500/30'
                      : player.rank === 2
                      ? 'bg-slate-300 text-slate-950'
                      : player.rank === 3
                      ? 'bg-amber-700 text-amber-50'
                      : 'border border-slate-700 bg-slate-800 text-slate-300'
                  }`}
                >
                  {player.rank === 1 ? <Crown className="w-5 h-5" /> : `#${player.rank}`}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-base sm:text-lg font-bold text-amber-50">
                      {player.name}
                    </span>
                    {isFirst && player.score > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 border border-amber-400/40 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                        <Award className="w-3 h-3" />
                        Leader
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400">
                    Rank #{player.rank} • {player.roundsPlayed}{' '}
                    {player.roundsPlayed === 1 ? 'round' : 'rounds'} played
                  </p>
                </div>
              </div>

              {/* Points & Expand */}
              <div className="flex items-center gap-3 sm:gap-4 ml-auto">
                {player.roundsPlayed > 0 && (
                  <div className="text-right hidden xs:block sm:block">
                    <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                      Last Round
                    </span>
                    <span className="text-xs font-bold text-emerald-300">
                      +{player.lastRoundPoints.toLocaleString()} pts
                    </span>
                  </div>
                )}

                <div className="text-right">
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                    Total Score
                  </span>
                  <span
                    className={`font-display text-lg sm:text-xl font-black ${
                      isFirst ? 'text-amber-300' : 'text-amber-50'
                    }`}
                  >
                    {player.score.toLocaleString()}{' '}
                    <span className="text-xs font-sans font-semibold text-slate-400">pts</span>
                  </span>
                </div>

                {showHistoryDetails && hasHistory && (
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedPlayerId(isExpanded ? null : player.id)
                    }
                    className="rounded-xl border border-slate-700 bg-slate-800/80 p-2 text-slate-300 hover:border-amber-400/40 hover:text-amber-200 transition-colors cursor-pointer"
                    aria-label={`Toggle score history for ${player.name}`}
                  >
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Expandable Per-Player Score History */}
            {showHistoryDetails && isExpanded && hasHistory && (
              <div className="border-t border-slate-800/90 bg-slate-950/60 px-4 py-3 sm:px-5">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Score History
                </p>
                <div className="flex flex-wrap gap-2">
                  {player.scoreHistory.map((item) => {
                    const char = CHARACTERS[item.characterId];
                    return (
                      <div
                        key={item.round}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs"
                      >
                        <span className="font-bold text-slate-400">R{item.round}:</span>
                        <span className="text-amber-300">
                          <CharacterIcon characterId={item.characterId} className="w-3.5 h-3.5" />
                        </span>
                        <span className="font-semibold text-slate-200">
                          {char?.name || item.characterId}
                        </span>
                        <span className="font-bold text-emerald-400">
                          +{item.points}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
