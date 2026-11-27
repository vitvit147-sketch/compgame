// src/utils/useFirebaseRoom.js - Унифицированный хук подключения к онлайн-комнатам Firebase
import { useState, useEffect, useCallback, useRef } from 'react';

function clearUrlSearch() {
  try {
    if (window.history && window.location.search) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  } catch {
    // ignore history errors
  }
}

export function useFirebaseRoom({
  adapter,
  playerId,
  storageKey,
  onRoomCreated,
  onRoomJoined,
  onRoomUpdate,
  onReconnectFailed,
  onLeave
}) {
  const [roomData, setRoomData] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Стабилизируем колбэки через ref, чтобы не переподписываться при каждом рендере
  const callbacksRef = useRef({
    onRoomCreated,
    onRoomJoined,
    onRoomUpdate,
    onReconnectFailed,
    onLeave
  });
  callbacksRef.current = {
    onRoomCreated,
    onRoomJoined,
    onRoomUpdate,
    onReconnectFailed,
    onLeave
  };

  useEffect(() => {
    const handleCreated = ({ roomCode }) => {
      try {
        sessionStorage.setItem(storageKey, roomCode);
      } catch {
        // ignore storage errors
      }
      setErrorMessage('');
      callbacksRef.current.onRoomCreated?.(roomCode);
    };

    const handleJoined = ({ roomCode }) => {
      try {
        sessionStorage.setItem(storageKey, roomCode);
      } catch {
        // ignore storage errors
      }
      setErrorMessage('');
      callbacksRef.current.onRoomJoined?.(roomCode);
    };

    const handleUpdate = (data) => {
      setRoomData(data);
      if (data?.code) {
        try {
          sessionStorage.setItem(storageKey, data.code);
        } catch {
          // ignore storage errors
        }
      }
      callbacksRef.current.onRoomUpdate?.(data);
    };

    const handleError = ({ message }) => {
      setErrorMessage(message || 'Ошибка соединения с комнатой');
    };

    const handleReconnectFailed = () => {
      try {
        sessionStorage.removeItem(storageKey);
      } catch {
        // ignore storage errors
      }
      setRoomData(null);
      clearUrlSearch();
      callbacksRef.current.onReconnectFailed?.();
    };

    adapter.on('room_created', handleCreated);
    adapter.on('room_joined', handleJoined);
    adapter.on('room_update', handleUpdate);
    adapter.on('error_message', handleError);
    adapter.on('reconnect_failed', handleReconnectFailed);

    try {
      const savedCode = sessionStorage.getItem(storageKey);
      if (savedCode) {
        adapter.emit('reconnect_player', { roomCode: savedCode, playerId });
      }
    } catch {
      // ignore storage errors
    }

    return () => {
      adapter.off('room_created', handleCreated);
      adapter.off('room_joined', handleJoined);
      adapter.off('room_update', handleUpdate);
      adapter.off('error_message', handleError);
      adapter.off('reconnect_failed', handleReconnectFailed);
    };
  }, [adapter, playerId, storageKey]);

  const leaveRoom = useCallback((isHost = false) => {
    adapter.leaveRoom(isHost);
    try {
      sessionStorage.removeItem(storageKey);
    } catch {
      // ignore storage errors
    }
    setRoomData(null);
    setErrorMessage('');
    clearUrlSearch();
    callbacksRef.current.onLeave?.();
  }, [adapter, storageKey]);

  return {
    roomData,
    errorMessage,
    setErrorMessage,
    leaveRoom
  };
}
