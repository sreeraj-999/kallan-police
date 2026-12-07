import { CHARACTERS } from './characterDistribution.js';

/**
 * Returns the fixed point value for a character ID.
 */
export function getCharacterPoints(characterId) {
  const character = CHARACTERS[characterId];
  if (!character) {
    throw new Error(`Unknown character: ${characterId}`);
  }
  return character.points;
}

/**
 * Calculates points earned by each player based on their assigned character
 * and whether the Police guessed correctly.
 * If the Police guesses wrong, the Police's 100 points go to the Kallan.
 */
export function calculateRoundPoints(assignments, isCorrectGuess = true) {
  const pointsByPlayer = {};
  for (const [playerId, characterId] of Object.entries(assignments)) {
    if (characterId === 'POLICE') {
      pointsByPlayer[playerId] = isCorrectGuess ? getCharacterPoints('POLICE') : 0;
    } else if (characterId === 'KALLAN') {
      pointsByPlayer[playerId] = isCorrectGuess ? 0 : getCharacterPoints('POLICE');
    } else {
      pointsByPlayer[playerId] = getCharacterPoints(characterId);
    }
  }
  return pointsByPlayer;
}

/**
 * Finds the playerId assigned to a given characterId.
 */
export function findPlayerByCharacter(assignments, targetCharacterId) {
  for (const [playerId, characterId] of Object.entries(assignments)) {
    if (characterId === targetCharacterId) {
      return playerId;
    }
  }
  return null;
}

/**
 * Applies round scores exactly once per round number and records round history.
 * Guards against duplicate clicks or browser refresh re-calculations.
 */
export function applyRoundScores({
  players,
  assignments,
  roundNumber,
  scoredRoundNumbers,
  roundHistory,
  suspectPlayerId,
}) {
  const policePlayerId = findPlayerByCharacter(assignments, 'POLICE');
  const kallanPlayerId = findPlayerByCharacter(assignments, 'KALLAN');
  const isCorrectGuess = suspectPlayerId === kallanPlayerId;
  const pointsByPlayer = calculateRoundPoints(assignments, isCorrectGuess);

  // If this round was already scored, return existing state untouched.
  if (scoredRoundNumbers.includes(roundNumber)) {
    const existingEntry = roundHistory.find((entry) => entry.roundNumber === roundNumber);
    return {
      players,
      roundHistory,
      scoredRoundNumbers,
      roundResult: existingEntry || {
        roundNumber,
        policePlayerId,
        suspectPlayerId,
        kallanPlayerId,
        isCorrectGuess,
        pointsByPlayer,
      },
      alreadyScored: true,
    };
  }

  const updatedPlayers = players.map((player) => {
    const characterId = assignments[player.id];
    const pointsEarned = pointsByPlayer[player.id] ?? 0;
    return {
      ...player,
      score: player.score + pointsEarned,
      roundsPlayed: player.roundsPlayed + 1,
      scoreHistory: [
        ...(player.scoreHistory || []),
        {
          round: roundNumber,
          characterId,
          points: pointsEarned,
        },
      ],
    };
  });

  const roundEntry = {
    roundNumber,
    completedAt: new Date().toISOString(),
    policePlayerId,
    suspectPlayerId,
    kallanPlayerId,
    isCorrectGuess,
    assignments: { ...assignments },
    pointsByPlayer,
    playerBreakdown: updatedPlayers.map((player) => ({
      playerId: player.id,
      playerName: player.name,
      characterId: assignments[player.id],
      pointsEarned: pointsByPlayer[player.id] ?? 0,
      totalScoreAfterRound: player.score,
      wasSuspected: player.id === suspectPlayerId,
    })),
  };

  return {
    players: updatedPlayers,
    roundHistory: [...roundHistory, roundEntry],
    scoredRoundNumbers: [...scoredRoundNumbers, roundNumber],
    roundResult: roundEntry,
    alreadyScored: false,
  };
}

/**
 * Returns players sorted by cumulative score descending with competition ranks (1, 1, 3...).
 */
export function getSortedLeaderboard(players) {
  const sorted = [...players].sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.name.localeCompare(b.name);
  });

  let currentRank = 1;
  return sorted.map((player, index) => {
    if (index > 0 && player.score < sorted[index - 1].score) {
      currentRank = index + 1;
    }
    const lastRoundEntry =
      player.scoreHistory && player.scoreHistory.length > 0
        ? player.scoreHistory[player.scoreHistory.length - 1]
        : null;

    return {
      ...player,
      rank: currentRank,
      isLeader: currentRank === 1,
      lastRoundPoints: lastRoundEntry ? lastRoundEntry.points : 0,
    };
  });
}
