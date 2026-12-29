'use client';

import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  Clock,
  CheckCircle2,
  SkipForward,
  RotateCcw,
  Home,
  Settings,
  Trophy,
  Ban,
  RefreshCw,
} from 'lucide-react';
import { TABOO_CARDS, TabooCard } from '@/data/tabooData';
import { sounds, triggerHaptic } from '@/utils/audio';
import { showInterstitialOnGameEnd } from '@/utils/admob';
import { TabooConfig } from './TabooSetup';

interface TabooArenaProps {
  config: TabooConfig;
  onEditSetup: () => void;
  onGoHome: () => void;
}

function buildInitialQueue(config: TabooConfig): TabooCard[] {
  const pool =
    config.categoryId === 'all'
      ? [...TABOO_CARDS]
      : TABOO_CARDS.filter((c) => c.category === config.categoryId);

  // Fisher-Yates qarışdırma
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, Math.min(config.cardCount, pool.length));
}

export default function TabooArena({ config, onEditSetup, onGoHome }: TabooArenaProps) {
  const [queue, setQueue] = useState<TabooCard[]>(() => buildInitialQueue(config));
  const [passedCards, setPassedCards] = useState<TabooCard[]>([]);
  const [foundCards, setFoundCards] = useState<TabooCard[]>([]);
  const [isReviewingPassed, setIsReviewingPassed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(config.durationSeconds);
  const [phase, setPhase] = useState<'playing' | 'finished'>('playing');

  const finishGame = useCallback(
    (wonAll: boolean) => {
      setPhase('finished');
      if (wonAll) {
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
      }
      sounds.playReveal();
      triggerHaptic(50);
      showInterstitialOnGameEnd();
    },
    []
  );

  // Ümumi vaxt geri sayımı
  useEffect(() => {
    if (phase !== 'playing') return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          finishGame(false);
          return 0;
        }
        if (prev <= 11) {
          sounds.playClick();
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [phase, finishGame]);

  const advanceQueue = (nextPassed: TabooCard[]) => {
    const remaining = queue.slice(1);
    if (remaining.length > 0) {
      setQueue(remaining);
      return;
    }

    // Bütün sözlər bitdikdə pas edilən sözlər təkrardan gəlir
    if (nextPassed.length > 0) {
      setQueue(nextPassed);
      setPassedCards([]);
      setIsReviewingPassed(true);
      sounds.playReveal();
      triggerHaptic(30);
    } else {
      finishGame(true);
    }
  };

  const handleFound = () => {
    if (phase !== 'playing' || queue.length === 0) return;
    const current = queue[0];
    sounds.playClick();
    triggerHaptic(25);
    setFoundCards((prev) => [...prev, current]);
    advanceQueue(passedCards);
  };

  const handlePass = () => {
    if (phase !== 'playing' || queue.length === 0) return;
    const current = queue[0];
    sounds.playClick();
    triggerHaptic(15);
    const nextPassed = [...passedCards, current];
    setPassedCards(nextPassed);
    advanceQueue(nextPassed);
  };

  const handleRestart = () => {
    sounds.playReveal();
    triggerHaptic(30);
    setQueue(buildInitialQueue(config));
    setPassedCards([]);
    setFoundCards([]);
    setIsReviewingPassed(false);
    setTimeLeft(config.durationSeconds);
    setPhase('playing');
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  if (phase === 'finished') {
    const remainingUnfound = queue.length + passedCards.length;
    return (
      <div className="w-full max-w-xl mx-auto px-4 py-8 space-y-6 animate-fadeIn">
        <div className="rounded-3xl bg-gradient-to-b from-game-card to-game-dark border-2 border-cyan-500/40 p-6 md:p-8 text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center">
            <Trophy className="w-8 h-8 text-amber-400" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-black text-white">
              {timeLeft === 0 ? 'Vaxt Bitdi!' : 'Bütün Sözlər Tapıldı!'}
            </h2>
            <p className="text-sm text-gray-300">
              {timeLeft === 0
                ? 'Əla cəhd! Nəticələriniz aşağıdadır.'
                : `Təbriklər! ${formatTime(timeLeft)} vaxt qalmış bütün sözləri tapdınız.`}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-4">
              <div className="text-3xl font-black text-emerald-400">{foundCards.length}</div>
              <div className="text-xs font-semibold text-gray-300 mt-1">Tapılan Söz</div>
            </div>
            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4">
              <div className="text-3xl font-black text-amber-400">{remainingUnfound}</div>
              <div className="text-xs font-semibold text-gray-300 mt-1">Qalan / Pas</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={handleRestart}
              className="flex-1 py-3.5 px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Yenidən Oyna</span>
            </button>
            <button
              onClick={onEditSetup}
              className="py-3.5 px-4 rounded-xl bg-game-dark border border-game-border hover:border-gray-500 text-gray-200 font-bold text-sm flex items-center justify-center gap-2 transition-all"
            >
              <Settings className="w-4 h-4" />
              <span>Ayarlar</span>
            </button>
            <button
              onClick={onGoHome}
              className="py-3.5 px-4 rounded-xl bg-game-dark border border-game-border hover:border-gray-500 text-gray-200 font-bold text-sm flex items-center justify-center gap-2 transition-all"
            >
              <Home className="w-4 h-4" />
              <span>Ana Səhifə</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentCard = queue[0];
  const isLowTime = timeLeft <= 10;

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-6 space-y-5 animate-fadeIn">
      {/* Üst Panel: Vaxt və Statistikalar */}
      <div className="flex items-center justify-between gap-3">
        <div
          className={`flex items-center gap-2 px-4 py-2 rounded-xl border font-extrabold text-base transition-colors ${
            isLowTime
              ? 'bg-red-500/20 border-red-500/50 text-red-400 animate-pulse'
              : 'bg-game-card border-game-border text-white'
          }`}
        >
          <Clock className={`w-4 h-4 ${isLowTime ? 'text-red-400' : 'text-cyan-400'}`} />
          <span>{formatTime(timeLeft)}</span>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold">
          <span className="px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            Tapıldı: {foundCards.length}
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400">
            Pas: {passedCards.length}
          </span>
        </div>
      </div>

      {/* Pas edilənlər təkrar gəlir bildirişi */}
      {isReviewingPassed && (
        <div className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold">
          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          <span>Pas edilən sözlər təkrar gəlir! ({queue.length} söz qalıb)</span>
        </div>
      )}

      {/* Əsas Söz Kartı */}
      {currentCard && (
        <div className="rounded-3xl bg-gradient-to-b from-game-card to-game-dark border-2 border-cyan-500/40 shadow-2xl overflow-hidden">
          {/* Əsas Söz */}
          <div className="bg-gradient-to-r from-cyan-600/30 via-blue-600/20 to-purple-600/30 border-b border-cyan-500/30 px-6 py-7 text-center">
            <div className="text-[11px] font-bold uppercase tracking-widest text-cyan-300 mb-2">
              İzah Ediləcək Söz
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
              {currentCard.word}
            </h1>
          </div>

          {/* Qadağan Olunan Sözlər */}
          <div className="p-6 space-y-3">
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-400">
              <Ban className="w-3.5 h-3.5" />
              <span>Qadağan Olunan Sözlər</span>
            </div>

            <div className="space-y-2">
              {currentCard.forbidden.map((word, idx) => (
                <div
                  key={idx}
                  className="w-full py-2.5 px-4 rounded-xl bg-red-500/10 border border-red-500/20 text-center text-sm md:text-base font-bold text-red-200"
                >
                  {word}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* İdarəetmə Düymələri: Pas və Davam */}
      <div className="grid grid-cols-2 gap-4 pt-1">
        <button
          onClick={handlePass}
          className="py-4 px-5 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border-2 border-amber-500/40 text-amber-300 font-extrabold text-base active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <SkipForward className="w-5 h-5" />
          <span>Pas</span>
        </button>

        <button
          onClick={handleFound}
          className="py-4 px-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-base shadow-lg shadow-emerald-600/30 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>Davam</span>
        </button>
      </div>
    </div>
  );
}
