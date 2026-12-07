import { CHARACTERS } from '../utils/characterDistribution.js';
import { CharacterArtwork, CharacterIcon } from './CharacterArtwork.jsx';

export default function CharacterCard({
  characterId,
  playerName,
  badgeText,
  pointsOverride,
  compact = false,
  highlight = false,
}) {
  const char = CHARACTERS[characterId];
  if (!char) return null;

  const displayPoints =
    typeof pointsOverride === 'number' ? pointsOverride : char.points;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 bg-gradient-to-br ${char.theme.cardBg} ${char.theme.border} ${
        highlight ? `ring-4 ${char.theme.ring}` : ''
      } shadow-xl ${char.theme.glow} text-slate-900`}
    >
      {/* Top ornamental bar */}
      <div className={`h-2 w-full bg-gradient-to-r ${char.theme.gradient}`} />

      {/* Corner card suit pips */}
      <div className="flex items-center justify-between px-4 pt-3">
        <div className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${char.theme.badgeBg}`}>
          <CharacterIcon characterId={characterId} className="w-3.5 h-3.5" />
          <span>{displayPoints.toLocaleString()} pts</span>
        </div>
        {badgeText && (
          <span className="rounded-full bg-red-600 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
            {badgeText}
          </span>
        )}
      </div>

      <div className={`flex flex-col items-center text-center ${compact ? 'px-4 pb-4 pt-2' : 'px-6 pb-6 pt-3'}`}>
        <CharacterArtwork characterId={characterId} size={compact ? 'sm' : 'lg'} />

        <h3 className={`mt-2 font-display font-black tracking-wide uppercase ${compact ? 'text-lg' : 'text-2xl sm:text-3xl'} text-slate-900`}>
          {char.name}
        </h3>
        <p className={`font-malayalam font-semibold ${compact ? 'text-xs' : 'text-sm'} ${char.theme.accentText}`}>
          {char.malayalam}
        </p>

        {playerName && (
          <div className={`mt-3 w-full rounded-xl bg-slate-900/90 px-3 ${compact ? 'py-1.5' : 'py-2'} text-center`}>
            <span className="text-[10px] uppercase tracking-widest text-amber-300/75 block">
              Player
            </span>
            <span className={`font-bold text-amber-50 truncate block ${compact ? 'text-sm' : 'text-base'}`}>
              {playerName}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
