import { distributeCharacters, MIN_PLAYERS } from './characterDistribution.js';
import { applyRoundScores, findPlayerByCharacter } from './scoreCalculator.js';

export const MIN_HUMAN_PLAYERS = 2;

export const GAME_STAGES = {
  HOME: 'HOME',
  SETUP: 'SETUP',
  REVEAL: 'REVEAL',
  POLICE_REVEAL: 'POLICE_REVEAL',
  INVESTIGATION: 'INVESTIGATION',
  ROUND_RESULT: 'ROUND_RESULT',
  SCOREBOARD: 'SCOREBOARD',
  FINAL_RESULT: 'FINAL_RESULT',
  RULES: 'RULES',
};

/**
 * Validates that player count meets the minimum for the selected mode
 * (2 for friends mode where bots fill to 4; 4 for total table/computer mode).
 */
export function validatePlayerCount(count, minRequired = MIN_PLAYERS) {
  const num = Number(count);
  if (!Number.isInteger(num) || num < minRequired) {
    return {
      valid: false,
      error: `Minimum ${minRequired} players are required.`,
    };
  }
  return { valid: true, error: '' };
}

/**
 * Ensures at least MIN_PLAYERS (4) total participants by appending Computer players
 * when 2 or 3 human players are playing in friends mode.
 * Avoids colliding with any existing human player names.
 */
export function fillMissingWithComputer(humanEntries) {
  const normalized = Array.isArray(humanEntries)
    ? humanEntries.map((entry) =>
        typeof entry === 'string'
          ? { name: entry, isBot: false }
          : { name: entry?.name ?? '', isBot: Boolean(entry?.isBot) }
      )
    : [];

  if (normalized.length >= MIN_PLAYERS) {
    return normalized;
  }

  const usedNames = new Set(
    normalized.map((e) => e.name.trim().toLowerCase()).filter(Boolean)
  );
  const result = [...normalized];
  let botIndex = 1;

  while (result.length < MIN_PLAYERS) {
    let candidate = `Computer ${botIndex}`;
    while (usedNames.has(candidate.toLowerCase())) {
      botIndex += 1;
      candidate = `Computer ${botIndex}`;
    }
    usedNames.add(candidate.toLowerCase());
    result.push({ name: candidate, isBot: true });
    botIndex += 1;
  }

  return result;
}

/**
 * Validates an array of player names:
 * - Minimum 6 players
 * - No empty/whitespace-only names
 * - No duplicate names (case-insensitive)
 */
export function validatePlayerNames(rawNames, minRequired = MIN_PLAYERS) {
  if (!Array.isArray(rawNames) || rawNames.length < minRequired) {
    return {
      valid: false,
      errorsByIndex: {},
      generalError: `Please add at least ${minRequired} players.`,
      cleanedNames: [],
    };
  }

  const cleanedNames = rawNames.map((name) => String(name ?? '').trim());
  const errorsByIndex = {};
  const seen = new Map();

  cleanedNames.forEach((name, index) => {
    if (!name) {
      errorsByIndex[index] = 'Player name cannot be empty.';
      return;
    }

    const normalized = name.toLowerCase();
    if (seen.has(normalized)) {
      const firstIdx = seen.get(normalized);
      errorsByIndex[firstIdx] = `Duplicate name "${cleanedNames[firstIdx]}". Names must be unique.`;
      errorsByIndex[index] = `Duplicate name "${name}". Names must be unique.`;
    } else {
      seen.set(normalized, index);
    }
  });

  const hasErrors = Object.keys(errorsByIndex).length > 0;
  return {
    valid: !hasErrors,
    errorsByIndex,
    generalError: hasErrors
      ? 'Please fix the highlighted player names before starting the game.'
      : '',
    cleanedNames,
  };
}

/**
 * Creates a brand-new game state with all player scores initialized to zero
 * and randomized character assignments for Round 1.
 * Accepts either string[] (human names) or Array<{ name: string, isBot?: boolean }>.
 * Bot players are automatically marked as having viewed their cards so their roles stay secret.
 */
