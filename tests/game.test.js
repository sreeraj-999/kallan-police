import test from 'node:test';
import assert from 'node:assert/strict';

import {
  MIN_PLAYERS,
  buildCharacterPool,
  distributeCharacters,
} from '../src/utils/characterDistribution.js';
import {
  GAME_STAGES,
  validatePlayerCount,
  validatePlayerNames,
  createNewGameState,
  startNextRoundState,
  markPlayerCardViewed,
  haveAllPlayersViewed,
  submitPoliceGuess,
  endGameState,
  chooseComputerSuspect,
  fillMissingWithComputer,
} from '../src/utils/gameLogic.js';
import {
  applyRoundScores,
  calculateRoundPoints,
  findPlayerByCharacter,
  getSortedLeaderboard,
} from '../src/utils/scoreCalculator.js';
import {
  saveGameState,
  loadGameState,
  clearGameState,
  hasUnfinishedGame,
  getResumeStage,
} from '../src/utils/storage.js';

function makePlayers(count) {
  return Array.from({ length: count }, (_, idx) => `Player ${idx + 1}`);
}

function countCharacters(assignments) {
  const counts = {};
  for (const charId of Object.values(assignments)) {
    counts[charId] = (counts[charId] || 0) + 1;
  }
  return counts;
}

test('4-player game assigns Raja, Manthri, Police, and Kallan exactly once', () => {
  const state = createNewGameState(makePlayers(4));
  const counts = countCharacters(state.assignments);

  assert.equal(Object.keys(state.assignments).length, 4);
  assert.equal(counts.RAJA, 1);
  assert.equal(counts.MANTHRI, 1);
  assert.equal(counts.POLICE, 1);
  assert.equal(counts.KALLAN, 1);
  assert.equal(counts.RANI || 0, 0);
  assert.equal(counts.BADAN || 0, 0);
});

test('5-player game assigns Raja, Rani, Manthri, Police, and Kallan exactly once', () => {
  const state = createNewGameState(makePlayers(5));
  const counts = countCharacters(state.assignments);

  assert.equal(Object.keys(state.assignments).length, 5);
  assert.equal(counts.RAJA, 1);
  assert.equal(counts.RANI, 1);
  assert.equal(counts.MANTHRI, 1);
  assert.equal(counts.POLICE, 1);
  assert.equal(counts.KALLAN, 1);
  assert.equal(counts.BADAN || 0, 0);
});

test('6-player game assigns all 6 characters including 1 Badan', () => {
  const state = createNewGameState(makePlayers(6));
  const counts = countCharacters(state.assignments);

  assert.equal(Object.keys(state.assignments).length, 6);
  assert.equal(counts.RAJA, 1);
  assert.equal(counts.RANI, 1);
  assert.equal(counts.MANTHRI, 1);
  assert.equal(counts.BADAN, 1);
  assert.equal(counts.POLICE, 1);
  assert.equal(counts.KALLAN, 1);
});

test('8-player and 10-player games assign 3 and 5 Badan respectively', () => {
  const counts8 = countCharacters(createNewGameState(makePlayers(8)).assignments);
  assert.equal(counts8.RAJA, 1);
  assert.equal(counts8.RANI, 1);
  assert.equal(counts8.MANTHRI, 1);
  assert.equal(counts8.BADAN, 3);
  assert.equal(counts8.POLICE, 1);
  assert.equal(counts8.KALLAN, 1);

  const counts10 = countCharacters(createNewGameState(makePlayers(10)).assignments);
  assert.equal(counts10.RAJA, 1);
  assert.equal(counts10.RANI, 1);
  assert.equal(counts10.MANTHRI, 1);
  assert.equal(counts10.BADAN, 5);
  assert.equal(counts10.POLICE, 1);
  assert.equal(counts10.KALLAN, 1);
});

test('Validation rejects < 4 players, empty names, and case-insensitive duplicates', () => {
  assert.equal(validatePlayerCount(3).valid, false);
  assert.equal(validatePlayerCount(MIN_PLAYERS).valid, true);
  assert.equal(validatePlayerCount(15).valid, true);

  const emptyCheck = validatePlayerNames(['A', 'B', '', 'D']);
  assert.equal(emptyCheck.valid, false);
  assert.ok(emptyCheck.errorsByIndex[2]);

  const dupCheck = validatePlayerNames(['Arun', 'Rahul', 'arun', 'Akhil']);
  assert.equal(dupCheck.valid, false);
  assert.ok(dupCheck.errorsByIndex[0]);
  assert.ok(dupCheck.errorsByIndex[2]);

  assert.throws(() => buildCharacterPool(3));
  assert.throws(() => distributeCharacters([{ id: '1', name: 'OnlyOne' }]));
});

