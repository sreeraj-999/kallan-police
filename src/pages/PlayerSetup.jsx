import { useState } from 'react';
import {
  Users,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Play,
  Eraser,
  Cpu,
  User,
} from 'lucide-react';
import { MIN_PLAYERS } from '../utils/characterDistribution.js';
import {
  MIN_HUMAN_PLAYERS,
  fillMissingWithComputer,
  validatePlayerCount,
  validatePlayerNames,
} from '../utils/gameLogic.js';

const FRIENDS_PRESETS = [2, 3, 4, 5, 6, 8, 10, 12];
const COMPUTER_PRESETS = [4, 5, 6, 8, 10, 12];

function buildInitialEntries(mode, initialPlayers) {
  if (Array.isArray(initialPlayers) && initialPlayers.length > 0) {
    if (mode === 'friends') {
      const humans = initialPlayers
        .filter((p) => (typeof p === 'string' ? true : !p.isBot))
        .map((p) => ({ name: typeof p === 'string' ? p : p.name ?? '', isBot: false }));
      if (humans.length >= MIN_HUMAN_PLAYERS) {
        return humans;
      }
    } else if (initialPlayers.length >= MIN_PLAYERS) {
      return initialPlayers.map((p) =>
        typeof p === 'string'
          ? { name: p, isBot: false }
          : { name: p.name ?? '', isBot: Boolean(p.isBot) }
      );
    }
  }
  if (mode === 'computer') {
    return Array.from({ length: MIN_PLAYERS }, (_, idx) =>
      idx === 0
        ? { name: '', isBot: false }
        : { name: `Computer ${idx}`, isBot: true }
    );
  }
  return Array.from({ length: MIN_PLAYERS }, () => ({ name: '', isBot: false }));
}

