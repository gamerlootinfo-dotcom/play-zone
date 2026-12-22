'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, SkipForward, RotateCcw, Settings, Home, Timer, Crown } from 'lucide-react';
import { MOST_LIKELY_QUESTIONS } from '@/data/mostLikelyData';
import { AVATAR_COLORS, AVATAR_EMOJIS } from '@/data/words';
import { sounds, triggerHaptic } from '@/utils/audio';
import { MostLikelyConfig } from './MostLikelySetup';

interface MostLikelyArenaProps {
  config: MostLikelyConfig;
  onEditSetup: () => void;
  onGoHome: () => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function MostLikelyArena({ config, onEditSetup, onGoHome }: MostLikelyArenaProps) {
  const [deck, setDeck] = useState(() => {
    const pool =
      config.categoryId === 'all'
        ? MOST_LIKELY_QUESTIONS
        : MOST_LIKELY_QUESTIONS.filter((q) => q.catId === config.categoryId);
    return shuffle(pool);
  });
  const [roundIdx, setRoundIdx] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>(() => {
    const map: Record<string, number> = {};
    config.players.forEach((p) => {
      map[p] = 0;
    });
    return map;
  });
  const [countdown, setCountdown] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const currentQuestion = deck[roundIdx % deck.length];
  const sortedPlayers = useMemo(
    () => [...config.players].sort((a, b) => (scores[b] || 0) - (scores[a] || 0)),
    [config.players, scores]
  );

  const startCountdown = () => {
    if (countdown !== null) return;
    setCountdown(3);
    sounds.playCountdownBeep(false);
    triggerHaptic(20);

    const tick = (val: number) => {
      if (val > 1) {
        timerRef.current = setTimeout(() => {
          setCountdown(val - 1);
          sounds.playCountdownBeep(false);
          triggerHaptic(25);
          tick(val - 1);
        }, 800);
      } else {
        timerRef.current = setTimeout(() => {
          setCountdown(0);
          sounds.playCountdownBeep(true);
          triggerHaptic([60, 40, 80]);
          timerRef.current = setTimeout(() => setCountdown(null), 900);
        }, 800);
      }
    };
    tick(3);
  };

  const advanceRound = () => {
    if (roundIdx + 1 >= config.totalRounds) {
      setFinished(true);
      sounds.playFanfare();
      confetti({ particleCount: 110, spread: 80, origin: { y: 0.55 } });
    } else {
      setRoundIdx((prev) => prev + 1);
      setCountdown(null);
    }
  };

  const handleVoteWinner = (playerName: string) => {
    sounds.playClick();
    triggerHaptic(30);
    setScores((prev) => ({
      ...prev,
      [playerName]: (prev[playerName] || 0) + 1,
    }));
    advanceRound();
  };

  const handleSkip = () => {
    sounds.playFlipBack();
    triggerHaptic(15);
    advanceRound();
  };

  const handlePlayAgain = () => {
    const pool =
      config.categoryId === 'all'
        ? MOST_LIKELY_QUESTIONS
        : MOST_LIKELY_QUESTIONS.filter((q) => q.catId === config.categoryId);
    setDeck(shuffle(pool));
    setRoundIdx(0);
    const reset: Record<string, number> = {};
    config.players.forEach((p) => {
      reset[p] = 0;
    });
    setScores(reset);
    setFinished(false);
    setCountdown(null);
  };

  if (finished) {
    const topScore = scores[sortedPlayers[0]] || 0;
    return (
      <div className="w-full max-w-lg mx-auto px-4 py-8 space-y-6 text-center animate-fadeIn pb-24">
        <div className="rounded-3xl bg-gradient-to-b from-amber-950/50 via-game-card to-game-card border-2 border-amber-400/50 p-8 space-y-3 shadow-2xl">
          <Trophy className="w-14 h-14 text-amber-400 mx-auto" />
          <div className="text-xs font-bold uppercase tracking-widest text-amber-300">Yekun Nəticə</div>
          <h2 className="text-3xl font-black text-white">
            👑 {sortedPlayers[0]}
          </h2>
          <p className="text-sm text-gray-300">
            Ən çox işarə edilən oyunçu oldu ({topScore} xal)!
          </p>
        </div>

        <div className="space-y-2">
          {sortedPlayers.map((name, idx) => (
            <div
              key={name}
              className={`flex items-center justify-between px-4 py-3 rounded-2xl border ${
                idx === 0
                  ? 'bg-amber-500/15 border-amber-400/50'
                  : 'bg-game-card border-game-border'
              }`}
            >
              <div className="flex items-center gap-2.5 text-sm font-bold text-white">
                <span className="text-xs text-gray-400 w-5">#{idx + 1}</span>
                <span>{AVATAR_EMOJIS[idx % AVATAR_EMOJIS.length]}</span>
                <span>{name}</span>
              </div>
              <span className="text-sm font-black text-amber-300">{scores[name] || 0} xal</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={handlePlayAgain}
            className="py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-game-dark font-black text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Yenidən Oyna</span>
          </button>
          <button
            onClick={onEditSetup}
            className="py-3.5 rounded-2xl bg-game-card border border-game-border text-gray-200 font-bold text-sm flex items-center justify-center gap-2"
          >
            <Settings className="w-4 h-4" />
            <span>Ayarlar</span>
          </button>
        </div>
        <button onClick={onGoHome} className="text-xs text-gray-400 hover:text-white inline-flex items-center gap-1.5">
          <Home className="w-3.5 h-3.5" />
          <span>Lobiyə qayıt</span>
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg mx-auto px-4 py-6 space-y-5 text-center animate-fadeIn pb-24">
      {/* Tur progress */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-bold text-gray-400">
          <span className="inline-flex items-center gap-1 text-amber-300">
            <Crown className="w-3.5 h-3.5" />
            Tur {roundIdx + 1} / {config.totalRounds}
          </span>
          <span>{Math.round(((roundIdx + 1) / config.totalRounds) * 100)}%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-game-card overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-300"
            style={{ width: `${((roundIdx + 1) / config.totalRounds) * 100}%` }}
          />
        </div>
      </div>

      {/* Sual Kartı */}
      <div className="rounded-3xl bg-gradient-to-b from-amber-950/40 via-game-card to-game-card border-2 border-amber-500/40 p-7 md:p-9 space-y-5 shadow-2xl">
        <div className="text-xs font-bold uppercase tracking-widest text-amber-300">
          3-2-1 deyib işarə edin!
        </div>
        <h3 className="text-2xl md:text-3xl font-black text-white leading-snug">
          {currentQuestion.text}
        </h3>

        <button
          onClick={startCountdown}
          disabled={countdown !== null}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-200 font-black text-sm transition-all active:scale-95"
        >
          <Timer className="w-4 h-4" />
          <span>
            {countdown === null
              ? '3-2-1 Geri Say'
              : countdown === 0
              ? 'İNDİ İŞARƏ ET! 👉'
              : `${countdown}...`}
          </span>
        </button>
      </div>

      {/* Səs alan oyunçunu seç */}
      <div className="space-y-2.5">
        <div className="text-xs font-semibold text-gray-400">
          Ən çox işarə edilən oyunçuya toxunun (+1 xal):
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {config.players.map((name, idx) => (
            <button
              key={`${name}-${idx}`}
              onClick={() => handleVoteWinner(name)}
              className="p-3.5 rounded-2xl bg-game-card hover:bg-amber-500/15 border border-game-border hover:border-amber-400 transition-all flex items-center justify-between active:scale-95"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-sm shrink-0"
                  style={{ backgroundColor: `${AVATAR_COLORS[idx % AVATAR_COLORS.length]}33` }}
                >
                  {AVATAR_EMOJIS[idx % AVATAR_EMOJIS.length]}
                </span>
                <span className="text-sm font-bold text-white truncate">{name}</span>
              </div>
              <span className="text-xs font-black text-amber-300 shrink-0 ml-1">
                {scores[name] || 0}
              </span>
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleSkip}
        className="w-full py-3 rounded-xl bg-game-dark border border-game-border text-gray-400 hover:text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
      >
        <SkipForward className="w-3.5 h-3.5" />
        <span>Sualı Keç</span>
      </button>

      {/* Alt keçidlər */}
      <div className="flex items-center justify-center gap-6 pt-1">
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
