// src/components/landing/GameDetailsModal.jsx - Модальное окно с обзором и правилами игры
import React, { useEffect } from 'react';
import { X, Play, Users, Clock, Sparkles, CheckCircle2, Smartphone, Globe } from 'lucide-react';
import HighlightText from '../common/HighlightText';

export default function GameDetailsModal({ game, onClose, onPlay }) {
  useEffect(() => {
    if (!game) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [game, onClose]);

  if (!game) return null;

  const hlClass = game.accent.highlight || 'text-white font-extrabold';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-5 bg-black/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90dvh] rounded-t-3xl sm:rounded-3xl bg-slate-900 border border-slate-700/80 shadow-2xl flex flex-col overflow-hidden animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Верхняя шапка модалки */}
        <div className={`p-5 sm:p-6 bg-gradient-to-br ${game.accent.glow} border-b border-slate-800/80 flex items-start justify-between gap-4`}>
          <div className="flex items-center gap-4 min-w-0">
            <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border flex items-center justify-center text-3xl sm:text-4xl shrink-0 shadow-inner ${game.accent.iconBg}`}>
              {game.emoji}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${game.accent.badge}`}>
                  <Users className="w-3 h-3" />
                  {game.players}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-800/90 text-slate-300 border border-slate-700">
                  <Clock className="w-3 h-3" />
                  {game.duration}
                </span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-black text-white tracking-tight truncate">
                {game.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 font-medium mt-0.5">
                {game.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть обзор"
            className="w-10 h-10 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white flex items-center justify-center shrink-0 active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Прокручиваемое описание */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 text-sm text-slate-300">
          <div className="flex flex-wrap gap-2">
            {game.modes.includes('online') && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-bold">
                <Globe className="w-3.5 h-3.5" />
                Онлайн-комнаты по коду и QR
              </span>
            )}
            {game.modes.includes('local') && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
                <Smartphone className="w-3.5 h-3.5" />
                Можно на 1 телефоне
              </span>
            )}
          </div>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            <HighlightText text={game.shortDesc} highlightClass={hlClass} />
          </p>

          {game.featuredImages && game.featuredImages.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Карты ролей в тёмном нуаре
              </div>
              <div className="grid grid-cols-3 gap-3">
                {game.featuredImages.map((src) => (
                  <div
                    key={src}
                    className="aspect-[3/4] rounded-2xl overflow-hidden border border-purple-500/30 bg-slate-950 shadow-lg"
                  >
                    <img
                      src={src}
                      alt="Арт роли Мафии"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ключевые особенности */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Sparkles className={`w-4 h-4 ${game.accent.text}`} />
              <span>Почему это весело</span>
            </h3>
            <div className="space-y-2">
              {game.highlights.map((item) => (
                <div
                  key={item}
                  className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/90 flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed"
                >
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${game.accent.text}`} />
                  <span>
                    <HighlightText text={item} highlightClass={hlClass} />
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Как проходит партия */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Как идёт партия
            </h3>
            <ol className="space-y-2.5">
              {game.howToPlay.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80"
                >
                  <span className={`w-6 h-6 rounded-lg font-mono font-black text-xs flex items-center justify-center shrink-0 bg-slate-800 border border-slate-700 ${game.accent.text}`}>
                    {idx + 1}
                  </span>
                  <span className="text-xs sm:text-sm leading-relaxed text-slate-300">
                    <HighlightText text={step} highlightClass={hlClass} />
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Футер модалки */}
        <div className="p-4 sm:p-5 bg-slate-950/90 border-t border-slate-800/90 flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[52px] px-5 rounded-2xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-200 font-bold text-sm active:scale-95"
          >
            Закрыть
          </button>
          <button
            type="button"
            onClick={() => onPlay(game.id)}
            className={`flex-1 min-h-[52px] px-6 rounded-2xl bg-gradient-to-r ${game.accent.button} font-black text-sm sm:text-base uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 active:scale-98`}
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Играть в «{game.title}»</span>
          </button>
        </div>
      </div>
    </div>
  );
}