export default function PlayerSetup({
  initialMode = 'friends',
  initialPlayers = null,
  onStartGame,
  onCancel,
}) {
  const initialEntries = buildInitialEntries(initialMode, initialPlayers);
  const hasPrefilled =
    Array.isArray(initialPlayers) &&
    initialPlayers.length >= MIN_PLAYERS &&
    initialEntries.length >= (initialMode === 'friends' ? MIN_HUMAN_PLAYERS : MIN_PLAYERS);

  const [mode, setMode] = useState(initialMode);
  const [step, setStep] = useState(hasPrefilled ? 2 : 1);
  const [playerCount, setPlayerCount] = useState(initialEntries.length);
  const [countError, setCountError] = useState('');
  const [entries, setEntries] = useState(initialEntries);
  const [nameErrors, setNameErrors] = useState({});
  const [generalError, setGeneralError] = useState('');

  const minAllowedCount = mode === 'friends' ? MIN_HUMAN_PLAYERS : MIN_PLAYERS;
  const presets = mode === 'friends' ? FRIENDS_PRESETS : COMPUTER_PRESETS;

  const handleModeSwitch = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    const nextMin = nextMode === 'friends' ? MIN_HUMAN_PLAYERS : MIN_PLAYERS;
    const count = Math.max(nextMin, Number(playerCount) || nextMin);
    setPlayerCount(count);
    setCountError('');

    if (nextMode === 'computer') {
      setEntries((prev) =>
        Array.from({ length: count }, (_, idx) => {
          if (idx === 0) {
            return { name: prev[0]?.isBot ? '' : prev[0]?.name || '', isBot: false };
          }
          return { name: `Computer ${idx}`, isBot: true };
        })
      );
    } else {
      setEntries((prev) =>
        Array.from({ length: count }, (_, idx) => ({
          name: prev[idx]?.isBot ? '' : prev[idx]?.name || '',
          isBot: false,
        }))
      );
    }
    setNameErrors({});
    setGeneralError('');
  };

  const syncEntriesToCount = (nextCount) => {
    setEntries((prev) => {
      if (nextCount > prev.length) {
        const added = Array.from(
          { length: nextCount - prev.length },
          (_, offset) => {
            const idx = prev.length + offset;
            return mode === 'computer'
              ? { name: `Computer ${idx}`, isBot: true }
              : { name: '', isBot: false };
          }
        );
        return [...prev, ...added];
      }
      return prev.slice(0, nextCount);
    });
  };

  const handleCountChange = (value) => {
    if (value === '') {
      setPlayerCount('');
      setCountError(`Minimum ${minAllowedCount} players are required.`);
      return;
    }
    const parsed = parseInt(value, 10);
    if (Number.isNaN(parsed)) return;
    setPlayerCount(parsed);
    const check = validatePlayerCount(parsed, minAllowedCount);
    setCountError(check.valid ? '' : check.error);
  };

  const handleStep1Continue = () => {
    const check = validatePlayerCount(playerCount, minAllowedCount);
    if (!check.valid) {
      setCountError(check.error);
      return;
    }
    syncEntriesToCount(Number(playerCount));
    setNameErrors({});
    setGeneralError('');
    setStep(2);
  };

  const handleNameChange = (index, value) => {
    setEntries((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, name: value } : item))
    );
    if (nameErrors[index] || generalError) {
      setNameErrors((prev) => {
        const next = { ...prev };
        delete next[index];
        return next;
      });
      setGeneralError('');
    }
  };

  const handleAddPlayerField = () => {
    setEntries((prev) => [
      ...prev,
      mode === 'computer'
        ? { name: `Computer ${prev.length}`, isBot: true }
        : { name: '', isBot: false },
    ]);
    setPlayerCount((prev) => (Number(prev) || entries.length) + 1);
    setGeneralError('');
  };

  const handleRemovePlayerField = (index) => {
    if (entries.length <= minAllowedCount) return;
    if (mode === 'computer' && index === 0) return;
    setEntries((prev) => prev.filter((_, idx) => idx !== index));
    setPlayerCount(entries.length - 1);
    setNameErrors({});
    setGeneralError('');
  };

  const handleClearHumanNames = () => {
    setEntries((prev) =>
      prev.map((entry) => (entry.isBot ? entry : { ...entry, name: '' }))
    );
    setNameErrors({});
    setGeneralError('');
  };

  const handleSubmitPlayers = (e) => {
    e.preventDefault();
    const validation = validatePlayerNames(
      entries.map((entry) => entry.name),
      minAllowedCount
    );
    if (!validation.valid) {
      setNameErrors(validation.errorsByIndex);
      setGeneralError(validation.generalError);
      return;
    }
    const cleanedEntries = entries.map((entry, idx) => ({
      name: validation.cleanedNames[idx],
      isBot: entry.isBot,
    }));
    const finalEntries =
      mode === 'friends' ? fillMissingWithComputer(cleanedEntries) : cleanedEntries;
    onStartGame(finalEntries, mode);
  };

  const numericCount =
    Number(playerCount) >= minAllowedCount ? Number(playerCount) : minAllowedCount;
  const totalTableCount = Math.max(MIN_PLAYERS, numericCount);
  const autoBotPreviewCount =
    mode === 'friends' && numericCount < MIN_PLAYERS ? MIN_PLAYERS - numericCount : 0;
  const hasRani = totalTableCount >= 5;
  const badanCount = Math.max(0, totalTableCount - 5);

  const step2AutoBots =
    mode === 'friends' && entries.length < MIN_PLAYERS
      ? fillMissingWithComputer(entries).slice(entries.length)
      : [];
  const step2BotCount = step2AutoBots.length;

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:py-10">
      {/* Mode Switcher */}
      <div className="mb-6 flex rounded-2xl border border-slate-800 bg-slate-900/80 p-1">
        <button
          type="button"
          onClick={() => handleModeSwitch('friends')}
          className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            mode === 'friends'
              ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 shadow-md'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Play with Friends</span>
        </button>
        <button
          type="button"
          onClick={() => handleModeSwitch('computer')}
          className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            mode === 'computer'
              ? 'bg-gradient-to-r from-sky-400 to-blue-500 text-slate-950 shadow-md'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>Play vs Computer</span>
        </button>
      </div>

      {/* Step Header */}
      <div className="mb-6 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-amber-300">
          {mode === 'computer' ? (
            <Cpu className="w-3.5 h-3.5" />
          ) : (
            <Users className="w-3.5 h-3.5" />
          )}
          Step {step} of 2
        </span>
        <h1 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold text-amber-50">
          {step === 1
            ? 'How Many Players?'
            : mode === 'computer'
            ? 'Your Name & Computer Opponents'
            : 'Enter Player Names'}
        </h1>
        {step === 2 && (
          <p className="mt-2 text-sm text-slate-300">
            {mode === 'computer'
              ? 'Enter your name below. Computer opponents will play and investigate automatically.'
              : step2BotCount > 0
              ? `Enter ${entries.length} player names — ${step2BotCount} Computer ${
                  step2BotCount === 1 ? 'player' : 'players'
                } will automatically fill the remaining seats.`
              : 'Characters will be shuffled secretly once everyone is registered.'}
          </p>
        )}
      </div>

      {step === 1 ? (
        <div className="rounded-3xl border border-amber-500/25 bg-slate-900/80 p-6 sm:p-8 shadow-2xl animate-pop-in">
          {/* Quick Presets */}
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 text-center">
            Quick Select Player Count
          </label>
          <div className="flex flex-wrap justify-center gap-2.5 mb-6">
            {presets.map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => handleCountChange(String(count))}
                className={`rounded-xl px-4 py-2 text-sm font-extrabold transition-all cursor-pointer ${
                  Number(playerCount) === count
                    ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-500/25'
                    : 'border border-slate-700 bg-slate-800/80 text-slate-200 hover:border-amber-400/50'
                }`}
              >
                {count} Players
              </button>
            ))}
          </div>

          {/* Stepper & Direct Input */}
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                handleCountChange(
                  String(
                    Math.max(
                      minAllowedCount,
                      (Number(playerCount) || minAllowedCount) - 1
                    )
                  )
                )
              }
              disabled={Number(playerCount) <= minAllowedCount}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700 bg-slate-800 text-amber-300 hover:border-amber-400 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              aria-label="Decrease player count"
            >
              <Minus className="w-5 h-5" />
            </button>

            <input
              type="number"
              min={minAllowedCount}
              value={playerCount}
              onChange={(e) => handleCountChange(e.target.value)}
              className="w-28 rounded-2xl border-2 border-amber-500/40 bg-slate-950 py-3 text-center font-display text-3xl font-black text-amber-300 focus:border-amber-400 focus:outline-none"
              aria-label="Number of players"
            />

            <button
              type="button"
              onClick={() =>
                handleCountChange(
                  String((Number(playerCount) || minAllowedCount) + 1)
                )
              }
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700 bg-slate-800 text-amber-300 hover:border-amber-400 cursor-pointer"
              aria-label="Increase player count"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {countError && (
            <p className="mt-4 flex items-center justify-center gap-1.5 text-sm font-semibold text-red-400">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{countError}</span>
            </p>
          )}

          {/* Character Pool Preview */}
          <div className="mt-7 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 text-center mb-3">
              {autoBotPreviewCount > 0
                ? `${numericCount} Friends + ${autoBotPreviewCount} Computer = ${totalTableCount} Players`
                : `Character Distribution for ${totalTableCount} Players`}
            </p>
            <div className="flex flex-wrap justify-center gap-2 text-xs font-bold">
              <span className="rounded-lg bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 text-amber-300">
                1 Raja
              </span>
              {hasRani && (
                <span className="rounded-lg bg-rose-500/15 border border-rose-500/30 px-2.5 py-1 text-rose-300">
                  1 Rani
                </span>
              )}
              <span className="rounded-lg bg-purple-500/15 border border-purple-500/30 px-2.5 py-1 text-purple-300">
                1 Manthri
              </span>
              {badanCount > 0 && (
                <span className="rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 text-emerald-300">
                  {badanCount} Badan
                </span>
              )}
              <span className="rounded-lg bg-blue-500/15 border border-blue-500/30 px-2.5 py-1 text-blue-300">
                1 Police
              </span>
              <span className="rounded-lg bg-zinc-700/40 border border-zinc-600/50 px-2.5 py-1 text-zinc-200">
                1 Kallan
              </span>
            </div>
          </div>

          <div className="mt-7 flex flex-col-reverse sm:flex-row gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="w-full sm:w-auto rounded-2xl border border-slate-700 bg-slate-800/80 px-6 py-3.5 text-sm font-bold text-slate-200 hover:bg-slate-800 cursor-pointer"
            >
              Back to Home
            </button>
            <button
              type="button"
              onClick={handleStep1Continue}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 px-6 py-3.5 text-base font-extrabold text-slate-950 shadow-lg shadow-amber-500/25 hover:from-amber-300 hover:to-yellow-400 cursor-pointer"
            >
              <span>Continue to Player Names</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmitPlayers}
          className="rounded-3xl border border-amber-500/25 bg-slate-900/80 p-5 sm:p-8 shadow-2xl animate-pop-in"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-bold text-amber-300">
              {entries.length} {mode === 'friends' ? 'Human' : 'Total'}{' '}
              {entries.length === 1 ? 'Player' : 'Players'}
              {step2BotCount > 0 ? ` + ${step2BotCount} Computer` : ''}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleClearHumanNames}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
              >
                <Eraser className="w-3.5 h-3.5" />
                <span>Clear Names</span>
              </button>
              <button
                type="button"
                onClick={handleAddPlayerField}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/15 px-3 py-1.5 text-xs font-bold text-amber-300 hover:bg-amber-500/25 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{mode === 'computer' ? 'Add Computer' : 'Add Player'}</span>
              </button>
            </div>
          </div>

          {generalError && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-xs sm:text-sm font-semibold text-red-300">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{generalError}</span>
            </div>
          )}

          <div className="space-y-3 max-h-[55vh] overflow-y-auto pr-1">
            {entries.map((entry, index) => (
              <div key={index}>
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-xs font-extrabold ${
                      entry.isBot
                        ? 'border-sky-500/40 bg-sky-950/60 text-sky-300'
                        : 'border-slate-700 bg-slate-950 text-amber-300'
                    }`}
                  >
                    {entry.isBot ? (
                      <Cpu className="w-4 h-4" />
                    ) : mode === 'computer' ? (
                      <User className="w-4 h-4" />
                    ) : (
                      index + 1
                    )}
                  </span>
                  <input
                    type="text"
                    value={entry.name}
                    onChange={(e) => handleNameChange(index, e.target.value)}
                    placeholder={
                      entry.isBot
                        ? `Computer ${index} name`
                        : mode === 'computer'
                        ? 'Enter your name'
                        : `Player ${index + 1} name`
                    }
                    maxLength={28}
                    className={`w-full rounded-xl border bg-slate-950/90 px-4 py-2.5 text-sm sm:text-base font-semibold text-amber-50 placeholder:text-slate-500 focus:outline-none ${
                      nameErrors[index]
                        ? 'border-red-500 focus:border-red-400'
                        : entry.isBot
                        ? 'border-sky-500/30 focus:border-sky-400'
                        : 'border-slate-700 focus:border-amber-400'
                    }`}
                  />
                  {entries.length > minAllowedCount &&
                    !(mode === 'computer' && index === 0) && (
                      <button
                        type="button"
                        onClick={() => handleRemovePlayerField(index)}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/70 text-slate-400 hover:border-red-500/40 hover:text-red-400 transition-colors cursor-pointer"
                        aria-label={`Remove Player ${index + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                </div>
                {nameErrors[index] && (
                  <p className="mt-1 pl-12 text-xs font-medium text-red-400">
                    {nameErrors[index]}
                  </p>
                )}
              </div>
            ))}

            {/* Auto-filled Computer Slots Preview for 2 or 3 Friends */}
            {step2AutoBots.map((bot, botIdx) => (
              <div
                key={`auto-bot-${botIdx}`}
                className="flex items-center gap-2 opacity-85"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-500/40 bg-sky-950/60 text-sky-300">
                  <Cpu className="w-4 h-4" />
                </span>
                <div className="flex w-full items-center justify-between rounded-xl border border-sky-500/25 bg-sky-950/25 px-4 py-2.5 text-sm font-semibold text-sky-200">
                  <span>{bot.name}</span>
                  <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-300">
                    Auto-Filled
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-col-reverse sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => {
                setPlayerCount(entries.length);
                setStep(1);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-2xl border border-slate-700 bg-slate-800/80 px-5 py-3.5 text-sm font-bold text-slate-200 hover:bg-slate-800 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Change Count</span>
            </button>
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 px-6 py-4 text-base font-extrabold text-slate-950 shadow-xl shadow-amber-500/25 hover:from-amber-300 hover:to-yellow-400 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Start Game</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