export function createNewGameState(playerEntries, gameMode = 'friends') {
  const normalizedEntries = Array.isArray(playerEntries)
    ? playerEntries.map((entry) =>
        typeof entry === 'string'
          ? { name: entry, isBot: false }
          : { name: entry?.name ?? '', isBot: Boolean(entry?.isBot) }
      )
    : [];

  const validation = validatePlayerNames(normalizedEntries.map((e) => e.name));
  if (!validation.valid) {
    throw new Error(validation.generalError || 'Invalid player names.');
  }

  const players = validation.cleanedNames.map((name, index) => ({
    id: `player-${index + 1}`,
    name,
    isBot: normalizedEntries[index].isBot,
    score: 0,
    roundsPlayed: 0,
    scoreHistory: [],
  }));

  const assignments = distributeCharacters(players);
  const botIds = players.filter((p) => p.isBot).map((p) => p.id);

  return {
    gameId: `kp-${Date.now()}`,
    gameMode,
    gameStatus: 'in_progress',
    stage: GAME_STAGES.REVEAL,
    returnStage: GAME_STAGES.HOME,
    roundNumber: 1,
    players,
    assignments,
    viewedPlayerIds: botIds,
    policeRevealed: false,
    selectedSuspectId: null,
    roundHistory: [],
    scoredRoundNumbers: [],
    currentRoundResult: null,
  };
}

/**
 * Transitions into the next round while keeping existing players, cumulative scores,
 * and round history intact.
 */
export function startNextRoundState(state) {
  if (!state || !Array.isArray(state.players) || state.players.length < MIN_PLAYERS) {
    throw new Error('Cannot start next round without valid players.');
  }

  const nextRoundNumber = state.roundNumber + 1;
  const assignments = distributeCharacters(state.players);
  const botIds = state.players.filter((p) => p.isBot).map((p) => p.id);

  return {
    ...state,
    gameStatus: 'in_progress',
    stage: GAME_STAGES.REVEAL,
    returnStage: GAME_STAGES.HOME,
    roundNumber: nextRoundNumber,
    assignments,
    viewedPlayerIds: botIds,
    policeRevealed: false,
    selectedSuspectId: null,
    currentRoundResult: null,
  };
}

/**
 * Marks a player's card as viewed during the private reveal phase.
 */
export function markPlayerCardViewed(state, playerId) {
  if (!state.players.some((p) => p.id === playerId)) {
    return state;
  }
  if (state.viewedPlayerIds.includes(playerId)) {
    return state;
  }
  return {
    ...state,
    viewedPlayerIds: [...state.viewedPlayerIds, playerId],
  };
}

/**
 * Checks whether every player has privately viewed their card.
 */
export function haveAllPlayersViewed(state) {
  if (!state || !Array.isArray(state.players) || state.players.length === 0) {
    return false;
  }
  return state.viewedPlayerIds.length === state.players.length;
}

/**
 * Submits the Police player's guess, validates constraints, calculates scores once,
 * and transitions to the Round Result stage.
 */
export function submitPoliceGuess(state, suspectPlayerId) {
  if (!haveAllPlayersViewed(state)) {
    throw new Error('All players must view their cards before investigation.');
  }

  const policePlayerId = findPlayerByCharacter(state.assignments, 'POLICE');
  if (!suspectPlayerId || !state.players.some((p) => p.id === suspectPlayerId)) {
    throw new Error('Please select a valid suspect.');
  }
  if (suspectPlayerId === policePlayerId) {
    throw new Error('The Police cannot select themselves as the Kallan.');
  }

  // Prevent duplicate submission if already on ROUND_RESULT for this round
  if (state.scoredRoundNumbers.includes(state.roundNumber)) {
    return {
      ...state,
      stage: GAME_STAGES.ROUND_RESULT,
    };
  }

  const scored = applyRoundScores({
    players: state.players,
    assignments: state.assignments,
    roundNumber: state.roundNumber,
    scoredRoundNumbers: state.scoredRoundNumbers,
    roundHistory: state.roundHistory,
    suspectPlayerId,
  });

  return {
    ...state,
    stage: GAME_STAGES.ROUND_RESULT,
    selectedSuspectId: suspectPlayerId,
    players: scored.players,
    roundHistory: scored.roundHistory,
    scoredRoundNumbers: scored.scoredRoundNumbers,
    currentRoundResult: scored.roundResult,
  };
}

/**
 * Picks a random valid suspect ID for a Computer Police player (never selects itself).
 */
export function chooseComputerSuspect(players, policePlayerId) {
  const candidates = players.filter((p) => p.id !== policePlayerId);
  if (candidates.length === 0) {
    throw new Error('No valid suspect candidates available.');
  }
  const index = Math.floor(Math.random() * candidates.length);
  return candidates[index].id;
}

/**
 * Ends the active game session and moves to Final Results.
 */
export function endGameState(state) {
  return {
    ...state,
    gameStatus: 'completed',
    stage: GAME_STAGES.FINAL_RESULT,
  };
}