test('Private reveal tracks viewed cards and blocks early investigation or self-selection', () => {
  let state = createNewGameState(['Sreeraj', 'Arun', 'Rahul', 'Akhil']);
  assert.equal(haveAllPlayersViewed(state), false);

  const policeId = findPlayerByCharacter(state.assignments, 'POLICE');
  const kallanId = findPlayerByCharacter(state.assignments, 'KALLAN');
  assert.ok(policeId);
  assert.ok(kallanId);
  assert.notEqual(policeId, kallanId);

  assert.throws(() => submitPoliceGuess(state, kallanId));

  for (const player of state.players) {
    state = markPlayerCardViewed(state, player.id);
  }
  assert.equal(haveAllPlayersViewed(state), true);

  // Police cannot select themselves
  assert.throws(() => submitPoliceGuess(state, policeId));
});

test('Correct guess gives Police 100 and Kallan 0; wrong guess transfers Police 100 to Kallan', () => {
  let state = createNewGameState(['Sreeraj', 'Arun', 'Rahul', 'Akhil', 'Amal', 'Adarsh']);
  for (const p of state.players) {
    state = markPlayerCardViewed(state, p.id);
  }

  const policeId = findPlayerByCharacter(state.assignments, 'POLICE');
  const kallanId = findPlayerByCharacter(state.assignments, 'KALLAN');
  const rajaId = findPlayerByCharacter(state.assignments, 'RAJA');

  // Round 1: Correct guess -> Police 100, Kallan 0
  const afterCorrect = submitPoliceGuess(state, kallanId);
  assert.equal(afterCorrect.stage, GAME_STAGES.ROUND_RESULT);
  assert.equal(afterCorrect.currentRoundResult.isCorrectGuess, true);

  const correctPoints = calculateRoundPoints(state.assignments, true);
  assert.equal(correctPoints[rajaId], 2000);
  assert.equal(correctPoints[policeId], 100);
  assert.equal(correctPoints[kallanId], 0);

  // Guard against duplicate calculation on the same round
  const duplicateAttempt = submitPoliceGuess(afterCorrect, kallanId);
  assert.deepEqual(
    duplicateAttempt.players.map((p) => p.score),
    afterCorrect.players.map((p) => p.score)
  );
  assert.equal(duplicateAttempt.roundHistory.length, 1);

  // Round 2: Incorrect guess -> Police 0, Kallan 100
  let round2 = startNextRoundState(afterCorrect);
  assert.equal(round2.roundNumber, 2);
  for (const p of round2.players) {
    round2 = markPlayerCardViewed(round2, p.id);
  }
  const r2PoliceId = findPlayerByCharacter(round2.assignments, 'POLICE');
  const r2KallanId = findPlayerByCharacter(round2.assignments, 'KALLAN');
  const wrongSuspect = round2.players.find(
    (p) => p.id !== r2PoliceId && p.id !== r2KallanId
  );

  const afterWrong = submitPoliceGuess(round2, wrongSuspect.id);
  assert.equal(afterWrong.currentRoundResult.isCorrectGuess, false);
  assert.equal(afterWrong.currentRoundResult.pointsByPlayer[r2PoliceId], 0);
  assert.equal(afterWrong.currentRoundResult.pointsByPlayer[r2KallanId], 100);
});

test('Multiple rounds accumulate scores and sort leaderboard accurately', () => {
  let state = createNewGameState(['Sreeraj', 'Arun', 'Rahul', 'Akhil', 'Amal', 'Adarsh']);

  for (let r = 1; r <= 4; r += 1) {
    for (const p of state.players) {
      state = markPlayerCardViewed(state, p.id);
    }
    const kallanId = findPlayerByCharacter(state.assignments, 'KALLAN');
    state = submitPoliceGuess(state, kallanId);
    if (r < 4) {
      state = startNextRoundState(state);
    }
  }

  assert.equal(state.roundHistory.length, 4);
  state.players.forEach((p) => {
    assert.equal(p.roundsPlayed, 4);
    assert.equal(p.scoreHistory.length, 4);
    const sumFromHistory = p.scoreHistory.reduce((acc, item) => acc + item.points, 0);
    assert.equal(p.score, sumFromHistory);
  });

  const totalAcrossAllPlayers = state.players.reduce((acc, p) => acc + p.score, 0);
  assert.equal(totalAcrossAllPlayers, 3800 * 4);

  const leaderboard = getSortedLeaderboard(state.players);
  for (let i = 1; i < leaderboard.length; i += 1) {
    assert.ok(leaderboard[i - 1].score >= leaderboard[i].score);
  }
  assert.equal(leaderboard[0].rank, 1);

  const ended = endGameState(state);
  assert.equal(ended.gameStatus, 'completed');
  assert.equal(ended.stage, GAME_STAGES.FINAL_RESULT);
});

