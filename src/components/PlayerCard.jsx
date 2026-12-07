import { Lock, Eye, CheckCircle2, ShieldAlert, UserCheck, Cpu } from 'lucide-react';

export default function PlayerCard({
  playerName,
  isBot = false,
  isViewed = false,
  isDisabled = false,
  isSelected = false,
  isPolice = false,
  mode = 'reveal', // 'reveal' | 'suspect'
  onClick,
}) {
  if (mode === 'suspect') {
    return (
      <button
        type="button"
        disabled={isDisabled || isPolice}
        onClick={onClick}
        className={`group relative flex min-h-[112px] flex-col items-center justify-between rounded-2xl border-2 p-4 sm:p-5 text-center transition-all duration-200 ${
          isPolice
            ? 'cursor-not-allowed border-blue-500/30 bg-blue-950/35 opacity-65'
            : isSelected
            ? 'cursor-pointer border-amber-400 bg-gradient-to-b from-amber-500/20 to-amber-900/30 shadow-xl shadow-amber-500/20 scale-[1.02] ring-2 ring-amber-400/50'
            : 'cursor-pointer border-slate-700/80 bg-slate-900/80 hover:border-amber-400/60 hover:bg-slate-800/90 hover:-translate-y-0.5'
        }`}
      >
        <div className="flex w-full items-center justify-between mb-3">
          <span
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
              isPolice
                ? 'bg-blue-500/20 text-blue-300'
                : isSelected
                ? 'bg-amber-400 text-slate-950'
                : 'bg-slate-800 text-slate-300 group-hover:bg-amber-500/20 group-hover:text-amber-300'
            }`}
          >
            {isPolice ? (
              <ShieldAlert className="w-4 h-4" />
            ) : isSelected ? (
              <UserCheck className="w-4 h-4" />
            ) : isBot ? (
              <Cpu className="w-4 h-4" />
            ) : (
              playerName.charAt(0).toUpperCase()
            )}
          </span>

          {isPolice && (
            <span className="rounded-full border border-blue-400/40 bg-blue-500/20 px-2.5 py-0.5 text-[11px] font-bold text-blue-200">
              Police (You)
            </span>
          )}
          {!isPolice && isSelected && (
            <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-950">
              Suspect
            </span>
          )}
          {!isPolice && !isSelected && isBot && (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-300">
              <Cpu className="w-3 h-3 text-sky-400" />
              CPU
            </span>
          )}
        </div>

        <p className="w-full truncate text-base sm:text-lg font-bold text-amber-50">
          {playerName}
        </p>

        <p className="mt-1.5 text-xs font-medium text-slate-400">
          {isPolice
            ? 'Cannot select yourself'
            : isSelected
            ? 'Selected as Kallan'
            : 'Tap to select suspect'}
        </p>
      </button>
    );
  }

  // mode === 'reveal' (face-down playing card)
  return (
    <button
      type="button"
      disabled={isViewed || isDisabled}
      onClick={onClick}
      className={`group relative flex min-h-[148px] sm:min-h-[164px] flex-col items-center justify-between rounded-2xl border-2 p-4 text-center transition-all duration-200 overflow-hidden ${
        isViewed
          ? 'cursor-default border-emerald-500/35 bg-emerald-950/25 opacity-80'
          : 'cursor-pointer card-back-pattern border-amber-500/50 hover:border-amber-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/15 active:scale-[0.98]'
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-2 rounded-xl border ${
          isViewed ? 'border-emerald-500/20' : 'border-amber-400/25'
        }`}
      />

      <div className="relative z-10 flex w-full items-center justify-end">
        {isBot ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-bold text-sky-300">
            <Cpu className="w-3.5 h-3.5" />
            CPU
          </span>
        ) : isViewed ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Viewed
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
            <Eye className="w-3.5 h-3.5" />
            Tap
          </span>
        )}
      </div>

      <div className="relative z-10 my-2 flex flex-col items-center">
        <div
          className={`mb-2 flex h-11 w-11 items-center justify-center rounded-full border ${
            isBot
              ? 'border-sky-400/35 bg-sky-500/15 text-sky-300'
              : isViewed
              ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
              : 'border-amber-400/40 bg-amber-500/15 text-amber-300 group-hover:scale-110 transition-transform'
          }`}
        >
          {isBot ? (
            <Cpu className="w-5 h-5" />
          ) : isViewed ? (
            <Lock className="w-5 h-5" />
          ) : (
            <Eye className="w-5 h-5" />
          )}
        </div>
        <h3 className="max-w-[140px] truncate text-base sm:text-lg font-extrabold tracking-wide text-amber-50">
          {playerName}
        </h3>
      </div>

      <p
        className={`relative z-10 text-[11px] font-semibold uppercase tracking-wider ${
          isBot
            ? 'text-sky-300/85'
            : isViewed
            ? 'text-emerald-300/80'
            : 'text-amber-300/80'
        }`}
      >
        {isBot ? 'Computer Ready' : isViewed ? 'Card Secured' : 'Reveal Character'}
      </p>
    </button>
  );
}
