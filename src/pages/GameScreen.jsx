import CharacterReveal from '../components/CharacterReveal.jsx';
import PoliceReveal from '../components/PoliceReveal.jsx';
import PoliceGuess from '../components/PoliceGuess.jsx';
import { GAME_STAGES } from '../utils/gameLogic.js';
import { findPlayerByCharacter } from '../utils/scoreCalculator.js';

export default function GameScreen({
  gameState,
  onMarkViewed,
  onProceedToPoliceReveal,
  onRevealPolice,
  onContinueToInvestigation,
  onSubmitGuess,
}) {
  const { stage, roundNumber, players, assignments, viewedPlayerIds, policeRevealed } =
    gameState;

  const policePlayerId = findPlayerByCharacter(assignments, 'POLICE');
  const policePlayer = players.find((p) => p.id === policePlayerId) || null;

  if (stage === GAME_STAGES.REVEAL) {
    return (
      <CharacterReveal
        roundNumber={roundNumber}
        players={players}
        assignments={assignments}
        viewedPlayerIds={viewedPlayerIds}
        onMarkViewed={onMarkViewed}
        onProceedToPoliceReveal={onProceedToPoliceReveal}
      />
    );
  }

  if (stage === GAME_STAGES.POLICE_REVEAL) {
    return (
      <PoliceReveal
        roundNumber={roundNumber}
        policePlayer={policePlayer}
        policeRevealed={policeRevealed}
        onRevealPolice={onRevealPolice}
        onContinueToInvestigation={onContinueToInvestigation}
      />
    );
  }

  return (
    <PoliceGuess
      roundNumber={roundNumber}
      players={players}
      policePlayer={policePlayer}
      onSubmitGuess={onSubmitGuess}
    />
  );
}
