// src/components/trapwords/TrapwordsApp.jsx - Модуль игры «Слова-Мины» с ленивой загрузкой
import React from 'react';
import { socket, playerId } from '../../utils/socket';
import { useFirebaseRoom } from '../../utils/useFirebaseRoom';
import HomeScreen from './HomeScreen';
import LobbyScreen from './LobbyScreen';
import SettingTrapsScreen from './SettingTrapsScreen';
import ExplainingScreen from './ExplainingScreen';
import RoundResultScreen from './RoundResultScreen';
import GameOverScreen from './GameOverScreen';

export default function TrapwordsApp({ onBackToHub, initialRoomCode = '' }) {
  const { roomData, errorMessage, setErrorMessage, leaveRoom } = useFirebaseRoom({
    adapter: socket,
    playerId,
    storageKey: 'current_room_code'
  });

  if (!roomData) {
    return (
      <HomeScreen
        onSelectMafiaMode={onBackToHub}
        errorMessage={errorMessage}
        setErrorMessage={setErrorMessage}
        initialRoomCode={initialRoomCode}
      />
    );
  }

  const gamePhase = roomData.game?.phase || 'LOBBY';

  return (
    <div className="relative min-h-[100dvh] bg-slate-950">
      {gamePhase === 'LOBBY' && (
        <LobbyScreen
          roomData={roomData}
          myPlayer={roomData.myPlayer}
          isHost={roomData.isHost}
          onLeaveRoom={leaveRoom}
        />
      )}

      {gamePhase === 'SETTING_TRAPS' && (
        <SettingTrapsScreen
          roomData={roomData}
          myPlayer={roomData.myPlayer}
          isHost={roomData.isHost}
          onLeaveRoom={leaveRoom}
        />
      )}

      {gamePhase === 'EXPLAINING' && (
        <ExplainingScreen
          roomData={roomData}
          myPlayer={roomData.myPlayer}
          isHost={roomData.isHost}
          onLeaveRoom={leaveRoom}
        />
      )}

      {gamePhase === 'ROUND_RESULT' && (
        <RoundResultScreen
          roomData={roomData}
          myPlayer={roomData.myPlayer}
          isHost={roomData.isHost}
          onLeaveRoom={leaveRoom}
        />
      )}

      {gamePhase === 'GAME_OVER' && (
        <GameOverScreen
          roomData={roomData}
          myPlayer={roomData.myPlayer}
          isHost={roomData.isHost}
          onExitToHome={leaveRoom}
        />
      )}
    </div>
  );
}
