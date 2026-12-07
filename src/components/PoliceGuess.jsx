import { useEffect, useRef, useState } from 'react';
import { Search, CheckCircle2, ShieldAlert, Cpu } from 'lucide-react';
import PlayerCard from './PlayerCard.jsx';
import ConfirmDialog from './ConfirmDialog.jsx';
import { chooseComputerSuspect } from '../utils/gameLogic.js';

export default function PoliceGuess({
  roundNumber,
  players,
  policePlayer,
  onSubmitGuess,
}) {
  const [selectedSuspectId, setSelectedSuspectId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const autoSubmittedRef = useRef(false);

  const isBotPolice = Boolean(policePlayer?.isBot);
  const selectedSuspect = players.find((p) => p.id === selectedSuspectId) || null;

  useEffect(() => {
    if (!isBotPolice || !policePlayer) return undefined;
    autoSubmittedRef.current = false;

    const timer = setTimeout(() => {
      if (autoSubmittedRef.current) return;
      autoSubmittedRef.current = true;
      const suspectId = chooseComputerSuspect(players, policePlayer.id);
      onSubmitGuess(suspectId);
    }, 1500);

    return () => clearTimeout(timer);
  }, [isBotPolice, policePlayer, players, onSubmitGuess]);

  const handleInstantComputerGuess = () => {
    if (!policePlayer || autoSubmittedRef.current) return;
    autoSubmittedRef.current = true;
    const suspectId = chooseComputerSuspect(players, policePlayer.id);
    onSubmitGuess(suspectId);
  };

  const handleConfirmClick = () => {
    if (!selectedSuspect || selectedSuspect.id === policePlayer?.id) return;
    setShowConfirm(true);
  };

  const handleFinalSubmit = () => {
    if (!selectedSuspect) return;
    setShowConfirm(false);
    onSubmitGuess(selectedSuspect.id);
  };

  if (isBotPolice) {
    return (
      <div className="mx-auto max-w-xl px-4 py-10 sm:py-16 text-center">
        <div className="rounded-3xl border border-blue-500/35 bg-slate-900/85 p-8 sm:p-10 shadow-2xl animate-pop-in">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-blue-400/50 bg-blue-500/15 text-blue-300 animate-siren">
            <Cpu className="w-10 h-10" />
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-blue-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-blue-300">
            <Search className="w-3.5 h-3.5" />
            Round {roundNumber} • Computer Police
          </span>

          <h1 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-amber-50">
            {policePlayer.name} is Investigating...
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300">
            The Computer Police is scanning all players to accuse a suspect!
          </p>

          <button
            type="button"
            onClick={handleInstantComputerGuess}
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg hover:from-amber-300 hover:to-yellow-400 cursor-pointer"
          >
            <span>Reveal Computer&apos;s Guess Now</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="text-center mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-blue-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-blue-300">
          <Search className="w-3.5 h-3.5" />
          Round {roundNumber} • Police Investigation
        </span>
        <h1 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold text-amber-50">
          Who is the Kallan?
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300">
          Officer <strong className="text-blue-300">{policePlayer?.name}</strong>, study everyone&apos;s expressions and select one suspect.
        </p>
      </div>

      <div className="mb-6 flex items-center justify-center gap-2 rounded-xl border border-blue-500/25 bg-blue-950/30 px-4 py-2.5 text-xs sm:text-sm text-blue-200">
        <ShieldAlert className="w-4 h-4 shrink-0 text-blue-400" />
        <span>Select exactly one suspect. You cannot select yourself.</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
        {players.map((player) => {
          const isPolice = player.id === policePlayer?.id;
          return (
            <PlayerCard
              key={player.id}
              playerName={player.name}
              isBot={Boolean(player.isBot)}
              mode="suspect"
              isPolice={isPolice}
              isSelected={selectedSuspectId === player.id}
              onClick={() => {
                if (!isPolice) {
                  setSelectedSuspectId(player.id);
                }
              }}
            />
          );
        })}
      </div>

      <div className="mt-8 flex flex-col items-center">
        <button
          type="button"
          disabled={!selectedSuspect}
          onClick={handleConfirmClick}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl px-8 py-4 text-base font-extrabold tracking-wide transition-all ${
            selectedSuspect
              ? 'cursor-pointer bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 text-slate-950 shadow-xl shadow-amber-500/25 hover:scale-[1.02]'
              : 'cursor-not-allowed border border-slate-700 bg-slate-800/60 text-slate-500'
          }`}
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>
            {selectedSuspect
              ? `Confirm Guess: ${selectedSuspect.name}`
              : 'Select a Suspect to Confirm'}
          </span>
        </button>
      </div>

      <ConfirmDialog
        isOpen={showConfirm}
        title="Confirm Your Accusation"
        message={`Officer ${policePlayer?.name}, are you sure you want to accuse "${selectedSuspect?.name}" of being the Kallan? All roles will be revealed immediately.`}
        confirmLabel="Yes, Accuse Player"
        cancelLabel="Reconsider"
        onConfirm={handleFinalSubmit}
        onCancel={() => setShowConfirm(false)}
      />
    </div>
  );
}
