'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, CheckCircle2, SkipForward, RotateCcw, Settings, Home, Flame, MessageCircleQuestion } from 'lucide-react';
import { TD_ITEMS, TDItem, TDType } from '@/data/truthDareData';
import { AVATAR_COLORS, AVATAR_EMOJIS } from '@/data/words';
import { sounds, triggerHaptic } from '@/utils/audio';
import { TruthDareConfig } from './TruthDareSetup';

interface TruthDareArenaProps {
  config: TruthDareConfig;
  onEditSetup: () => void;
  onGoHome: () => void;
}

export default function TruthDareArena({ config, onEditSetup, onGoHome }: TruthDareArenaProps) {
  const [phase, setPhase] = useState<'spin' | 'choose' | 'card'>('spin');
  const [isSpinning, setIsSpinning] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const [selectedPlayerIdx, setSelectedPlayerIdx] = useState<number | null>(null);
  const [currentCard, setCurrentCard] = useState<TDItem | null>(null);
  const [usedTexts, setUsedTexts] = useState<Set<string>>(new Set());
  const [completedCount, setCompletedCount] = useState(0);
  const spinTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (spinTimeoutRef.current) clearTimeout(spinTimeoutRef.current);
    };
  }, []);

  const pickCard = useCallback(
    (type: TDType) => {
      const pool = TD_ITEMS.filter(
        (item) =>
          item.type === type &&
          (config.categoryId === 'all' || item.catId === config.categoryId)
      );
      const available = pool.filter((item) => !usedTexts.has(item.text));
      const source = available.length > 0 ? available : pool;
      const chosen = source[Math.floor(Math.random() * source.length)];

      setUsedTexts((prev) => {
        const next = available.length > 0 ? new Set(prev) : new Set<string>();
        next.add(chosen.text);
        return next;
      });
      return chosen;
    },
    [config.categoryId, usedTexts]
  );

  const handleSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setSelectedPlayerIdx(null);
    setPhase('spin');

    let speed = 55;
    let iterations = 0;
    const maxIterations = 18 + Math.floor(Math.random() * 12);
    const targetIdx = Math.floor(Math.random() * config.players.length);

    const step = () => {
      iterations++;
      if (iterations < maxIterations) {
        setHighlightedIdx((prev) => (prev + 1) % config.players.length);
        sounds.playRouletteTick();
        triggerHaptic(12);
        speed += 14;
        spinTimeoutRef.current = setTimeout(step, speed);
      } else {
        setHighlightedIdx(targetIdx);
        setSelectedPlayerIdx(targetIdx);
        setIsSpinning(false);
        sounds.playFanfare();
        triggerHaptic([50, 70, 50]);
        confetti({ particleCount: 55, spread: 60, origin: { y: 0.6 } });
        spinTimeoutRef.current = setTimeout(() => {
          setPhase('choose');
        }, 700);
      }
    };

    step();
  };

  const handleChooseType = (type: TDType) => {
    const card = pickCard(type);
    setCurrentCard(card);
    setPhase('card');
    sounds.playReveal();
    triggerHaptic(35);
  };

  const handleDone = () => {
    setCompletedCount((c) => c + 1);
    sounds.playClick();
    triggerHaptic(25);
    setPhase('spin');
    setSelectedPlayerIdx(null);
    setCurrentCard(null);
  };

  const handleSwapCard = () => {
    if (!currentCard) return;
    const nextCard = pickCard(currentCard.type);
    setCurrentCard(nextCard);
    sounds.playFlipBack();
    triggerHaptic(20);
  };

  const activePlayerName = selectedPlayerIdx !== null ? config.players[selectedPlayerIdx] : '';

  return (
    <div className="w-full max-w-lg mx-auto px-4 py-6 space-y-5 text-center animate-fadeIn pb-24">
      {/* Üst statistika */}
      <div className="flex items-center justify-between text-xs text-gray-400">
        <span className="px-3 py-1 rounded-full bg-game-card border border-game-border font-semibold">
          {config.players.length} Oyunçu
        </span>
        <span className="px-3 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-300 font-bold">
          Tamamlanan: {completedCount}
        </span>
      </div>

      {/* 1. RULETKA EKRANI */}
      {phase === 'spin' && (
        <div className="rounded-3xl bg-gradient-to-b from-fuchsia-950/40 via-game-card to-game-card border-2 border-pink-500/40 p-6 space-y-6 shadow-2xl">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/15 text-pink-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Növbəti Oyunçu</span>
            </div>
            <h3 className="text-2xl font-black text-white">Ruletkanı Fırlat!</h3>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {config.players.map((name, idx) => {
              const active = highlightedIdx === idx && (isSpinning || selectedPlayerIdx === idx);
              return (
                <div
                  key={`${name}-${idx}`}
                  className={`p-3.5 rounded-2xl border-2 transition-all duration-100 flex items-center gap-2.5 ${
                    active
                      ? 'scale-105 border-pink-400 bg-gradient-to-r from-pink-600/40 to-purple-600/40 shadow-lg shadow-pink-500/30 text-white'
                      : 'border-game-border bg-game-dark/70 text-gray-300'
                  }`}
                >
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0"
                    style={{ backgroundColor: `${AVATAR_COLORS[idx % AVATAR_COLORS.length]}33` }}
                  >
                    {AVATAR_EMOJIS[idx % AVATAR_EMOJIS.length]}
                  </span>
                  <span className="font-bold text-sm truncate">{name}</span>
                </div>
              );
            })}
          </div>

          <button
            onClick={handleSpin}
            disabled={isSpinning}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-600 via-fuchsia-600 to-purple-600 disabled:opacity-60 text-white font-black text-base shadow-xl shadow-pink-600/30 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className={`w-5 h-5 ${isSpinning ? 'animate-spin' : ''}`} />
            <span>{isSpinning ? 'Seçilir...' : 'Fırlat!'}</span>
          </button>
        </div>
      )}

      {/* 2. DOĞRULUQ / CƏSARƏT SEÇİMİ */}
      {phase === 'choose' && (
        <div className="rounded-3xl bg-gradient-to-b from-purple-950/50 via-game-card to-game-card border-2 border-purple-500/40 p-7 space-y-6 shadow-2xl animate-fadeIn">
          <div className="space-y-2">
            <div className="text-4xl">
              {selectedPlayerIdx !== null ? AVATAR_EMOJIS[selectedPlayerIdx % AVATAR_EMOJIS.length] : '🎯'}
            </div>
            <h3 className="text-3xl font-black text-white">{activePlayerName}</h3>
            <p className="text-sm text-gray-300">Seçimini et:</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              onClick={() => handleChooseType('truth')}
              className="p-6 rounded-2xl bg-gradient-to-b from-cyan-600/30 to-blue-700/20 border-2 border-cyan-400/60 hover:border-cyan-300 text-white space-y-2 active:scale-95 transition-all"
            >
              <MessageCircleQuestion className="w-8 h-8 text-cyan-300 mx-auto" />
              <div className="text-lg font-black">Doğruluq</div>
              <div className="text-[11px] text-cyan-200/80">Səmimi cavab ver</div>
            </button>

            <button
              onClick={() => handleChooseType('dare')}
              className="p-6 rounded-2xl bg-gradient-to-b from-pink-600/30 to-rose-700/20 border-2 border-pink-400/60 hover:border-pink-300 text-white space-y-2 active:scale-95 transition-all"
            >
              <Flame className="w-8 h-8 text-pink-300 mx-auto" />
              <div className="text-lg font-black">Cəsarət</div>
              <div className="text-[11px] text-pink-200/80">Tapşırığı yerinə yetir</div>
            </button>
          </div>
        </div>
      )}

      {/* 3. KART GÖSTƏRİMİ */}
      {phase === 'card' && currentCard && (
        <div className="space-y-4 animate-fadeIn">
          <div
            className={`rounded-3xl border-2 p-7 md:p-9 space-y-5 shadow-2xl ${
              currentCard.type === 'truth'
                ? 'bg-gradient-to-b from-cyan-950/60 to-game-card border-cyan-400/60'
                : 'bg-gradient-to-b from-pink-950/60 to-game-card border-pink-400/60'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                  currentCard.type === 'truth'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                    : 'bg-pink-500/20 text-pink-300 border border-pink-400/40'
                }`}
              >
                {currentCard.type === 'truth' ? '💬 Doğruluq' : '🔥 Cəsarət'}
              </span>
              <span className="text-xs font-bold text-gray-300">• {activePlayerName}</span>
            </div>

            <p className="text-xl md:text-2xl font-black text-white leading-snug">
              {currentCard.text}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleSwapCard}
              className="py-3.5 rounded-2xl bg-game-card border border-game-border text-gray-200 font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <SkipForward className="w-4 h-4" />
              <span>Dəyiş</span>
            </button>
            <button
              onClick={handleDone}
              className="py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-black text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Hazırdır!</span>
            </button>
          </div>
        </div>
      )}

      {/* Alt keçidlər */}
      <div className="flex items-center justify-center gap-6 pt-2">
        <button onClick={onEditSetup} className="text-xs text-gray-400 hover:text-white inline-flex items-center gap-1.5">
          <Settings className="w-3.5 h-3.5" />
          <span>Ayarlar</span>
        </button>
        <button onClick={onGoHome} className="text-xs text-gray-400 hover:text-white inline-flex items-center gap-1.5">
          <Home className="w-3.5 h-3.5" />
          <span>Lobi</span>
        </button>
      </div>
    </div>
  );
}
