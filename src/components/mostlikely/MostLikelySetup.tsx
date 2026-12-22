'use client';

import React, { useState, useEffect } from 'react';
import { Crown, Plus, Trash2, Users, Play, ArrowLeft } from 'lucide-react';
import { MOST_LIKELY_CATEGORIES, MOST_LIKELY_QUESTIONS } from '@/data/mostLikelyData';
import { sounds, triggerHaptic } from '@/utils/audio';
import { storage } from '@/utils/storage';
import GameHowToPlay from '@/components/GameHowToPlay';

export interface MostLikelyConfig {
  players: string[];
  categoryId: string;
  totalRounds: number;
}

interface MostLikelySetupProps {
  onStartGame: (config: MostLikelyConfig) => void;
  onBackToLobby: () => void;
}

export default function MostLikelySetup({ onStartGame, onBackToLobby }: MostLikelySetupProps) {
  const [players, setPlayers] = useState<string[]>(['Rəşad', 'Aysel', 'Tural', 'Nigar']);
  const [newName, setNewName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [totalRounds, setTotalRounds] = useState(15);

  useEffect(() => {
    setPlayers(storage.getPartyPlayers('mostlikely', ['Rəşad', 'Aysel', 'Tural', 'Nigar']));
  }, []);

  const persistPlayers = (list: string[]) => {
    setPlayers(list);
    storage.setPartyPlayers('mostlikely', list);
  };

  const handleAddPlayer = () => {
    const trimmed = newName.trim();
    if (!trimmed || players.length >= 20) return;
    sounds.playClick();
    triggerHaptic(20);
    persistPlayers([...players, trimmed]);
    setNewName('');
  };

  const handleRemovePlayer = (index: number) => {
    if (players.length <= 2) return;
    sounds.playClick();
    triggerHaptic(15);
    persistPlayers(players.filter((_, i) => i !== index));
  };

  const handleStart = () => {
    if (players.length < 2) return;
    sounds.playReveal();
    triggerHaptic(40);
    onStartGame({ players, categoryId: selectedCategory, totalRounds });
  };

  const countForCat = (catId: string) =>
    catId === 'all'
      ? MOST_LIKELY_QUESTIONS.length
      : MOST_LIKELY_QUESTIONS.filter((q) => q.catId === catId).length;

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6 md:py-8 space-y-6 animate-fadeIn pb-24 md:pb-12">
      <div className="flex items-center justify-between">
        <button
          onClick={() => {
            sounds.playClick();
            onBackToLobby();
          }}
          className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-white px-3 py-2 rounded-xl bg-game-card border border-game-border transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Lobi</span>
        </button>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold">
          <Crown className="w-4 h-4" />
          <span>Kim Daha Çox…?</span>
        </div>
      </div>

      <div className="text-center space-y-1.5">
        <h2 className="text-2xl md:text-3xl font-black text-white">Oyunu Hazırla</h2>
        <p className="text-xs md:text-sm text-gray-400">
          3-2-1 sayılır, hamı eyni anda kiməsə işarə edir — ən çox səs alan +1 xal qazanır!
        </p>
      </div>

      {/* Oyunçular */}
      <div className="rounded-2xl bg-game-card border border-game-border p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Users className="w-4 h-4 text-amber-400" />
            <span>Oyunçular ({players.length})</span>
          </div>
          <span className="text-[11px] text-gray-400">2–20 nəfər</span>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddPlayer()}
            placeholder="Oyunçu adı yazın..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-game-dark border border-game-border text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
          />
          <button
            onClick={handleAddPlayer}
            className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm transition-all flex items-center gap-1.5 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Əlavə et</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {players.map((p, idx) => (
            <div
              key={`${p}-${idx}`}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-game-dark border border-amber-500/25 text-xs font-semibold text-white"
            >
              <span>{p}</span>
              {players.length > 2 && (
                <button
                  onClick={() => handleRemovePlayer(idx)}
                  className="text-gray-500 hover:text-red-400 transition-colors"
                  aria-label="Sil"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Kateqoriya */}
      <div className="rounded-2xl bg-game-card border border-game-border p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-white">Sual Kateqoriyası</span>
          <span className="text-[11px] text-amber-300 font-semibold">
            {MOST_LIKELY_QUESTIONS.length} sual
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {MOST_LIKELY_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  sounds.playClick();
                  setSelectedCategory(cat.id);
                }}
                className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                  active
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-lg shadow-amber-500/10'
                    : 'bg-game-dark border-game-border text-gray-300 hover:border-amber-500/40'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="text-lg">{cat.icon}</span>
                  <span>{cat.name}</span>
                </div>
                <span className="text-[10px] opacity-75">{countForCat(cat.id)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tur Sayı */}
      <div className="rounded-2xl bg-game-card border border-game-border p-5 space-y-3">
        <div className="text-sm font-bold text-white">Tur Sayı</div>
        <div className="grid grid-cols-4 gap-2">
          {[10, 15, 25, 40].map((n) => (
            <button
              key={n}
              onClick={() => {
                sounds.playClick();
                setTotalRounds(n);
              }}
              className={`py-2.5 rounded-xl border text-sm font-black transition-all ${
                totalRounds === n
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                  : 'bg-game-dark border-game-border text-gray-400 hover:border-amber-500/40'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleStart}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-game-dark font-black text-base shadow-xl shadow-amber-500/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5"
      >
        <Play className="w-5 h-5 fill-current" />
        <span>Oyuna Başla!</span>
      </button>

      {/* Oyunun Tam İzahı */}
      <GameHowToPlay
        title="Kim Daha Çox Ehtimalla…? Necə Oynanılır?"
        subtitle="Bir-birinizi nə qədər yaxşı tanıdığınızı yoxlayan, 400 suallıq çox gülməli qrup oyunu."
        accent="amber"
        steps={[
          {
            title: 'Sual Ucadan Oxunur',
            desc: 'Hər turda ekranda bir sual çıxır (məsələn, “Kim daha çox görüşə gecikər?”). Bir nəfər sualı hamının eşidəcəyi şəkildə oxuyur.',
          },
          {
            title: '3-2-1 Deyib Eyni Anda İşarə Edin',
            desc: '“3-2-1 Geri Say” düyməsinə basın. Siqnal çalanda hamı eyni anda bu suala ən çox uyğun gələn oyunçunu barmağı ilə göstərir.',
          },
          {
            title: 'Xal Yazılır',
            desc: 'Ən çox işarə edilən oyunçunun adına toxunaraq +1 xal əlavə edin və növbəti suala keçin. İstəsəniz sualı “Sualı Keç” ilə ötürə bilərsiniz.',
          },
          {
            title: 'Yekun Nəticə',
            desc: 'Seçdiyiniz tur sayı (10, 15, 25 və ya 40) bitdikdə ən çox səs toplamış oyunçu və tam sıralama ekranda göstərilir.',
          },
        ]}
        tip="Əgər 2 oyunçu bərabər səs alsa, qısa müzakirə edib qərar verin və ya öz aranızda kiçik “Daş-Kağız-Qayçı” ilə qalibi müəyyənləşdirin."
      />
    </div>
  );
}
