export const MIN_PLAYERS = 4;

export const CHARACTER_ORDER = [
  'RAJA',
  'RANI',
  'MANTHRI',
  'BADAN',
  'POLICE',
  'KALLAN',
];

export const CHARACTERS = {
  RAJA: {
    id: 'RAJA',
    name: 'Raja',
    malayalam: 'രാജാവ്',
    points: 2000,
    subtitle: 'The Royal Sovereign',
    description: 'Rules the court with supreme authority and earns the highest points.',
    theme: {
      gradient: 'from-amber-400 via-yellow-500 to-amber-700',
      cardBg: 'from-amber-50 via-yellow-50 to-amber-100',
      border: 'border-amber-500',
      badgeBg: 'bg-amber-500/15 text-amber-800 border-amber-500/40',
      darkBadgeBg: 'bg-amber-500/20 text-amber-300 border-amber-400/40',
      accentText: 'text-amber-700',
      ring: 'ring-amber-400/50',
      glow: 'shadow-amber-500/30',
    },
  },
  RANI: {
    id: 'RANI',
    name: 'Rani',
    malayalam: 'റാണി',
    points: 1000,
    subtitle: 'The Royal Queen',
    description: 'Commands elegance and royal stature with the second-highest points.',
    theme: {
      gradient: 'from-pink-500 via-rose-500 to-amber-500',
      cardBg: 'from-rose-50 via-pink-50 to-amber-50',
      border: 'border-rose-400',
      badgeBg: 'bg-rose-500/15 text-rose-800 border-rose-400/40',
      darkBadgeBg: 'bg-rose-500/20 text-rose-300 border-rose-400/40',
      accentText: 'text-rose-700',
      ring: 'ring-rose-400/50',
      glow: 'shadow-rose-500/30',
    },
  },
  MANTHRI: {
    id: 'MANTHRI',
    name: 'Manthri',
    malayalam: 'മന്ത്രി',
    points: 500,
    subtitle: 'The Wise Minister',
    description: 'Advises the throne with sharp intellect and steady honor.',
    theme: {
      gradient: 'from-purple-500 via-violet-600 to-indigo-700',
      cardBg: 'from-purple-50 via-violet-50 to-indigo-100',
      border: 'border-purple-500',
      badgeBg: 'bg-purple-500/15 text-purple-800 border-purple-400/40',
      darkBadgeBg: 'bg-purple-500/20 text-purple-300 border-purple-400/40',
      accentText: 'text-purple-700',
      ring: 'ring-purple-400/50',
      glow: 'shadow-purple-500/30',
    },
  },
  BADAN: {
    id: 'BADAN',
    name: 'Badan',
    malayalam: 'ഭടൻ',
    points: 200,
    subtitle: 'The Loyal Citizen',
    description: 'Stands among the court; any extra players beyond five become Badan.',
    theme: {
      gradient: 'from-emerald-500 via-teal-600 to-emerald-800',
      cardBg: 'from-emerald-50 via-teal-50 to-emerald-100',
      border: 'border-emerald-600',
      badgeBg: 'bg-emerald-500/15 text-emerald-800 border-emerald-500/40',
      darkBadgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
      accentText: 'text-emerald-800',
      ring: 'ring-emerald-400/50',
      glow: 'shadow-emerald-500/25',
    },
  },
  POLICE: {
    id: 'POLICE',
    name: 'Police',
    malayalam: 'പോലീസ്',
    points: 100,
    subtitle: 'The Investigator',
    description: 'Reveals themselves to interrogate the court and catch the Kallan for 100 points.',
    theme: {
      gradient: 'from-sky-500 via-blue-600 to-indigo-800',
      cardBg: 'from-sky-50 via-blue-50 to-indigo-100',
      border: 'border-blue-600',
      badgeBg: 'bg-blue-500/15 text-blue-800 border-blue-500/40',
      darkBadgeBg: 'bg-blue-500/20 text-blue-300 border-blue-400/40',
      accentText: 'text-blue-800',
      ring: 'ring-blue-400/50',
      glow: 'shadow-blue-500/30',
    },
  },
  KALLAN: {
    id: 'KALLAN',
    name: 'Kallan',
    malayalam: 'കള്ളൻ',
    points: 0,
    subtitle: 'The Hidden Thief',
    description: 'Hides in plain sight; steals the Police’s 100 points if the Police guesses wrong.',
    theme: {
      gradient: 'from-slate-700 via-zinc-800 to-neutral-950',
      cardBg: 'from-zinc-100 via-slate-100 to-zinc-200',
      border: 'border-zinc-700',
      badgeBg: 'bg-zinc-800/15 text-zinc-900 border-zinc-600/40',
      darkBadgeBg: 'bg-red-500/20 text-red-300 border-red-500/40',
      accentText: 'text-zinc-900',
      ring: 'ring-red-500/40',
      glow: 'shadow-zinc-900/40',
    },
  },
};

/**
 * Generates an unbiased random integer in [0, maxExclusive).
 */
function getRandomInt(maxExclusive) {
  if (typeof globalThis !== 'undefined' && globalThis.crypto?.getRandomValues) {
    const array = new Uint32Array(1);
    const limit = Math.floor(0xffffffff / maxExclusive) * maxExclusive;
    let rand;
    do {
      globalThis.crypto.getRandomValues(array);
      rand = array[0];
    } while (rand >= limit);
    return rand % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

/**
 * Fisher-Yates shuffle returning a new shuffled array.
 */
export function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = getRandomInt(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Builds the exact character pool for a given player count.
 * - 4 players: 1 Raja, 1 Manthri, 1 Police, 1 Kallan
 * - 5 players: 1 Raja, 1 Rani, 1 Manthri, 1 Police, 1 Kallan
 * - 6+ players: adds (count - 5) Badan
 */
export function buildCharacterPool(playerCount) {
  const count = Number(playerCount);
  if (!Number.isInteger(count) || count < MIN_PLAYERS) {
    throw new Error(`At least ${MIN_PLAYERS} players are required.`);
  }

  if (count === 4) {
    return ['RAJA', 'MANTHRI', 'POLICE', 'KALLAN'];
  }

  const badanCount = Math.max(0, count - 5);
  return [
    'RAJA',
    'RANI',
    'MANTHRI',
    'POLICE',
    'KALLAN',
    ...Array.from({ length: badanCount }, () => 'BADAN'),
  ];
}

/**
 * Randomly distributes characters to all players for a single round.
 * Returns a map of { [playerId]: characterId }.
 */
export function distributeCharacters(players) {
  if (!Array.isArray(players) || players.length < MIN_PLAYERS) {
    throw new Error(`At least ${MIN_PLAYERS} players are required to distribute characters.`);
  }

  const pool = shuffleArray(buildCharacterPool(players.length));
  const assignments = {};

  players.forEach((player, index) => {
    assignments[player.id] = pool[index];
  });

  return assignments;
}
