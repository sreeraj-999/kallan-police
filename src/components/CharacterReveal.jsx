import { useEffect, useState } from 'react';
import { ShieldCheck, ArrowRight, EyeOff, Users } from 'lucide-react';
import PlayerCard from './PlayerCard.jsx';
import CharacterCard from './CharacterCard.jsx';

export default function CharacterReveal({
  roundNumber,
  players,
  assignments,
  viewedPlayerIds,
  onMarkViewed,
  onProceedToPoliceReveal,
}) {
  const [activePlayerId, setActivePlayerId] = useState(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showPassBanner, setShowPassBanner] = useState(false);

  const allViewed = viewedPlayerIds.length === players.length;
  const hasBots = players.some((p) => p.isBot);
  const activePlayer = players.find((p) => p.id === activePlayerId) || null;
  const activeCharacterId = activePlayer ? assignments[activePlayer.id] : null;

  useEffect(() => {
    if (!activePlayerId) {
      setIsFlipped(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      setIsFlipped(true);
    }, 90);
    return () => clearTimeout(timer);
  }, [activePlayerId]);

  const handleCardSelect = (playerId) => {
    if (viewedPlayerIds.includes(playerId) || activePlayerId) return;
    setShowPassBanner(false);
    setActivePlayerId(playerId);
  };

  const handleContinueAfterReveal = () => {
    if (!activePlayerId) return;
    const viewedId = activePlayerId;
    setIsFlipped(false);
    setActivePlayerId(null);
    onMarkViewed(viewedId);
    setShowPassBanner(true);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      {/* Header */}
      <div className="text-center mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-amber-300">
          <Users className="w-3.5 h-3.5" />
          Round {roundNumber} • Private Reveal
        </span>
        <h1 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold tracking-wide text-amber-50">
          Claim Your Secret Card
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
          {hasBots
            ? 'Tap your name card to privately view your character. Computer players keep their roles hidden.'
            : 'Each player must privately tap their own name card, memorize their character, and pass the device along.'}
        </p>
      </div>

      {/* Progress indicator */}
      <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
        <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-300 mb-2">
          <span>Cards Viewed</span>
          <span className="text-amber-300 font-bold">
            {viewedPlayerIds.length} / {players.length} Players
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${(viewedPlayerIds.length / players.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Pass-the-device banner after a player clicks Continue */}
      {showPassBanner && !allViewed && (
        <div className="mb-6 rounded-2xl border border-emerald-500/40 bg-emerald-950/40 p-4 sm:p-5 text-center animate-pop-in shadow-lg shadow-emerald-950/30">
          <div className="inline-flex items-center gap-2 text-emerald-300 font-bold text-base sm:text-lg">
            <ShieldCheck className="w-5 h-5" />
            <span>Your character has been revealed!</span>
          </div>
          <p className="mt-1 text-sm font-semibold text-amber-200">
            Pass the device to the next player.
          </p>
          <p className="mt-0.5 text-xs text-slate-300">
            Make sure nobody else sees your card.
          </p>
        </div>
      )}

      {/* Privacy reminder */}
      {!allViewed && !showPassBanner && (
        <div className="mb-6 flex items-center justify-center gap-2 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-2.5 text-xs sm:text-sm text-amber-200/90">
          <EyeOff className="w-4 h-4 shrink-0 text-amber-400" />
          <span>Only tap your own name card. Keep the screen hidden from other players!</span>
        </div>
      )}

      {/* Player Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
        {players.map((player) => (
          <PlayerCard
            key={player.id}
            playerName={player.name}
            isBot={Boolean(player.isBot)}
            mode="reveal"
            isViewed={viewedPlayerIds.includes(player.id)}
            isDisabled={Boolean(activePlayerId)}
            onClick={() => handleCardSelect(player.id)}
          />
        ))}
      </div>

      {/* Next stage button when all viewed */}
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          disabled={!allViewed}
          onClick={onProceedToPoliceReveal}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-4 text-sm sm:text-base font-extrabold tracking-wide transition-all ${
            allViewed
              ? 'cursor-pointer bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 text-slate-950 shadow-xl shadow-amber-500/25 hover:scale-[1.02] animate-pulse-gold'
              : 'cursor-not-allowed border border-slate-700 bg-slate-800/60 text-slate-500'
          }`}
        >
          <span>EVERYONE HAS SEEN THEIR CARD – REVEAL POLICE</span>
          <ArrowRight className="w-5 h-5 shrink-0" />
        </button>
      </div>

      {/* Private Reveal Flip Modal */}
      {activePlayer && activeCharacterId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm flex flex-col items-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-amber-300">
              Private Card • {activePlayer.name}
            </p>

            {/* 3D Flip Container */}
            <div className="perspective-1200 w-full">
              <div
                className={`relative w-full transition-transform duration-700 transform-style-3d ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
                style={{ minHeight: '320px' }}
              >
                {/* Card Back */}
                <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-amber-400/60 card-back-pattern p-6 shadow-2xl">
                  <div className="h-16 w-16 rounded-full border-2 border-amber-400/50 bg-amber-500/15 flex items-center justify-center mb-4">
                    <EyeOff className="w-8 h-8 text-amber-300" />
                  </div>
                  <p className="font-display text-xl font-bold text-amber-100">
                    {activePlayer.name}
                  </p>
                  <p className="mt-1 text-xs text-amber-300/80 uppercase tracking-widest">
                    Revealing your role...
                  </p>
                </div>

                {/* Card Front (Revealed Character) */}
                <div className="backface-hidden rotate-y-180 w-full">
                  <CharacterCard
                    characterId={activeCharacterId}
                    playerName={activePlayer.name}
                    highlight
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleContinueAfterReveal}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 px-6 py-4 text-base font-extrabold text-slate-950 shadow-xl shadow-amber-500/25 hover:from-amber-300 hover:to-yellow-400 transition-all cursor-pointer"
            >
              <span>Continue &amp; Hide Card</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="mt-2.5 text-center text-xs text-slate-400">
              Tap Continue to hide your role before passing the device.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
