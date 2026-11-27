import React, { useState, lazy, Suspense, useCallback } from 'react';
import LandingHub from './components/landing/LandingHub';

// Динамическая загрузка каждой игры по требованию (ускоряет первый экран в разы)
const loadSpyGame = () => import('./components/spy/SpyGame');
const loadTrapwordsApp = () => import('./components/trapwords/TrapwordsApp');
const loadBunkerApp = () => import('./components/bunker/BunkerApp');
const loadDeceptionApp = () => import('./components/deception/DeceptionApp');
const loadStickersApp = () => import('./components/stickers/StickersApp');
const loadDanetkiApp = () => import('./components/danetki/DanetkiApp');
const loadMafiaApp = () => import('./components/mafia_online/MafiaApp');

const SpyGame = lazy(loadSpyGame);
const TrapwordsApp = lazy(loadTrapwordsApp);
const BunkerApp = lazy(loadBunkerApp);
const DeceptionApp = lazy(loadDeceptionApp);
const StickersApp = lazy(loadStickersApp);
const DanetkiApp = lazy(loadDanetkiApp);
const MafiaApp = lazy(loadMafiaApp);

const GAME_LOADERS = {
  spy: loadSpyGame,
  party: loadTrapwordsApp,
  bunker: loadBunkerApp,
  deception: loadDeceptionApp,
  stickers: loadStickersApp,
  danetki: loadDanetkiApp,
  mafia: loadMafiaApp
};

function detectInitialRoute() {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('bunker_room')) return { mode: 'bunker', code: params.get('bunker_room'), sub: null };
    if (params.get('crime_room')) return { mode: 'deception', code: params.get('crime_room'), sub: null };
    if (params.get('mafia_room')) return { mode: 'mafia', code: params.get('mafia_room'), sub: null };
    if (params.get('stickers_room')) return { mode: 'stickers', code: params.get('stickers_room'), sub: null };
    if (params.get('danetki_room')) return { mode: 'danetki', code: params.get('danetki_room'), sub: null };
    if (params.get('room') || params.get('trapwords_room')) {
      return { mode: 'party', code: params.get('room') || params.get('trapwords_room'), sub: null };
    }

    // Автоматическое возвращение в активную комнату после перезагрузки страницы
    if (sessionStorage.getItem('current_bunker_room_code')) return { mode: 'bunker', code: '', sub: null };
    if (sessionStorage.getItem('current_deception_room_code')) return { mode: 'deception', code: '', sub: null };
    if (sessionStorage.getItem('current_mafia_online_room_code')) return { mode: 'mafia', code: '', sub: 'online' };
    if (sessionStorage.getItem('current_stickers_room_code')) return { mode: 'stickers', code: '', sub: null };
    if (sessionStorage.getItem('current_danetki_room_code')) return { mode: 'danetki', code: '', sub: null };
    if (sessionStorage.getItem('current_room_code')) return { mode: 'party', code: '', sub: null };
  } catch {
    // ignore storage / URL parsing errors
  }
  return { mode: 'menu', code: '', sub: null };
}

function GameLoadingFallback() {
  return (
    <div className="min-h-[100dvh] bg-[#060913] text-slate-100 flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center text-3xl mb-4 shadow-xl shadow-amber-500/10">
        🎲
      </div>
      <div className="w-9 h-9 border-3 border-amber-500/20 border-t-amber-400 rounded-full animate-spin mb-3" />
      <div className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
        Загрузка игрового модуля...
      </div>
    </div>
  );
}

export function App() {
  const [initialRoute] = useState(() => detectInitialRoute());
  const [appMode, setAppMode] = useState(initialRoute.mode);
  const [initialRoomCode, setInitialRoomCode] = useState(initialRoute.code);

  const handleSelectGame = useCallback((gameId, roomCode = '') => {
    setInitialRoomCode(roomCode || '');
    setAppMode(gameId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleBackToHub = useCallback(() => {
    setInitialRoomCode('');
    setAppMode('menu');
    try {
      if (window.history && window.location.search) {
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    } catch {
      // ignore history errors
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handlePreloadGame = useCallback((gameId) => {
    const loader = GAME_LOADERS[gameId];
    if (loader) {
      loader().catch(() => {});
    }
  }, []);

  if (appMode === 'menu') {
    return (
      <LandingHub
        onSelectGame={handleSelectGame}
        onPreloadGame={handlePreloadGame}
      />
    );
  }

  return (
    <Suspense fallback={<GameLoadingFallback />}>
      {appMode === 'spy' && (
        <div className="relative min-h-[100dvh] bg-slate-950">
          <SpyGame onBackToHub={handleBackToHub} />
        </div>
      )}

      {appMode === 'party' && (
        <TrapwordsApp onBackToHub={handleBackToHub} initialRoomCode={initialRoomCode} />
      )}

      {appMode === 'bunker' && (
        <BunkerApp onBackToHub={handleBackToHub} initialRoomCode={initialRoomCode} />
      )}

      {appMode === 'deception' && (
        <DeceptionApp onBackToHub={handleBackToHub} initialRoomCode={initialRoomCode} />
      )}

      {appMode === 'stickers' && (
        <StickersApp onBackToHub={handleBackToHub} initialRoomCode={initialRoomCode} />
      )}

      {appMode === 'danetki' && (
        <div className="relative min-h-[100dvh] bg-slate-950">
          <DanetkiApp onBackToHub={handleBackToHub} initialRoomCode={initialRoomCode} />
        </div>
      )}

      {appMode === 'mafia' && (
        <MafiaApp
          onBackToHub={handleBackToHub}
          initialSubMode={initialRoute.sub}
          initialRoomCode={initialRoomCode}
        />
      )}
    </Suspense>
  );
}

export default App;
