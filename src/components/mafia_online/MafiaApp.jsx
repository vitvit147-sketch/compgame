// src/components/mafia_online/MafiaApp.jsx - Изолированный модуль «Мафия» (Онлайн + Пульт ведущего + Оффлайн Pass & Play)
import React, { useState } from 'react';
import { mafiaOnlineSocket, mafiaOnlinePlayerId } from '../../utils/mafiaOnlineSocket';
import { useFirebaseRoom } from '../../utils/useFirebaseRoom';
import { resolveNight, checkWinCondition } from '../../utils/gameEngine';

import MafiaOnlineHome from './MafiaOnlineHome';
import MafiaOnlinePlayerLobby from './MafiaOnlinePlayerLobby';
import MafiaOnlineHostLobby from './MafiaOnlineHostLobby';
import MafiaOnlinePlayerGameScreen from './MafiaOnlinePlayerGameScreen';

import { Navbar } from '../Navbar';
import { SetupScreen } from '../SetupScreen';
import DealingPhase from '../DealingPhase';
import { NightPhase } from '../NightPhase';
import { MorningSummary } from '../MorningSummary';
import { DayPhase } from '../DayPhase';
import { RulesModal } from '../RulesModal';
import { GameLogModal } from '../GameLogModal';
import { VictoryModal } from '../VictoryModal';
import GameHeader from '../common/GameHeader';
import ExitConfirmModal from '../common/ExitConfirmModal';
import '../../App.css';

