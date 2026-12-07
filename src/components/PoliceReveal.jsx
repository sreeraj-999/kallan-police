import { Siren, ArrowRight, BadgeCheck } from 'lucide-react';
import CharacterCard from './CharacterCard.jsx';

export default function PoliceReveal({
  roundNumber,
  policePlayer,
  policeRevealed,
  onRevealPolice,
  onContinueToInvestigation,
}) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:py-12 text-center">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-blue-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-blue-300">
        <Siren className="w-3.5 h-3.5" />
        Round {roundNumber} • Police Duty
      </span>

      {!policeRevealed ? (
        <div className="mt-6 rounded-3xl border border-blue-500/30 bg-slate-900/80 p-8 sm:p-10 shadow-2xl animate-pop-in">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-blue-400/40 bg-blue-500/15 text-blue-300 animate-siren">
            <BadgeCheck className="w-10 h-10" />
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-amber-50 tracking-wide">
            Time to Summon the Law
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-md mx-auto">
            Every player knows their secret identity. Gather around and reveal who holds the Police badge this round!
          </p>

          <button
            type="button"
            onClick={onRevealPolice}
            className="mt-8 w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600 px-8 py-4 text-base sm:text-lg font-extrabold tracking-wide text-white shadow-xl shadow-blue-600/35 hover:from-blue-400 hover:to-indigo-500 hover:scale-[1.02] transition-all cursor-pointer animate-siren"
          >
            <Siren className="w-5 h-5" />
            <span>REVEAL POLICE</span>
          </button>
        </div>
      ) : (
        <div className="mt-6 animate-pop-in">
          <div className="mb-6 rounded-2xl border border-blue-400/40 bg-gradient-to-r from-blue-950/70 via-indigo-950/70 to-blue-950/70 p-5 shadow-lg animate-siren">
            <h1 className="font-display text-2xl sm:text-3xl font-black tracking-wide text-blue-200">
              POLICE, IT&apos;S YOUR TURN!
            </h1>
            <p className="mt-1 text-base sm:text-lg font-bold text-amber-300">
              Find the Kallan!
            </p>
          </div>

          <div className="mx-auto max-w-sm">
            <CharacterCard
              characterId="POLICE"
              playerName={policePlayer?.name || 'Unknown'}
              highlight
            />
          </div>

          <p className="mt-5 text-sm text-slate-300">
            {policePlayer?.isBot ? (
              <>
                Computer player <strong className="text-blue-300">{policePlayer?.name}</strong> holds the Police badge this round!
              </>
            ) : (
              <>
                Hand the device to <strong className="text-amber-300">{policePlayer?.name}</strong> to begin the investigation.
              </>
            )}
          </p>

          <button
            type="button"
            onClick={onContinueToInvestigation}
            className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 px-8 py-4 text-base font-extrabold text-slate-950 shadow-xl shadow-amber-500/25 hover:from-amber-300 hover:to-yellow-400 transition-all cursor-pointer"
          >
            <span>
              {policePlayer?.isBot
                ? 'Let Computer Investigate'
                : 'Continue to Investigation'}
            </span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