test('LocalStorage persistence restores state and prevents duplicate scoring', () => {
  const store = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
    },
  };

  try {
    let state = createNewGameState(['A1', 'A2', 'A3', 'A4']);
    for (const p of state.players) {
      state = markPlayerCardViewed(state, p.id);
    }
    state = { ...state, stage: GAME_STAGES.POLICE_REVEAL };
    saveGameState(state);

    const restored = loadGameState();
    assert.ok(restored);
    assert.equal(hasUnfinishedGame(restored), true);
    assert.equal(getResumeStage(restored), GAME_STAGES.POLICE_REVEAL);
    assert.equal(restored.players.length, 4);

    const kallanId = findPlayerByCharacter(restored.assignments, 'KALLAN');
    const scored = submitPoliceGuess(restored, kallanId);
    saveGameState(scored);

    const restoredScored = loadGameState();
    const reapplied = applyRoundScores({
      players: restoredScored.players,
      assignments: restoredScored.assignments,
      roundNumber: restoredScored.roundNumber,
      scoredRoundNumbers: restoredScored.scoredRoundNumbers,
      roundHistory: restoredScored.roundHistory,
      suspectPlayerId: kallanId,
    });
    assert.equal(reapplied.alreadyScored, true);
    assert.equal(reapplied.roundHistory.length, 1);

    clearGameState();
    assert.equal(loadGameState(), null);
  } finally {
    delete globalThis.window;
  }
});

test('Play vs Computer pre-marks bots as viewed and bot Police never selects itself', () => {
  let state = createNewGameState(
    [
      { name: 'Arjun', isBot: false },
      { name: 'Computer 1', isBot: true },
      { name: 'Computer 2', isBot: true },
      { name: 'Computer 3', isBot: true },
    ],
    'computer'
  );

  assert.equal(state.gameMode, 'computer');
  assert.equal(state.viewedPlayerIds.length, 3);
  assert.equal(haveAllPlayersViewed(state), false);

  state = markPlayerCardViewed(state, state.players[0].id);
  assert.equal(haveAllPlayersViewed(state), true);

  const policeId = findPlayerByCharacter(state.assignments, 'POLICE');
  for (let i = 0; i < 20; i += 1) {
    const suspectId = chooseComputerSuspect(state.players, policeId);
    assert.notEqual(suspectId, policeId);
  }

  const nextRound = startNextRoundState(state);
  assert.equal(nextRound.viewedPlayerIds.length, 3);
  assert.equal(nextRound.viewedPlayerIds.includes(nextRound.players[0].id), false);
});

test('2-player and 3-player friends games auto-fill remaining seats with Computer up to 4', () => {
  // 2 humans -> 2 bots added = 4 total
  const twoPlayerEntries = fillMissingWithComputer(['Sreeraj', 'Arun']);
  assert.equal(twoPlayerEntries.length, 4);
  assert.equal(twoPlayerEntries.filter((e) => !e.isBot).length, 2);
  assert.equal(twoPlayerEntries.filter((e) => e.isBot).length, 2);

  const twoState = createNewGameState(twoPlayerEntries, 'friends');
  assert.equal(twoState.players.length, 4);
  assert.equal(twoState.viewedPlayerIds.length, 2);
  const twoCounts = countCharacters(twoState.assignments);
  assert.equal(twoCounts.RAJA, 1);
  assert.equal(twoCounts.MANTHRI, 1);
  assert.equal(twoCounts.POLICE, 1);
  assert.equal(twoCounts.KALLAN, 1);

  // 3 humans -> 1 bot added = 4 total
  const threePlayerEntries = fillMissingWithComputer(['Sreeraj', 'Arun', 'Rahul']);
  assert.equal(threePlayerEntries.length, 4);
  assert.equal(threePlayerEntries.filter((e) => !e.isBot).length, 3);
  assert.equal(threePlayerEntries.filter((e) => e.isBot).length, 1);

  // 4+ humans -> no bots added
  const fourPlayerEntries = fillMissingWithComputer(['A', 'B', 'C', 'D']);
  assert.equal(fourPlayerEntries.length, 4);
  assert.equal(fourPlayerEntries.filter((e) => e.isBot).length, 0);

  // Avoids colliding with a human named "Computer 1"
  const collisionSafe = fillMissingWithComputer(['Computer 1', 'Arun']);
  assert.equal(collisionSafe.length, 4);
  const uniqueNames = new Set(collisionSafe.map((e) => e.name.toLowerCase()));
  assert.equal(uniqueNames.size, 4);
});
