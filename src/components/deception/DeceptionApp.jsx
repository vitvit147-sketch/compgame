// src/components/deception/DeceptionApp.jsx - Модуль игры «Криминалист» с ленивой загрузкой
import React from 'react';
import { deceptionSocket, deceptionPlayerId } from '../../utils/deceptionSocket';
import { useFirebaseRoom } from '../../utils/useFirebaseRoom';
import DeceptionHome from './DeceptionHome';
import DeceptionLobby from './DeceptionLobby';
import DeceptionNightScreen from './DeceptionNightScreen';
import DeceptionScientistSetup from './DeceptionScientistSetup';
import DeceptionBoardScreen from './DeceptionBoardScreen';
import DeceptionFinaleScreen from './DeceptionFinaleScreen';

export default function DeceptionApp({ onBackToHub, initialRoomCode = '' }) {
  const { roomData, errorMessage, setErrorMessage, leaveRoom } = useFirebaseRoom({
    adapter: deceptionSocket,
    playerId: deceptionPlayerId,
    storageKey: 'current_deception_room_code'
  });

  if (!roomData) {
    return (
      <DeceptionHome
        onBackToHub={onBackToHub}
        errorMessage={errorMessage}
        setErrorMessage={setErrorMessage}
        initialRoomCode={initialRoomCode}
      />
    );
  }

  const crimePhase = roomData.game?.phase || 'LOBBY';

  return (
    <div className="relative min-h-[100dvh] bg-slate-950">
      {crimePhase === 'LOBBY' && (
        <DeceptionLobby
          roomData={roomData}
          myPlayer={roomData.myPlayer}
          isHost={roomData.isHost}
          onLeaveRoom={leaveRoom}
        />
      )}

      {crimePhase === 'NIGHT' && (
        <DeceptionNightScreen
          roomData={roomData}
          myPlayer={roomData.myPlayer}
          isHost={roomData.isHost}
          onLeaveRoom={leaveRoom}
        />
      )}

      {crimePhase === 'SCIENTIST_SETUP' && (
        <DeceptionScientistSetup
          roomData={roomData}
          myPlayer={roomData.myPlayer}
          isHost={roomData.isHost}
          onLeaveRoom={leaveRoom}
        />
      )}

      {crimePhase === 'DISCUSSION' && (
        <DeceptionBoardScreen
          roomData={roomData}
          myPlayer={roomData.myPlayer}
          isHost={roomData.isHost}
          onLeaveRoom={leaveRoom}
        />
      )}

      {(crimePhase === 'WITNESS_GUESS' || crimePhase === 'GAME_OVER') && (
        <DeceptionFinaleScreen
          roomData={roomData}
          myPlayer={roomData.myPlayer}
          isHost={roomData.isHost}
          onExitToHome={leaveRoom}
        />
      )}
    </div>
  );
}
