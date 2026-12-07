import { GAME_STAGES } from './gameLogic.js';
import { MIN_PLAYERS } from './characterDistribution.js';

const STORAGE_KEY = 'kallan_police_game_state_v1';

/**
 * Saves the game state safely to localStorage.
 */
export function saveGameState(state) {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    if (!state) {
      window.localStorage.removeItem(STORAGE_KEY);
      return;
    }
    const serialized = JSON.stringify(state);
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore quota or privacy-mode storage errors cleanly
  }
}

/**
 * Loads persisted game state from localStorage, returning null if empty or invalid.
 */
export function loadGameState() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.players)) {
      return null;
    }
    // Validate stage exists
    const validStages = Object.values(GAME_STAGES);
    if (!validStages.includes(parsed.stage)) {
      parsed.stage = GAME_STAGES.HOME;
    }
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Clears all persisted game data from localStorage.
 */
export function clearGameState() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Returns true if there is an active, unfinished game in progress.
 */
export function hasUnfinishedGame(state) {
  return Boolean(
    state &&
      state.gameStatus === 'in_progress' &&
      Array.isArray(state.players) &&
      state.players.length >= MIN_PLAYERS
  );
}

/**
 * Returns the stage to resume when the user clicks "Continue Game" from Home.
 */
export function getResumeStage(state) {
  if (!hasUnfinishedGame(state)) {
    return GAME_STAGES.SETUP;
  }
  if (
    state.stage === GAME_STAGES.HOME ||
    state.stage === GAME_STAGES.SETUP ||
    state.stage === GAME_STAGES.RULES
  ) {
    if (state.scoredRoundNumbers?.includes(state.roundNumber)) {
      return GAME_STAGES.ROUND_RESULT;
    }
    if (state.policeRevealed) {
      return GAME_STAGES.INVESTIGATION;
    }
    if (state.viewedPlayerIds?.length === state.players.length) {
      return GAME_STAGES.POLICE_REVEAL;
    }
    return GAME_STAGES.REVEAL;
  }
  return state.stage;
}
