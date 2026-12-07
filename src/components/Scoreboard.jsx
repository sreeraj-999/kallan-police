import { useState } from 'react';
import { Trophy, History, Layers } from 'lucide-react';
import Leaderboard from './Leaderboard.jsx';
import RoundHistory from './RoundHistory.jsx';

export default function Scoreboard({
  players,
  roundNumber,
  roundHistory,
  currentRoundPointsTotal,
}) {
  const [activeTab, setActiveTab] = useState('leaderboard');

  return (
    <div>
      {/* Summary Strip */}
      <div className="mb-6 grid grid-cols-3 gap-2.5 sm:gap-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-3.5 sm:p-4 text-center">
          <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Current Round
          </span>
          <span className="mt-1 block font-display text-xl sm:text-2xl font-black text-amber-300">
            {roundNumber}
          </span>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-3.5 sm:p-4 text-center">
          <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Completed Rounds
          </span>
          <span className="mt-1 block font-display text-xl sm:text-2xl font-black text-amber-50">
            {roundHistory.length}
          </span>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-3.5 sm:p-4 text-center">
          <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Round Points Pool
          </span>
          <span className="mt-1 block font-display text-xl sm:text-2xl font-black text-emerald-300">
            {currentRoundPointsTotal.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-5 flex rounded-2xl border border-slate-800 bg-slate-900/80 p-1">
        <button
          type="button"
          onClick={() => setActiveTab('leaderboard')}
          className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'leaderboard'
              ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 shadow-md'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>Leaderboard</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('history')}
          className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'history'
              ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 shadow-md'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <History className="w-4 h-4" />
          <span>Round History ({roundHistory.length})</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'leaderboard' ? (
        <div>
          <div className="mb-3 flex items-center justify-between text-xs text-slate-400 px-1">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              Tap any player&apos;s arrow to inspect their round-by-round score history
            </span>
          </div>
          <Leaderboard players={players} showHistoryDetails />
        </div>
      ) : (
        <RoundHistory roundHistory={roundHistory} />
      )}
    </div>
  );
}
