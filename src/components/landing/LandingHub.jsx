// src/components/landing/LandingHub.jsx - Главный лендинг и хаб запуска всех 7 игр
import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  ChevronRight,
  ChevronDown,
  Smartphone,
  Globe,
  Users,
  Clock,
  Play,
  BookOpen,
  QrCode,
  Zap,
  ShieldCheck,
  Compass,
  Hash,
  Layers,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';
import {
  GAMES_CATALOG,
  PLATFORM_STATS,
  SCENARIO_MATCHES,
  FAQ_ITEMS
} from '../../data/gamesCatalog';
import HighlightText from '../common/HighlightText';
import GameDetailsModal from './GameDetailsModal';
import QuickJoinModal from './QuickJoinModal';

const FILTER_TABS = [
  { id: 'all', label: 'Все игры', count: 7 },
  { id: 'online', label: 'Со смартфонов', count: 6 },
  { id: 'local', label: 'На 1 телефоне', count: 3 },
  { id: 'detective', label: 'Детектив и блеф', count: 4 },
  { id: 'words', label: 'Слова и юмор', count: 3 }
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    icon: Compass,
    title: 'Выбираете игру',
    desc: 'Прикидываете *вайб вечера* по карточкам и жмёте *«Играть»*.'
  },
  {
    step: '02',
    icon: QrCode,
    title: 'Делитесь кодом',
    desc: 'Хост открывает стол и показывает друзьям *QR* или *4-значный PIN*.'
  },
  {
    step: '03',
    icon: Zap,
    title: 'Начинается замес',
    desc: 'Роли, ловушки и голосование *сразу на экранах*, без аккаунтов и лишних кликов.'
  }
];

