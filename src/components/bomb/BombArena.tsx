'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Bomb, Flame, ArrowRight, RotateCcw, Settings, Trophy, Heart, Sparkles, Home } from 'lucide-react';
import { BOMB_TOPICS, BombTopic } from '@/data/bombTopics';
import { AVATAR_COLORS, AVATAR_EMOJIS } from '@/data/words';
import { sounds, triggerHaptic } from '@/utils/audio';
import { BombConfig, BombSpeedMode } from './BombSetup';

interface BombArenaProps {
  config: BombConfig;
  onEditSetup: () => void;
  onGoHome: () => void;
}

interface BombPlayer {
  name: string;
  lives: number;
  color: string;
  emoji: string;
}

function getDurationMs(speed: BombSpeedMode): number {
  if (speed === 'fast') return (10 + Math.random() * 12) * 1000;
  if (speed === 'long') return (25 + Math.random() * 30) * 1000;
  return (12 + Math.random() * 28) * 1000;
}

export default function BombArena({ config, onEditSetup, onGoHome }: BombArenaProps) {
  const [players, setPlayers] = useState<BombPlayer[]>(() =>
    config.players.map((name, idx) => ({
      name,
      lives: config.lives,
      color: AVATAR_COLORS[idx % AVATAR_COLORS.length],
      emoji: AVATAR_EMOJIS[idx % AVATAR_EMOJIS.length],
    }))
  );
  const [phase, setPhase] = useState<'ready' | 'running' | 'exploded' | 'finished'>('ready');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [currentTopic, setCurrentTopic] = useState<BombTopic | null>(null);
  const [usedTopics, setUsedTopics] = useState<Set<string>>(new Set());
  const [urgency, setUrgency] = useState(0);
  const [lastLoser, setLastLoser] = useState<BombPlayer | null>(null);
  const [winner, setWinner] = useState<BombPlayer | null>(null);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startTimeRef = useRef<number>(0);
  const durationRef = useRef<number>(0);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const clearBombTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearBombTimer();
  }, [clearBombTimer]);

  const pickNextTopic = useCallback(() => {
    const pool =
      config.categoryId === 'all'
        ? BOMB_TOPICS
        : BOMB_TOPICS.filter((t) => t.catId === config.categoryId);
    const available = pool.filter((t) => !usedTopics.has(t.text));
    const source = available.length > 0 ? available : pool;
    const chosen = source[Math.floor(Math.random() * source.length)] || BOMB_TOPICS[0];

    setUsedTopics((prev) => {
      const next = available.length > 0 ? new Set(prev) : new Set<string>();
      next.add(chosen.text);
      return next;
    });
    return chosen;
  }, [config.categoryId, usedTopics]);

  const findNextAliveIndex = useCallback((list: BombPlayer[], fromIdx: number) => {
    const total = list.length;
    for (let step = 1; step <= total; step++) {
      const idx = (fromIdx + step) % total;
      if (list[idx].lives > 0) return idx;
    }
    return fromIdx;
  }, []);

  const handleExplode = useCallback(() => {
    clearBombTimer();
    sounds.playExplosion();
    triggerHaptic([120, 60, 200, 60, 300]);
    setUrgency(1);

    setPlayers((prev) => {
      const updated = prev.map((p, i) =>
        i === currentIdx ? { ...p, lives: Math.max(0, p.lives - 1) } : p
      );
      setLastLoser(updated[currentIdx]);

      const alive = updated.filter((p) => p.lives > 0);
      if (alive.length <= 1) {
        setWinner(alive[0] || updated[currentIdx]);
        setPhase('finished');
        setTimeout(() => {
          sounds.playFanfare();
          confetti({ particleCount: 110, spread: 80, origin: { y: 0.55 } });
        }, 450);
      } else {
        setPhase('exploded');
      }
      return updated;
    });
  }, [clearBombTimer, currentIdx]);

  const currentIdxRef = useRef(currentIdx);
  currentIdxRef.current = currentIdx;
  const handleExplodeRef = useRef(handleExplode);
  handleExplodeRef.current = handleExplode;

  const scheduleTick = useCallback(() => {
    if (phaseRef.current !== 'running') return;
    const elapsed = Date.now() - startTimeRef.current;
    const total = durationRef.current;
    const progress = Math.min(1, elapsed / total);
    setUrgency(progress);

    if (elapsed >= total) {
      handleExplodeRef.current();
      return;
    }

    sounds.playBombTick(progress);
    if (progress > 0.7) {
      triggerHaptic(22);
    }

    // Sürətlənən interval: 900ms -> 150ms
    const delay = Math.max(150, Math.round(900 - progress * 750));
    timerRef.current = setTimeout(scheduleTick, delay);
  }, []);

  const startRound = () => {
    clearBombTimer();
    const topic = pickNextTopic();
    setCurrentTopic(topic);
    setUrgency(0);
    setLastLoser(null);

    const aliveIdx = players[currentIdx]?.lives > 0 ? currentIdx : findNextAliveIndex(players, currentIdx);
    setCurrentIdx(aliveIdx);

    durationRef.current = getDurationMs(config.speed);
    startTimeRef.current = Date.now();
    phaseRef.current = 'running';
    setPhase('running');
    sounds.playClick();
    triggerHaptic(35);
    scheduleTick();
  };

  const handlePass = () => {
    if (phase !== 'running') return;
    sounds.playClick();
    triggerHaptic(25);
    setCurrentIdx((prev) => findNextAliveIndex(players, prev));
  };

  const handleNextRound = () => {
    const nextIdx = findNextAliveIndex(players, currentIdx);
    setCurrentIdx(nextIdx);
    startRound();
  };

  const handlePlayAgain = () => {
    clearBombTimer();
    setPlayers(
      config.players.map((name, idx) => ({
        name,
        lives: config.lives,
        color: AVATAR_COLORS[idx % AVATAR_COLORS.length],
        emoji: AVATAR_EMOJIS[idx % AVATAR_EMOJIS.length],
      }))
    );
    setCurrentIdx(0);
    setWinner(null);
    setLastLoser(null);
    setUrgency(0);
    setPhase('ready');
  };

  const activePlayer = players[currentIdx];

  // Yekun Qalib Ekranı
  if (phase === 'finished' && winner) {
    return (
      <div className="w-full max-w-lg mx-auto px-4 py-8 space-y-6 text-center animate-fadeIn pb-24">
        <div className="rounded-3xl bg-gradient-to-b from-amber-950/50 via-game-card to-game-card border-2 border-amber-400/50 p-8 space-y-4 shadow-2xl">
          <Trophy className="w-14 h-14 text-amber-400 mx-auto" />
          <div className="text-xs font-bold uppercase tracking-widest text-amber-300">Oyun Bitdi</div>
          <h2 className="text-3xl font-black text-white">{winner.emoji} {winner.name}</h2>
          <p className="text-sm text-gray-300">Son sağ qalan oyunçu oldu və qələbə qazandı!</p>
        </div>

        <div className="space-y-2">
          {players.map((p) => (
            <div
              key={p.name}
              className="flex items-center justify-between px-4 py-3 rounded-2xl bg-game-card border border-game-border"
            >
              <div className="flex items-center gap-2.5 text-sm font-bold text-white">
                <span>{p.emoji}</span>
                <span>{p.name}</span>
              </div>
              <div className="text-xs font-bold text-rose-400">
                {p.lives > 0 ? `${p.lives} ❤️` : 'Partladı 💥'}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={handlePlayAgain}
            className="py-3.5 rounded-2xl bg-gradient-to-r from-orange-600 to-amber-500 text-white font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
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
      {/* Oyunçular və canları */}
      <div className="flex flex-wrap justify-center gap-2">
        {players.map((p, idx) => {
          const isCurrent = idx === currentIdx && phase === 'running';
          const dead = p.lives <= 0;
          return (
            <div
              key={`${p.name}-${idx}`}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
                dead
                  ? 'bg-game-dark/40 border-game-border/40 text-gray-600 line-through'
                  : isCurrent
                  ? 'bg-orange-500/25 border-orange-400 text-white scale-105 shadow-lg shadow-orange-500/25'
                  : 'bg-game-card border-game-border text-gray-300'
              }`}
            >
              <span>{p.name}</span>
              <span className="text-[11px] text-rose-400">{dead ? '💥' : p.lives}</span>
            </div>
          );
        })}
      </div>

      {/* Hazır Ekranı */}
      {phase === 'ready' && (
        <div className="rounded-3xl bg-gradient-to-b from-orange-950/40 via-game-card to-game-card border-2 border-orange-500/40 p-8 space-y-5 shadow-2xl">
          <div className="w-24 h-24 mx-auto rounded-full bg-orange-500/15 border-2 border-orange-400/50 flex items-center justify-center text-5xl">
            💣
          </div>
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/15 text-orange-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>İlk oyunçu: {activePlayer?.name}</span>
            </div>
            <h3 className="text-2xl font-black text-white">Hazırsınız?</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              Mövzuya uyğun 1 söz deyin və dərhal <strong>“Ötür”</strong> düyməsinə basıb telefonu yanınızdakına verin.
            </p>
          </div>
          <button
            onClick={startRound}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-600 via-red-600 to-amber-500 text-white font-black text-base shadow-xl shadow-orange-600/30 active:scale-95 transition-all"
          >
            Bombanı Başlat!
          </button>
        </div>
      )}

      {/* Aktiv Bomba Ekranı */}
      {phase === 'running' && currentTopic && (
        <div className="space-y-5">
          <div
            className={`rounded-3xl border-2 p-6 md:p-8 space-y-5 transition-all duration-300 shadow-2xl ${
              urgency > 0.7
                ? 'bg-gradient-to-b from-red-950/70 to-game-card border-red-500 shadow-red-600/40'
                : 'bg-gradient-to-b from-orange-950/40 to-game-card border-orange-500/50 shadow-orange-600/20'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-game-dark/80 border border-game-border text-xs font-bold text-amber-300">
              <span>{currentTopic.icon}</span>
              <span>{currentTopic.category}</span>
            </div>

            <h3 className="text-2xl md:text-3xl font-black text-white leading-snug">
              {currentTopic.text}
            </h3>

            {/* Bomba animasiyası (qalan dəqiq vaxt gizlidir!) */}
            <div className="py-2 flex flex-col items-center gap-2">
              <div
                className={`w-24 h-24 rounded-full flex items-center justify-center text-5xl border-2 transition-transform ${
                  urgency > 0.7
                    ? 'bg-red-500/25 border-red-400 animate-bounce'
                    : 'bg-orange-500/15 border-orange-400/50 animate-pulse'
                }`}
              >
                {urgency > 0.7 ? '🔥' : '💣'}
              </div>
              <div className="text-sm font-black text-orange-300 flex items-center gap-1.5">
                <Flame className="w-4 h-4" />
                <span>Telefon: {activePlayer?.name}</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-gray-400">
                <Heart className="w-3 h-3 text-rose-400 fill-current" />
                <span>{activePlayer?.lives} can qalıb</span>
              </div>
            </div>
          </div>

          <button
            onClick={handlePass}
            className="w-full py-6 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-black text-xl shadow-2xl shadow-emerald-600/35 active:scale-95 transition-all flex items-center justify-center gap-3"
          >
            <span>CAVAB DEDİM — ÖTÜR!</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* Partlama Ekranı */}
      {phase === 'exploded' && lastLoser && (
        <div className="rounded-3xl bg-gradient-to-b from-red-950/70 via-game-card to-game-card border-2 border-red-500 p-8 space-y-5 shadow-2xl animate-fadeIn">
          <div className="text-6xl">💥</div>
          <div className="space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-widest text-red-400">BUMMM! Partladı!</div>
            <h3 className="text-3xl font-black text-white">{lastLoser.name}</h3>
            <p className="text-sm text-gray-300">
              1 can itirdi! Qalan can: <strong className="text-rose-400">{lastLoser.lives} ❤️</strong>
            </p>
          </div>
          {currentTopic && (
            <div className="px-4 py-2.5 rounded-xl bg-game-dark/80 border border-game-border text-xs text-gray-400">
              Mövzu: <span className="text-white font-semibold">{currentTopic.text}</span>
            </div>
          )}
          <button
            onClick={handleNextRound}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-600 to-red-600 text-white font-black text-base shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Bomb className="w-5 h-5" />
            <span>Növbəti Tur</span>
          </button>
        </div>
      )}

      {/* Alt keçidlər */}
      <div className="flex items-center justify-center gap-6 pt-2">
        <button
          onClick={() => {
            clearBombTimer();
            onEditSetup();
          }}
          className="text-xs text-gray-400 hover:text-white inline-flex items-center gap-1.5"
        >
          <Settings className="w-3.5 h-3.5" />
          <span>Ayarlar</span>
        </button>
        <button
          onClick={() => {
            clearBombTimer();
            onGoHome();
          }}
          className="text-xs text-gray-400 hover:text-white inline-flex items-center gap-1.5"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Lobi</span>
        </button>
      </div>
    </div>
  );
}
