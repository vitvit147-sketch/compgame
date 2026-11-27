// src/components/bunker/BunkerApp.jsx - Модуль игры «Бункер 3.1» с ленивой загрузкой
import React from 'react';
import { bunkerSocket, bunkerPlayerId } from '../../utils/bunkerSocket';
import { useFirebaseRoom } from '../../utils/useFirebaseRoom';
import BunkerHome from './BunkerHome';
import BunkerLobby from './BunkerLobby';
import BunkerCatastropheScreen from './BunkerCatastropheScreen';
import BunkerGameScreen from './BunkerGameScreen';
import BunkerVotingScreen from './BunkerVotingScreen';
import BunkerFinaleScreen from './BunkerFinaleScreen';

export default function BunkerApp({ onBackToHub, initialRoomCode = '' }) {
  const { roomData, errorMessage, setErrorMessage, leaveRoom } = useFirebaseRoom({
    adapter: bunkerSocket,
    playerId: bunkerPlayerId,
    storageKey: 'current_bunker_room_code'
  });

  if (!roomData) {
    return (
      <BunkerHome
        onBackToHub={onBackToHub}
        errorMessage={errorMessage}
        setErrorMessage={setErrorMessage}
        initialRoomCode={initialRoomCode}
      />
    );
  }

  const bunkerPhase = roomData.game?.phase || 'LOBBY';

  return (
    <div className="relative min-h-[100dvh] bg-slate-950">
      {bunkerPhase === 'LOBBY' && (
        <BunkerLobby
          roomData={roomData}
          myPlayer={roomData.myPlayer}
          isHost={roomData.isHost}
          onLeaveRoom={leaveRoom}
        />
      )}

      {bunkerPhase === 'CATASTROPHE' && (
        <BunkerCatastropheScreen
          roomData={roomData}
          myPlayer={roomData.myPlayer}
          isHost={roomData.isHost}
          onLeaveRoom={leaveRoom}
        />
      )}

      {bunkerPhase === 'ROUND_DISCUSS' && (
        <BunkerGameScreen
          roomData={roomData}
          myPlayer={roomData.myPlayer}
          isHost={roomData.isHost}
          onLeaveRoom={leaveRoom}
        />
      )}

      {(bunkerPhase === 'VOTING' || bunkerPhase === 'VOTE_RESULT') && (
        <BunkerVotingScreen
          roomData={roomData}
          myPlayer={roomData.myPlayer}
          isHost={roomData.isHost}
          onLeaveRoom={leaveRoom}
        />
      )}

      {bunkerPhase === 'FINALE' && (
        <BunkerFinaleScreen
          roomData={roomData}
          myPlayer={roomData.myPlayer}
          isHost={roomData.isHost}
          onExitToHome={leaveRoom}
        />
      )}
    </div>
  );
}