export default function LandingHub({ onSelectGame, onPreloadGame }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedGuideGame, setSelectedGuideGame] = useState(null);
  const [expandedGameGuideId, setExpandedGameGuideId] = useState('mafia');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [showQuickJoin, setShowQuickJoin] = useState(false);

  const filteredGames = useMemo(() => {
    if (activeFilter === 'all') return GAMES_CATALOG;
    if (activeFilter === 'online') return GAMES_CATALOG.filter(g => g.modes.includes('online'));
    if (activeFilter === 'local') return GAMES_CATALOG.filter(g => g.modes.includes('local'));
    return GAMES_CATALOG.filter(g => g.genres.includes(activeFilter));
  }, [activeFilter]);

  const handlePlay = (gameId, roomCode = '') => {
    setSelectedGuideGame(null);
    setShowQuickJoin(false);
    onSelectGame(gameId, roomCode);
  };

  return (
    <div className="min-h-[100dvh] bg-[#060913] text-slate-100 relative overflow-x-clip selection:bg-amber-500 selection:text-black">
      {/* Фоновые декоративные свечения и сетка */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[440px] rounded-full bg-amber-500/10 blur-[120px]" />
        <div className="absolute top-[36%] -left-40 w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[130px]" />
        <div className="absolute bottom-0 -right-32 w-[480px] h-[480px] rounded-full bg-emerald-500/8 blur-[130px]" />
        <div className="absolute inset-0 bg-grid-pattern opacity-65" />
      </div>

      {/* ================================================================= */}
      {/* STICKY НАВИГАЦИЯ (ШАПКА)                                         */}
      {/* ================================================================= */}
      <header className="sticky top-0 z-40 bg-[#060913]/85 backdrop-blur-xl border-b border-slate-800/80 pt-[env(safe-area-inset-top,0px)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center text-xl shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
              🎲
            </div>
            <div className="leading-tight">
              <div className="font-display text-sm sm:text-base font-black tracking-tight text-white">
                PARTY HUB
              </div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                7 игр для компании
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-300">
            <a href="#games" className="hover:text-amber-400 transition-colors">Каталог игр</a>
            <a href="#guides" className="hover:text-amber-400 transition-colors">Как играть</a>
            <a href="#scenarios" className="hover:text-amber-400 transition-colors">Подбор</a>
            <a href="#how-it-works" className="hover:text-amber-400 transition-colors">Вход по коду</a>
            <a href="#faq" className="hover:text-amber-400 transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowQuickJoin(true)}
              className="min-h-[40px] px-3 sm:px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/90 text-slate-200 text-xs font-extrabold flex items-center gap-1.5 active:scale-95 touch-manipulation"
            >
              <Hash className="w-3.5 h-3.5 text-amber-400" />
              <span>Войти по коду</span>
            </button>
            <a
              href="#games"
              className="hidden sm:inline-flex min-h-[40px] px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider items-center gap-1.5 shadow-md shadow-amber-500/20 active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Играть</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* ================================================================= */}
        {/* HERO SECTION                                                      */}
        {/* ================================================================= */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-14 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Левая колонка: Главный посыл и быстрые действия */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/12 border border-amber-500/30 text-amber-300 text-xs font-extrabold uppercase tracking-wider shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Собери друзей и погнали</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-black tracking-tight text-white leading-[1.12]">
                Настолки для тусовки{' '}
                <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                  без коробок и лишней мороки
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                <HighlightText
                  text="Не нужно раскладывать карточки или заставлять всех качать приложения. Кто-то один создаёт стол, остальные залетают по *4-значному коду*. А если связи нет вообще, три игры спокойно работают *на одном телефоне*."
                  highlightClass="text-amber-300 font-extrabold"
                />
              </p>

              {/* Главные CTA */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
                <a
                  href="#games"
                  className="min-h-[56px] px-7 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-sm sm:text-base uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-2xl shadow-amber-500/25 active:scale-98 touch-manipulation"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>Выбрать игру</span>
                </a>

                <button
                  type="button"
                  onClick={() => setShowQuickJoin(true)}
                  className="min-h-[56px] px-6 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/90 text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 active:scale-98 touch-manipulation"
                >
                  <Hash className="w-5 h-5 text-sky-400" />
                  <span>Ввести код комнаты</span>
                </button>
              </div>

              {/* Короткие карточки преимуществ */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {PLATFORM_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-3.5 rounded-2xl bg-slate-900/75 border border-slate-800/90 text-left backdrop-blur-sm"
                  >
                    <div className="font-display text-lg sm:text-xl font-black text-white">
                      {stat.value}
                    </div>
                    <div className="text-xs font-bold text-amber-400 mt-0.5">{stat.label}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">{stat.hint}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Правая колонка: Витрина карт Мафии + быстрый запуск */}
            <div className="lg:col-span-5">
              <div className="relative p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-slate-900/95 via-[#0f1628] to-slate-950 border border-slate-700/70 shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/35 text-purple-300 text-[11px] font-black uppercase tracking-wider">
                    <Sparkles className="w-3 h-3" />
                    Карты ролей Мафии
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-400">PIN / QR / 1 экран</span>
                </div>

                {/* Веер арт-карт Мафии */}
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3 my-2">
                  {[
                    { src: '/assets/roles/sheriff.webp', name: 'Шериф', role: 'Город', tilt: '-rotate-2' },
                    { src: '/assets/roles/don.webp', name: 'Дон Мафии', role: 'Синдикат', tilt: 'translate-y-[-6px] scale-[1.03]' },
                    { src: '/assets/roles/mafioso.webp', name: 'Киллер', role: 'Мафия', tilt: 'rotate-2' }
                  ].map((card) => (
                    <div
                      key={card.name}
                      className={`group relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/15 bg-slate-950 shadow-xl transition-transform duration-300 hover:scale-105 hover:z-10 ${card.tilt}`}
                    >
                      <img
                        src={card.src}
                        alt={card.name}
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/95 via-black/70 to-transparent">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                          {card.role}
                        </div>
                        <div className="text-xs font-black text-white truncate">{card.name}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Быстрый выбор режима */}
                <div className="mt-5 pt-4 border-t border-slate-800/90 space-y-2.5">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Запустить сразу:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'mafia', label: '🎭 Мафия' },
                      { id: 'bunker', label: '☢️ Бункер 3.1' },
                      { id: 'spy', label: '🕵️‍♂️ Шпион' },
                      { id: 'danetki', label: '🧩 Данетки' }
                    ].map((quick) => (
                      <button
                        key={quick.id}
                        type="button"
                        onMouseEnter={() => onPreloadGame?.(quick.id)}
                        onTouchStart={() => onPreloadGame?.(quick.id)}
                        onClick={() => handlePlay(quick.id)}
                        className="px-3.5 py-2 rounded-xl bg-slate-800/90 hover:bg-amber-500 hover:text-slate-950 border border-slate-700 hover:border-amber-400 text-xs font-extrabold text-slate-200 transition-all active:scale-95 touch-manipulation"
                      >
                        {quick.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* КАТАЛОГ ВСЕХ 7 ИГР (ФИЛЬТРЫ + КАРТОЧКИ ЗАПУСКА)                  */}
        {/* ================================================================= */}
        <section id="games" className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="space-y-5 mb-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-400 mb-2">
                  <Layers className="w-4 h-4" />
                  <span>Все игры</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
                  Семь игр на вечер
                </h2>
                <p className="text-sm text-slate-400 mt-1.5 max-w-2xl">
                  Выбирайте любую по настроению или откройте краткие правила, чтобы быстро объяснить друзьям.
                </p>
              </div>
              <div className="text-xs font-mono font-bold text-slate-400 shrink-0">
                Показано: {filteredGames.length} из {GAMES_CATALOG.length}
              </div>
            </div>

            {/* Фильтры форматов и жанров */}
            <div className="flex flex-wrap items-center gap-2">
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-extrabold border transition-all active:scale-95 touch-manipulation flex items-center gap-1.5 ${
                      active
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20'
                        : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className={`px-1.5 py-0.2 rounded-md text-[10px] font-mono ${
                      active ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredGames.map((game, idx) => {
              const isLoneBottom = filteredGames.length === 7 && idx === 6;
              const hlClass = game.accent.highlight || 'text-white font-extrabold';
              return (
                <article
                  key={game.id}
                  onMouseEnter={() => onPreloadGame?.(game.id)}
                  onTouchStart={() => onPreloadGame?.(game.id)}
                  className={`rounded-3xl bg-gradient-to-br ${game.accent.glow} border ${game.accent.border} p-5 sm:p-6 flex flex-col ${
                    isLoneBottom ? 'md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8' : 'justify-between'
                  } shadow-xl transition-all duration-200 group`}
                >
                  <div className={isLoneBottom ? 'lg:flex-1' : ''}>
                    {/* Верхняя строка: Иконка + Бейджи формата */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center text-3xl shrink-0 shadow-inner group-hover:scale-105 transition-transform ${game.accent.iconBg}`}>
                        {game.emoji}
                      </div>
                      <div className="flex flex-wrap justify-end gap-1.5">
                        {game.modes.includes('online') && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/80 border border-slate-700/80 text-[11px] font-bold text-sky-300">
                            <Globe className="w-3 h-3" />
                            Онлайн
                          </span>
                        )}
                        {game.modes.includes('local') && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/80 border border-slate-700/80 text-[11px] font-bold text-amber-300">
                            <Smartphone className="w-3 h-3" />
                            1 экран
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Название и теглайн */}
                    <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 mb-1.5">
                      <span className="inline-flex items-center gap-1 text-slate-300">
                        <Users className="w-3.5 h-3.5" />
                        {game.players}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {game.duration}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-black text-white tracking-tight">
                      {game.title}
                    </h3>
                    <div className={`text-xs font-extrabold mt-0.5 ${game.accent.text}`}>
                      {game.subtitle}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
                      <HighlightText text={game.shortDesc} highlightClass={hlClass} />
                    </p>

                    {/* Теги игры */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {game.metrics.map((m) => (
                        <span
                          key={m}
                          className="px-2.5 py-1 rounded-lg bg-slate-950/70 border border-slate-800/90 text-[11px] font-bold text-slate-300"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Действия */}
                  <div className={`flex items-center gap-2.5 ${
                    isLoneBottom ? 'mt-5 pt-4 border-t border-white/10 lg:mt-0 lg:pt-0 lg:border-t-0 lg:flex-col lg:w-64 lg:shrink-0' : 'mt-5 pt-4 border-t border-white/10'
                  }`}>
                    <button
                      type="button"
                      onClick={() => handlePlay(game.id)}
                      className={`flex-1 w-full min-h-[48px] px-4 py-3 rounded-2xl bg-gradient-to-r ${game.accent.button} font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg active:scale-95 touch-manipulation`}
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>Играть</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedGuideGame(game)}
                      className={`${isLoneBottom ? 'lg:w-full' : ''} min-h-[48px] px-3.5 py-3 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-200 text-xs font-extrabold flex items-center justify-center gap-1.5 active:scale-95 touch-manipulation`}
                      title={`Правила и обзор: ${game.title}`}
                    >
                      <BookOpen className="w-4 h-4 text-slate-400" />
                      <span>Правила</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ================================================================= */}
        {/* ПОДРОБНОЕ ОПИСАНИЕ КАЖДОЙ ИГРЫ НА ЛЕНДИНГЕ (#guides)              */}
        {/* ================================================================= */}
        <section id="guides" className="scroll-mt-20 landing-defer-section max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-400 mb-2">
              <BookOpen className="w-4 h-4" />
              <span>Быстрый разбор</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
              Как устроена каждая игра
            </h2>
            <p className="text-sm text-slate-400 mt-1.5 max-w-2xl">
              Раскройте нужную карточку, чтобы за минуту понять суть, приколы и как проходит партия.
            </p>
          </div>

          <div className="space-y-4">
            {GAMES_CATALOG.map((game, idx) => {
              const isExpanded = expandedGameGuideId === game.id;
              const hlClass = game.accent.highlight || 'text-white font-extrabold';
              return (
                <div
                  key={game.id}
                  onMouseEnter={() => onPreloadGame?.(game.id)}
                  className={`rounded-3xl border transition-all overflow-hidden ${
                    isExpanded
                      ? `bg-gradient-to-br ${game.accent.glow} ${game.accent.border} shadow-2xl`
                      : 'bg-slate-900/65 border-slate-800/90 hover:border-slate-700'
                  }`}
                >
                  {/* Заголовок-аккордеон */}
                  <button
                    type="button"
                    onClick={() => setExpandedGameGuideId(isExpanded ? null : game.id)}
                    aria-expanded={isExpanded}
                    className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left touch-manipulation"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border flex items-center justify-center text-2xl sm:text-3xl shrink-0 ${game.accent.iconBg}`}>
                        {game.emoji}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-slate-500">
                            0{idx + 1}
                          </span>
                          <h3 className="font-display text-lg sm:text-xl font-black text-white">
                            {game.title}
                          </h3>
                          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${game.accent.badge}`}>
                            {game.players}
                          </span>
                          <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-950/80 text-slate-300 border border-slate-800">
                            {game.duration}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-300 mt-1 line-clamp-2 sm:line-clamp-none">
                          {game.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`w-10 h-10 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-center text-slate-300 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-amber-400 border-amber-500/40' : ''
                        }`}
                      >
                        <ChevronDown className="w-5 h-5" />
                      </span>
                    </div>
                  </button>

                  {/* Подробное содержимое игры */}
                  {isExpanded && (
                    <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-white/10 animate-fadeIn">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
                        <div className="lg:col-span-7 space-y-4">
                          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                            <HighlightText text={game.shortDesc} highlightClass={hlClass} />
                          </p>

                          <div className="space-y-2">
                            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                              Почему заходит на ура:
                            </div>
                            {game.highlights.map((h) => (
                              <div key={h} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                                <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${game.accent.text}`} />
                                <span>
                                  <HighlightText text={h} highlightClass={hlClass} />
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="lg:col-span-5 flex flex-col justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-slate-950/75 border border-slate-800/90">
                          <div className="space-y-3">
                            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                              Как идёт партия:
                            </div>
                            {game.howToPlay.map((step, sIdx) => (
                              <div key={step} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                                <span className={`w-5 h-5 rounded-md font-mono font-black text-[11px] flex items-center justify-center shrink-0 bg-slate-900 border border-slate-700 ${game.accent.text}`}>
                                  {sIdx + 1}
                                </span>
                                <span>
                                  <HighlightText text={step} highlightClass={hlClass} />
                                </span>
                              </div>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => handlePlay(game.id)}
                            className={`w-full min-h-[50px] py-3 px-5 rounded-2xl bg-gradient-to-r ${game.accent.button} font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl active:scale-95 touch-manipulation`}
                          >
                            <Play className="w-4 h-4 fill-current" />
                            <span>Запустить «{game.title}»</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ================================================================= */}
        {/* ПОДБОР ПО СЦЕНАРИЮ ВЕЧЕРИНКИ (#scenarios)                         */}
        {/* ================================================================= */}
        <section id="scenarios" className="scroll-mt-20 landing-defer-section max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-400 mb-2">
              <Users className="w-4 h-4" />
              <span>Под разные тусовки</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
              Во что залететь прямо сейчас
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SCENARIO_MATCHES.map((sc) => (
              <div
                key={sc.id}
                className="p-6 rounded-3xl bg-slate-900/75 border border-slate-800/90 flex flex-col justify-between shadow-lg"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-[11px] font-bold text-amber-400 mb-3">
                    {sc.tag}
                  </span>
                  <h3 className="font-display text-lg font-black text-white">{sc.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">
                    <HighlightText text={sc.desc} highlightClass="text-slate-200 font-bold" />
                  </p>
                </div>

                <div className="space-y-2 mt-5 pt-4 border-t border-slate-800">
                  {sc.picks.map((pick) => {
                    const g = GAMES_CATALOG.find(item => item.id === pick.gameId);
                    if (!g) return null;
                    return (
                      <button
                        key={pick.gameId}
                        type="button"
                        onMouseEnter={() => onPreloadGame?.(g.id)}
                        onClick={() => handlePlay(g.id)}
                        className="w-full p-3 rounded-2xl bg-slate-950/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-left flex items-center justify-between gap-3 transition-all active:scale-98 touch-manipulation group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-2xl shrink-0">{g.emoji}</span>
                          <div className="min-w-0">
                            <div className="text-xs font-black text-white group-hover:text-amber-300 transition-colors">
                              {g.title}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate">{pick.note}</div>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================= */}
        {/* КАК ЭТО РАБОТАЕТ (#how-it-works)                                  */}
        {/* ================================================================= */}
        <section id="how-it-works" className="scroll-mt-20 landing-defer-section max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-900/95 via-[#0f1625] to-slate-950 border border-slate-800 shadow-2xl">
            <div className="max-w-2xl mb-8">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-400 mb-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Без установки</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
                Как зайти за стол
              </h2>
              <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                Комнаты работают в браузере и сразу обновляются у всех друзей. Без рекламы и платных подписок.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {HOW_IT_WORKS_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800/90 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-sm font-black text-slate-600">{item.step}</span>
                    </div>
                    <h3 className="text-base font-black text-white">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      <HighlightText text={item.desc} highlightClass="text-amber-300 font-bold" />
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* FAQ (#faq)                                                        */}
        {/* ================================================================= */}
        <section id="faq" className="scroll-mt-20 landing-defer-section max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-400 mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>Вопросы</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
              Коротко о главном
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const open = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-slate-900/75 border border-slate-800/90 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(open ? -1 : idx)}
                    aria-expanded={open}
                    className="w-full p-5 flex items-center justify-between gap-4 text-left touch-manipulation"
                  >
                    <span className="text-sm sm:text-base font-extrabold text-white">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${open ? 'rotate-180 text-amber-400' : ''}`}
                    />
                  </button>
                  {open && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 pt-3 animate-fadeIn">
                      <HighlightText text={item.a} highlightClass="text-amber-300 font-bold" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* ================================================================= */}
      {/* ФУТЕР                                                             */}
      {/* ================================================================= */}
      <footer className="relative z-10 border-t border-slate-800/90 bg-slate-950/90 pb-[max(2rem,env(safe-area-inset-bottom,0px))]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎲</span>
            <div>
              <div className="font-display text-sm font-black text-white">PARTY GAMES HUB</div>
              <div className="text-xs text-slate-500">
                7 настольных игр в браузере для iOS, Android и ПК
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {GAMES_CATALOG.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => handlePlay(g.id)}
                className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-300 hover:text-amber-300 transition-colors"
              >
                {g.emoji} {g.title}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Модалки деталей игры и быстрого входа */}
      <GameDetailsModal
        game={selectedGuideGame}
        onClose={() => setSelectedGuideGame(null)}
        onPlay={(id) => handlePlay(id)}
      />

      <QuickJoinModal
        isOpen={showQuickJoin}
        onClose={() => setShowQuickJoin(false)}
        onJoinGame={(gameId, code) => handlePlay(gameId, code)}
      />
    </div>
  );
}