export default function MafiaApp({ onBackToHub, initialSubMode = null, initialRoomCode = '' }) {
  const [mafiaSubMode, setMafiaSubMode] = useState(initialSubMode);
  const [showMafiaExitModal, setShowMafiaExitModal] = useState(false);
  const [mafiaExitAction, setMafiaExitAction] = useState('menu'); // 'menu' | 'reset'

  // Состояния оффлайн/онлайн пульта ведущего
  const [gameState, setGameState] = useState({ phase: 'setup', round: 1 });
  const [players, setPlayers] = useState([]);
  const [nightResult, setNightResult] = useState(null);
  const [lastNightActions, setLastNightActions] = useState({});
  const [gameLogs, setGameLogs] = useState([]);
  const [victoryInfo, setVictoryInfo] = useState(null);
  const [gameSettings, setGameSettings] = useState({
    noKillFirstNight: true,
    noKillDay1: true
  });
  const [isRulesOpen, setIsRulesOpen] = useState(false);
  const [isLogOpen, setIsLogOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const {
    roomData: mafiaOnlineRoomData,
    errorMessage: mafiaOnlineErrorMessage,
    setErrorMessage: setMafiaOnlineErrorMessage,
    leaveRoom: leaveMafiaRoom
  } = useFirebaseRoom({
    adapter: mafiaOnlineSocket,
    playerId: mafiaOnlinePlayerId,
    storageKey: 'current_mafia_online_room_code',
    onRoomCreated: () => setMafiaSubMode('online'),
    onRoomJoined: () => setMafiaSubMode('online'),
    onRoomUpdate: (data) => {
      if (data?.code) setMafiaSubMode('online');
      // Если я хост и игра только что запустилась из лобби — синхронизируем локальный пульт ведущего
      if (data?.isHost && data?.game?.status === 'PLAYING' && data.players) {
        const gamePlayers = data.players.filter(p => !p.isHost);
        setPlayers(prev => {
          if (gamePlayers.length > 0 && prev.length === 0) {
            setGameState({
              phase: data.game.phase || 'night',
              round: data.game.round || 1
            });
            return gamePlayers;
          }
          return prev;
        });
      }
    },
    onReconnectFailed: () => setMafiaSubMode(null),
    onLeave: () => setMafiaSubMode(null)
  });

  const addLog = (phase, text) => {
    setGameLogs(prev => [{ phase, text, time: new Date().toLocaleTimeString() }, ...prev]);
  };

  const handleStartGame = (initialPlayers, settings = {}) => {
    setPlayers(initialPlayers);
    setGameSettings(settings);
    if (settings.passAndPlayDealing) {
      setGameState({ phase: 'dealing', round: 1 });
      addLog('Раздача ролей', 'Игроки по очереди смотрят свои роли (Pass & Play).');
    } else {
      setGameState({ phase: 'night', round: 1 });
      addLog('Начало игры', `Партия началась! Участников: ${initialPlayers.length}.`);
    }
  };

  const handleDealingComplete = () => {
    setGameState({ phase: 'night', round: 1 });
    addLog('Ночь #1', 'Все роли розданы. Город засыпает...');
  };

  const handleFinishNight = (nightActions) => {
    setLastNightActions(nightActions);
    const result = resolveNight(players, nightActions);
    setPlayers(result.updatedPlayers);
    setNightResult(result);
    setGameState(prev => ({ ...prev, phase: 'morning' }));
    result.logs.forEach(logText => addLog(`Ночь #${gameState.round}`, logText));
    const win = checkWinCondition(result.updatedPlayers);
    if (win) {
      setVictoryInfo(win);
      addLog('Финал игры', `${win.title} — ${win.reason}`);
    }

    if (mafiaOnlineRoomData?.isHost) {
      mafiaOnlineSocket.emit('sync_host_game_state', {
        phase: 'morning',
        round: gameState.round,
        nightResult: result,
        winner: win?.winner || null,
        players: result.updatedPlayers
      });
    }
  };

  const handleProceedToDay = () => {
    const win = checkWinCondition(players);
    if (win) {
      setVictoryInfo(win);
      if (mafiaOnlineRoomData?.isHost) {
        mafiaOnlineSocket.emit('sync_host_game_state', {
          phase: 'game_over',
          winner: win.winner
        });
      }
      return;
    }
    setGameState(prev => ({ ...prev, phase: 'day' }));
    addLog(`День #${gameState.round}`, 'Город проснулся. Начало обсуждения и голосования.');

    if (mafiaOnlineRoomData?.isHost) {
      mafiaOnlineSocket.emit('sync_host_game_state', {
        phase: 'day',
        round: gameState.round
      });
    }
  };

  const handleFinishDay = () => {
    const win = checkWinCondition(players);
    if (win) {
      setVictoryInfo(win);
      addLog('Финал игры', `${win.title} — ${win.reason}`);
      if (mafiaOnlineRoomData?.isHost) {
        mafiaOnlineSocket.emit('sync_host_game_state', {
          phase: 'game_over',
          winner: win.winner
        });
      }
      return;
    }
    setGameState(prev => ({ phase: 'night', round: prev.round + 1 }));
    addLog(`День #${gameState.round}`, 'Дневное собрание закрыто. Город засыпает...');

    if (mafiaOnlineRoomData?.isHost) {
      mafiaOnlineSocket.emit('sync_host_game_state', {
        phase: 'night',
        round: gameState.round + 1,
        players
      });
    }
  };

  const handleSetPlayersSynced = (newPlayersOrUpdater) => {
    setPlayers(prev => {
      const next = typeof newPlayersOrUpdater === 'function' ? newPlayersOrUpdater(prev) : newPlayersOrUpdater;
      if (mafiaOnlineRoomData?.isHost) {
        mafiaOnlineSocket.emit('sync_host_game_state', { players: next });
      }
      return next;
    });
  };

  const handleKamikazeWin = (kamikazePlayer) => {
    const win = {
      winner: 'kamikaze',
      title: 'Победа Камикадзе (Шута)!',
      color: '#ec4899',
      reason: `Игрок №${kamikazePlayer.number} (${kamikazePlayer.name}) спровоцировал город и был казнен на дневном суде, выполнив свою цель!`
    };
    setVictoryInfo(win);
    addLog('Финал игры', win.reason);

    if (mafiaOnlineRoomData?.isHost) {
      mafiaOnlineSocket.emit('sync_host_game_state', {
        phase: 'game_over',
        winner: 'kamikaze'
      });
    }
  };

  const handleConfirmMafiaExit = () => {
    setShowMafiaExitModal(false);
    setGameState({ phase: 'setup', round: 1 });
    setPlayers([]);
    setNightResult(null);
    setVictoryInfo(null);
    setGameLogs([]);
    if (mafiaOnlineRoomData?.isHost) {
      leaveMafiaRoom(true);
    }
    if (mafiaExitAction === 'menu') {
      setMafiaSubMode(null);
      onBackToHub();
    }
  };

  const handleResetMafia = () => {
    setMafiaExitAction('reset');
    setShowMafiaExitModal(true);
  };

  const handleMafiaBack = () => {
    if (gameState.phase === 'setup' && !mafiaOnlineRoomData?.isHost) {
      onBackToHub();
    } else {
      setMafiaExitAction('menu');
      setShowMafiaExitModal(true);
    }
  };

  // 1. Выбор режима входа
  if (!mafiaSubMode && !mafiaOnlineRoomData) {
    return (
      <MafiaOnlineHome
        onBackToHub={onBackToHub}
        onSelectOfflineMode={() => setMafiaSubMode('offline')}
        errorMessage={mafiaOnlineErrorMessage}
        setErrorMessage={setMafiaOnlineErrorMessage}
        initialRoomCode={initialRoomCode}
      />
    );
  }

  // 2. Игрок или Хост находится в онлайн-комнате
  if (mafiaOnlineRoomData) {
    if (mafiaOnlineRoomData.game?.status === 'LOBBY') {
      if (mafiaOnlineRoomData.isHost) {
        return (
          <MafiaOnlineHostLobby
            roomData={mafiaOnlineRoomData}
            myPlayer={mafiaOnlineRoomData.myPlayer}
            onLeaveRoom={leaveMafiaRoom}
          />
        );
      }
      return (
        <MafiaOnlinePlayerLobby
          roomData={mafiaOnlineRoomData}
          myPlayer={mafiaOnlineRoomData.myPlayer}
          onLeaveRoom={leaveMafiaRoom}
        />
      );
    }

    if (mafiaOnlineRoomData.game?.status === 'PLAYING' && !mafiaOnlineRoomData.isHost) {
      return (
        <MafiaOnlinePlayerGameScreen
          roomData={mafiaOnlineRoomData}
          myPlayer={mafiaOnlineRoomData.myPlayer}
          onLeaveRoom={leaveMafiaRoom}
        />
      );
    }
  }

  // 3. Пульт ведущего
  return (
    <div className="app-container">
      <GameHeader
        onBack={handleMafiaBack}
        backLabel="В меню"
        title="МАФИЯ"
        icon="🎭"
        badge={mafiaOnlineRoomData?.isHost ? `Комната №${mafiaOnlineRoomData.code}` : 'Пульт ведущего'}
      />

      {gameState.phase !== 'dealing' && (
        <Navbar
          gameState={gameState}
          players={players}
          onOpenRules={() => setIsRulesOpen(true)}
          onOpenLog={() => setIsLogOpen(true)}
          onResetGame={handleResetMafia}
          isMuted={isMuted}
          setIsMuted={setIsMuted}
        />
      )}

      <main className="main-content">
        {gameState.phase === 'setup' && (
          <SetupScreen onStartGame={handleStartGame} />
        )}

        {gameState.phase === 'dealing' && (
          <DealingPhase
            players={players}
            onDealingComplete={handleDealingComplete}
            onCancel={() => setGameState({ phase: 'setup', round: 1 })}
          />
        )}

        {gameState.phase === 'night' && (
          <NightPhase
            round={gameState.round}
            players={players}
            onFinishNight={handleFinishNight}
            previousNightActions={lastNightActions}
            settings={gameSettings}
          />
        )}

        {gameState.phase === 'morning' && nightResult && (
          <MorningSummary
            round={gameState.round}
            nightResult={nightResult}
            players={players}
            setPlayers={handleSetPlayersSynced}
            onProceedToDay={handleProceedToDay}
          />
        )}

        {gameState.phase === 'day' && (
          <DayPhase
            round={gameState.round}
            players={players}
            setPlayers={handleSetPlayersSynced}
            onFinishDay={handleFinishDay}
            onKamikazeWin={handleKamikazeWin}
            settings={gameSettings}
          />
        )}
      </main>

      <RulesModal isOpen={isRulesOpen} onClose={() => setIsRulesOpen(false)} />
      <GameLogModal isOpen={isLogOpen} onClose={() => setIsLogOpen(false)} logs={gameLogs} />
      <VictoryModal
        victoryInfo={victoryInfo}
        players={players}
        onRestart={() => {
          setVictoryInfo(null);
          if (mafiaOnlineRoomData?.isHost) {
            mafiaOnlineSocket.emit('reset_to_lobby');
          } else {
            setGameState({ phase: 'setup', round: 1 });
          }
        }}
      />

      <ExitConfirmModal
        isOpen={showMafiaExitModal}
        onClose={() => setShowMafiaExitModal(false)}
        onConfirm={handleConfirmMafiaExit}
        isHost={true}
        customTitle={mafiaExitAction === 'menu' ? 'Выйти в главное меню?' : 'Сбросить текущую партию?'}
        customDesc="Текущая рассадка, ночные действия и роли игроков будут сброшены. Чтобы подтвердить выход, нажмите кнопку еще раз."
      />
    </div>
  );
}
