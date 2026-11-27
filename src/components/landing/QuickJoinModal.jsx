// src/components/landing/QuickJoinModal.jsx - Быстрый вход в комнату любой онлайн-игры по 4-значному коду
import React, { useState, useEffect } from 'react';
import { X, ArrowRight, Hash } from 'lucide-react';
import { GAMES_CATALOG } from '../../data/gamesCatalog';

const JOINABLE_GAMES = GAMES_CATALOG.filter(g => g.canQuickJoin);

export default function QuickJoinModal({ isOpen, onClose, onJoinGame }) {
  const [selectedGameId, setSelectedGameId] = useState('bunker');
  const [pinCode, setPinCode] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = pinCode.trim().toUpperCase();
    if (cleaned.length < 4) {
      setError('Введите 4-значный код комнаты');
      return;
    }
    onJoinGame(selectedGameId, cleaned);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-slate-900 border border-slate-700/80 p-6 shadow-2xl space-y-5 animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center text-amber-400">
              <Hash className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-black text-white">Войти по коду стола</h2>
              <p className="text-xs text-slate-400">Выберите игру, которую открыл хост</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно входа"
            className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-400 hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {JOINABLE_GAMES.map((g) => {
              const active = selectedGameId === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedGameId(g.id)}
                  className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-2.5 active:scale-95 ${
                    active
                      ? 'bg-amber-500/15 border-amber-400 text-white ring-1 ring-amber-400/40'
                      : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <span className="text-xl">{g.emoji}</span>
                  <span className="text-xs font-black tracking-wide truncate">{g.title}</span>
                </button>
              );
            })}
          </div>

          <div>
            <label htmlFor="quickJoinPin" className="mobile-label mb-2">
              4-значный PIN-код комнаты
            </label>
            <input
              id="quickJoinPin"
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={pinCode}
              onChange={(e) => {
                setPinCode(e.target.value.replace(/\D/g, '').slice(0, 5));
                if (error) setError('');
              }}
              placeholder="4819"
              className="w-full py-4 px-4 rounded-2xl bg-slate-950 border-2 border-slate-750 focus:border-amber-400 text-center font-mono text-3xl font-black tracking-[0.25em] text-amber-400 placeholder-slate-700 transition-colors"
            />
            {error && <p className="text-xs font-bold text-rose-400 mt-2 text-center">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full min-h-[54px] py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-amber-950/40 active:scale-98"
          >
            <span>Перейти в комнату</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </form>
      </div>
    </div>
  );
}
