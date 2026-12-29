'use client';

import React, { useState } from 'react';
import { MessageSquareOff, Clock, Play, ArrowLeft, Layers } from 'lucide-react';
import { TABOO_CATEGORIES, TABOO_CARDS } from '@/data/tabooData';
import { sounds, triggerHaptic } from '@/utils/audio';
import GameHowToPlay from '@/components/GameHowToPlay';

export interface TabooConfig {
  categoryId: string;
  durationSeconds: number;
  cardCount: number;
}

interface TabooSetupProps {
  onStartGame: (config: TabooConfig) => void;
  onBackToLobby: () => void;
}

const TIME_OPTIONS = [
  { label: '60 san', value: 60 },
  { label: '90 san', value: 90 },
  { label: '120 san', value: 120 },
  { label: '180 san', value: 180 },
];

const CARD_COUNT_OPTIONS = [
  { label: '10 söz', value: 10 },
  { label: '15 söz', value: 15 },
  { label: '20 söz', value: 20 },
  { label: 'Hamısı', value: 999 },
];

export default function TabooSetup({ onStartGame, onBackToLobby }: TabooSetupProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [durationSeconds, setDurationSeconds] = useState(90);
  const [cardCount, setCardCount] = useState(15);

  const countForCat = (catId: string) =>
    catId === 'all'
      ? TABOO_CARDS.length
      : TABOO_CARDS.filter((c) => c.category === catId).length;

  const handleStart = () => {
    sounds.playReveal();
    triggerHaptic(40);
    onStartGame({
      categoryId: selectedCategory,
      durationSeconds,
      cardCount,
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6 space-y-6 animate-fadeIn">
      {/* Başlıq */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => {
            sounds.playClick();
            onBackToLobby();
          }}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Geri</span>
        </button>
        <div className="flex items-center gap-2">
          <MessageSquareOff className="w-5 h-5 text-cyan-400" />
          <h2 className="text-lg font-extrabold text-white">Söz Tapma (Tabu)</h2>
        </div>
        <div className="w-12" />
      </div>

      {/* Necə Oynanılır */}
      <GameHowToPlay
        title="Söz Tapma Qaydaları"
        steps={[
          {
            title: 'Qadağan Sözlərsiz İzah',
            desc: 'Ekranda 1 əsas söz və 5 qadağan olunmuş söz görünür. Qadağan sözləri demədən əsas sözü başa salın.',
          },
          {
            title: 'Davam və Pas',
            desc: 'Söz tapılarsa "Davam" düyməsinə klikləyin. Çətinlik çəksəniz "Pas" düyməsinə basın — bütün sözlər bitdikdən sonra pas edilənlər təkrar gələcək!',
          },
          {
            title: 'Ümumi Vaxt',
            desc: 'Oyun ümumi vaxtdan asılıdır. Vaxt bitməmiş mümkün qədər çox söz tapın.',
          },
        ]}
      />

      {/* Kateqoriya Seçimi */}
      <div className="rounded-2xl bg-game-card border border-game-border p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-white">
          <Layers className="w-4 h-4 text-cyan-400" />
          <span>Kateqoriya Seçin</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {TABOO_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  sounds.playClick();
                  triggerHaptic(15);
                  setSelectedCategory(cat.id);
                }}
                className={`p-3 rounded-xl border text-left transition-all ${
                  active
                    ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-lg shadow-cyan-500/10'
                    : 'bg-game-dark/60 border-game-border text-gray-300 hover:border-gray-500'
                }`}
              >
                <div className="text-lg mb-1">{cat.icon}</div>
                <div className="text-xs font-bold leading-tight">{cat.name}</div>
                <div className="text-[11px] text-gray-400 mt-0.5">{countForCat(cat.id)} söz</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Vaxt və Söz Sayı */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-game-card border border-game-border p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Clock className="w-4 h-4 text-amber-400" />
            <span>Ümumi Vaxt</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {TIME_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => {
                  sounds.playClick();
                  triggerHaptic(15);
                  setDurationSeconds(opt.value);
                }}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                  durationSeconds === opt.value
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-game-dark/60 border-game-border text-gray-300 hover:border-gray-500'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-game-card border border-game-border p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <MessageSquareOff className="w-4 h-4 text-purple-400" />
            <span>Söz Sayı</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {CARD_COUNT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => {
                  sounds.playClick();
                  triggerHaptic(15);
                  setCardCount(opt.value);
                }}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                  cardCount === opt.value
                    ? 'bg-purple-500/20 border-purple-400 text-purple-300'
                    : 'bg-game-dark/60 border-game-border text-gray-300 hover:border-gray-500'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Başla Düyməsi */}
      <button
        onClick={handleStart}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-extrabold text-base shadow-xl shadow-cyan-600/30 active:scale-95 transition-all flex items-center justify-center gap-2.5"
      >
        <Play className="w-5 h-5 fill-current" />
        <span>Oyuna Başla</span>
      </button>
    </div>
  );
}
