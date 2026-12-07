import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import PlayerSetup from './pages/PlayerSetup.jsx';
import GameScreen from './pages/GameScreen.jsx';
import RoundResult from './pages/RoundResult.jsx';
import ScoreboardPage from './pages/ScoreboardPage.jsx';
import FinalResult from './pages/FinalResult.jsx';
import Rules from './pages/Rules.jsx';
import { MIN_PLAYERS } from './utils/characterDistribution.js';
import {
  GAME_STAGES,
  createNewGameState,
  startNextRoundState,
  markPlayerCardViewed,
  submitPoliceGuess,
  endGameState,
} from './utils/gameLogic.js';
import {
  loadGameState,
  saveGameState,
  clearGameState,
  hasUnfinishedGame,
  getResumeStage,
} from './utils/storage.js';

export default function App() {
  const [gameState, setGameState] = useState(() => loadGameState());
  const [currentStage, setCurrentStage] = useState(() => {
    const saved = loadGameState();
    if (!saved) return GAME_STAGES.HOME;
    return saved.stage || GAME_STAGES.HOME;
  });
  const [returnStage, setReturnStage] = useState(() => {
    const saved = loadGameState();
    return saved?.returnStage || GAME_STAGES.HOME;
  });
  const [setupInitialPlayers, setSetupInitialPlayers] = useState(null);
  const [setupMode, setSetupMode] = useState('friends');

  // Persist gameState & current stage whenever they change
  useEffect(() => {
    if (!gameState) return;
    saveGameState({
      ...gameState,
      stage: currentStage,
      returnStage,
    });
  }, [gameState, currentStage, returnStage]);

  const unfinished = hasUnfinishedGame(gameState);

  const navigateTo = (nextStage, customReturnStage = null) => {
    if (customReturnStage) {
      setReturnStage(customReturnStage);
    }
    setCurrentStage(nextStage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartNewGameFlow = (prefillPlayers = null, mode = 'friends') => {
    setSetupInitialPlayers(prefillPlayers);
    setSetupMode(mode);
    navigateTo(GAME_STAGES.SETUP, GAME_STAGES.HOME);
  };

  const handleClearSavedGame = () => {
    clearGameState();
    setGameState(null);
    setSetupInitialPlayers(null);
    navigateTo(GAME_STAGES.HOME);
  };

  const handleCreateGame = (playerEntries, mode = setupMode) => {
    const freshState = createNewGameState(playerEntries, mode);
    setGameState(freshState);
    setSetupInitialPlayers(null);
    setReturnStage(GAME_STAGES.HOME);
    setCurrentStage(GAME_STAGES.REVEAL);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContinueGame = () => {
    if (!unfinished) return;
    const resumeStage = getResumeStage(gameState);
    navigateTo(resumeStage);
  };

  const handleMarkCardViewed = (playerId) => {
    setGameState((prev) => (prev ? markPlayerCardViewed(prev, playerId) : prev));
  };

  const handleProceedToPoliceReveal = () => {
    setGameState((prev) =>
      prev ? { ...prev, stage: GAME_STAGES.POLICE_REVEAL } : prev
    );
    navigateTo(GAME_STAGES.POLICE_REVEAL);
  };

  const handleRevealPolice = () => {
    setGameState((prev) => (prev ? { ...prev, policeRevealed: true } : prev));
  };

  const handleContinueToInvestigation = () => {
    setGameState((prev) =>
      prev ? { ...prev, stage: GAME_STAGES.INVESTIGATION } : prev
    );
    navigateTo(GAME_STAGES.INVESTIGATION);
  };

  const handleSubmitPoliceGuess = (suspectPlayerId) => {
    setGameState((prev) => {
      if (!prev) return prev;
      return submitPoliceGuess(prev, suspectPlayerId);
    });
    navigateTo(GAME_STAGES.ROUND_RESULT);
  };

  const handleNextRound = () => {
    setGameState((prev) => (prev ? startNextRoundState(prev) : prev));
    navigateTo(GAME_STAGES.REVEAL);
  };

  const handleEndGame = () => {
    setGameState((prev) => (prev ? endGameState(prev) : prev));
    navigateTo(GAME_STAGES.FINAL_RESULT);
  };

  const handleOpenScoreboard = () => {
    const fallbackReturn =
      currentStage === GAME_STAGES.SCOREBOARD || currentStage === GAME_STAGES.RULES
        ? returnStage
        : currentStage;
    navigateTo(GAME_STAGES.SCOREBOARD, fallbackReturn);
  };

  const handleOpenRules = () => {
    const fallbackReturn =
      currentStage === GAME_STAGES.SCOREBOARD || currentStage === GAME_STAGES.RULES
        ? returnStage
        : currentStage;
    navigateTo(GAME_STAGES.RULES, fallbackReturn);
  };

  const handlePlayAgainSamePlayers = () => {
    if (!gameState?.players) return;
    const prevEntries = gameState.players.map((p) => ({
      name: p.name,
      isBot: Boolean(p.isBot),
    }));
    handleCreateGame(prevEntries, gameState.gameMode || 'friends');
  };

  const handlePlayAgainNewPlayers = () => {
    const prevEntries =
      gameState?.players?.map((p) => ({
        name: p.name,
        isBot: Boolean(p.isBot),
      })) || null;
    handleStartNewGameFlow(prevEntries, gameState?.gameMode || 'friends');
  };

  const renderPage = () => {
    switch (currentStage) {
      case GAME_STAGES.HOME:
        return (
          <Home
            hasUnfinishedGame={unfinished}
            savedGame={gameState}
            onStartNewGame={() => handleStartNewGameFlow(null, 'friends')}
            onStartComputerGame={() => handleStartNewGameFlow(null, 'computer')}
            onContinueGame={handleContinueGame}
            onOpenScoreboard={handleOpenScoreboard}
            onOpenRules={handleOpenRules}
            onClearSavedGame={handleClearSavedGame}
          />
        );

      case GAME_STAGES.SETUP:
        return (
          <PlayerSetup
            initialMode={setupMode}
            initialPlayers={setupInitialPlayers}
            onStartGame={handleCreateGame}
            onCancel={() => navigateTo(GAME_STAGES.HOME)}
          />
        );

      case GAME_STAGES.REVEAL:
      case GAME_STAGES.POLICE_REVEAL:
      case GAME_STAGES.INVESTIGATION:
        if (!gameState) {
          return (
            <Home
              hasUnfinishedGame={false}
              savedGame={null}
              onStartNewGame={() => handleStartNewGameFlow(null, 'friends')}
              onStartComputerGame={() => handleStartNewGameFlow(null, 'computer')}
              onContinueGame={handleContinueGame}
              onOpenScoreboard={handleOpenScoreboard}
              onOpenRules={handleOpenRules}
              onClearSavedGame={handleClearSavedGame}
            />
          );
        }
        return (
          <GameScreen
            gameState={{ ...gameState, stage: currentStage }}
            onMarkViewed={handleMarkCardViewed}
            onProceedToPoliceReveal={handleProceedToPoliceReveal}
            onRevealPolice={handleRevealPolice}
            onContinueToInvestigation={handleContinueToInvestigation}
            onSubmitGuess={handleSubmitPoliceGuess}
          />
        );

      case GAME_STAGES.ROUND_RESULT:
        if (!gameState) return null;
        return (
          <RoundResult
            gameState={gameState}
            onNextRound={handleNextRound}
            onViewScoreboard={handleOpenScoreboard}
            onEndGame={handleEndGame}
          />
        );

      case GAME_STAGES.SCOREBOARD:
        return (
          <ScoreboardPage
            gameState={gameState}
            onBack={() => navigateTo(returnStage || GAME_STAGES.HOME)}
            onStartNewGame={() => handleStartNewGameFlow(null, 'friends')}
          />
        );

      case GAME_STAGES.FINAL_RESULT:
        if (!gameState) return null;
        return (
          <FinalResult
            gameState={gameState}
            onPlayAgainSamePlayers={handlePlayAgainSamePlayers}
            onPlayAgainNewPlayers={handlePlayAgainNewPlayers}
            onBackToHome={() => navigateTo(GAME_STAGES.HOME)}
          />
        );

      case GAME_STAGES.RULES:
        return <Rules onBack={() => navigateTo(returnStage || GAME_STAGES.HOME)} />;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-royal-felt text-amber-50 flex flex-col">
      <Navbar
        stage={currentStage}
        roundNumber={gameState?.roundNumber || 1}
        hasActiveGame={Boolean(gameState && gameState.players?.length >= MIN_PLAYERS)}
        onGoHome={() => navigateTo(GAME_STAGES.HOME)}
        onOpenScoreboard={handleOpenScoreboard}
        onOpenRules={handleOpenRules}
      />
      <main className="flex-1">{renderPage()}</main>
      {currentStage !== GAME_STAGES.HOME && (
        <footer className="border-t border-slate-800/60 py-4 text-center text-xs text-slate-500">
          KALLAN &amp; POLICE • Created by{' '}
          <span className="font-semibold text-amber-300/90">Sreeraj</span>
        </footer>
      )}
    </div>
  );
}
