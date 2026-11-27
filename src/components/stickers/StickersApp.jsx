// src/components/stickers/StickersApp.jsx - Корневой контроллер игры «Стикеры» с ленивой загрузкой
import React from 'react';
import { stickersSocket, stickersPlayerId } from '../../utils/stickersSocket';
import { useFirebaseRoom } from '../../utils/useFirebaseRoom';
import StickersHome from './StickersHome';
import StickersLobby from './StickersLobby';
import StickersNamingScreen from './StickersNamingScreen';
import StickersGameScreen from './StickersGameScreen';
import StickersFinaleScreen from './StickersFinaleScreen';

export default function StickersApp({ onBackToHub, initialRoomCode = '' }) {
  const { roomData, errorMessage, setErrorMessage, leaveRoom } = useFirebaseRoom({
    adapter: stickersSocket,
    playerId: stickersPlayerId,
    storageKey: 'current_stickers_room_code'
  });

  if (!roomData) {
    return (
      <StickersHome
        onBackToHub={onBackToHub}
        errorMessage={errorMessage}
        setErrorMessage={setErrorMessage}
        initialRoomCode={initialRoomCode}
      />
    );
  }

  const { status } = roomData;

  return (
    <div className="relative min-h-[100dvh] bg-slate-950">
      {status === 'LOBBY' && <StickersLobby roomData={roomData} onLeaveRoom={leaveRoom} />}
      {status === 'NAMING' && <StickersNamingScreen roomData={roomData} onLeaveRoom={leaveRoom} />}
      {status === 'PLAYING' && <StickersGameScreen roomData={roomData} onLeaveRoom={leaveRoom} />}
      {status === 'FINALE' && <StickersFinaleScreen roomData={roomData} onLeaveRoom={leaveRoom} />}
      {!['LOBBY', 'NAMING', 'PLAYING', 'FINALE'].includes(status) && (
        <StickersLobby roomData={roomData} onLeaveRoom={leaveRoom} />
      )}
    </div>
  );
}
