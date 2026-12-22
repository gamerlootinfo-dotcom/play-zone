'use client';

import React, { useState, useEffect } from 'react';
import { Flame, Plus, Trash2, Users, Play, ArrowLeft } from 'lucide-react';
import { TD_CATEGORIES, TD_ITEMS } from '@/data/truthDareData';
import { sounds, triggerHaptic } from '@/utils/audio';
import { storage } from '@/utils/storage';
import GameHowToPlay from '@/components/GameHowToPlay';

export interface TruthDareConfig {
  players: string[];
  categoryId: string;
}

interface TruthDareSetupProps {
  onStartGame: (config: TruthDareConfig) => void;
  onBackToLobby: () => void;
}

export default function TruthDareSetup({ onStartGame, onBackToLobby }: TruthDareSetupProps) {
  const [players, setPlayers] = useState<string[]>(['Rəşad', 'Aysel', 'Tural', 'Nigar']);
  const [newName, setNewName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    setPlayers(storage.getPartyPlayers('truthdare', ['Rəşad', 'Aysel', 'Tural', 'Nigar']));
  }, []);

  const persistPlayers = (list: string[]) => {
    setPlayers(list);
    storage.setPartyPlayers('truthdare', list);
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
    onStartGame({ players, categoryId: selectedCategory });
  };

  const countForCat = (catId: string) =>
    catId === 'all' ? TD_ITEMS.length : TD_ITEMS.filter((i) => i.catId === catId).length;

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

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-300 text-xs font-bold">
          <Flame className="w-4 h-4" />
          <span>Doğruluq yoxsa Cəsarət</span>
        </div>
      </div>

      <div className="text-center space-y-1.5">
        <h2 className="text-2xl md:text-3xl font-black text-white">Oyunu Hazırla</h2>
        <p className="text-xs md:text-sm text-gray-400">
          Ruletka oyunçunu seçir — o isə <strong>Doğruluq</strong> və ya <strong>Cəsarət</strong> seçir!
        </p>
      </div>

      {/* Oyunçular */}
      <div className="rounded-2xl bg-game-card border border-game-border p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Users className="w-4 h-4 text-pink-400" />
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
            className="flex-1 px-4 py-2.5 rounded-xl bg-game-dark border border-game-border text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pink-400"
          />
          <button
            onClick={handleAddPlayer}
            className="px-4 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold text-sm transition-all flex items-center gap-1.5 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Əlavə et</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {players.map((p, idx) => (
            <div
              key={`${p}-${idx}`}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-game-dark border border-pink-500/25 text-xs font-semibold text-white"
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
          <span className="text-sm font-bold text-white">Kateqoriya</span>
          <span className="text-[11px] text-pink-300 font-semibold">{TD_ITEMS.length} kart</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {TD_CATEGORIES.map((cat) => {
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
                    ? 'bg-pink-500/20 border-pink-400 text-pink-200 shadow-lg shadow-pink-500/10'
                    : 'bg-game-dark border-game-border text-gray-300 hover:border-pink-500/40'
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

      <button
        onClick={handleStart}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-600 via-fuchsia-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-black text-base shadow-xl shadow-pink-600/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5"
      >
        <Play className="w-5 h-5 fill-current" />
        <span>Oyuna Başla!</span>
      </button>

      {/* Oyunun Tam İzahı */}
      <GameHowToPlay
        title="Doğruluq yoxsa Cəsarət Necə Oynanılır?"
        subtitle="Dostlar arasında səmimiyyət və gülüş yaradan klassik məclis oyunu. Platformada 200 Doğruluq + 200 Cəsarət olmaqla cəmi 400 kart var."
        accent="pink"
        steps={[
          {
            title: 'Ruletka Növbəti Oyunçunu Seçir',
            desc: '“Fırlat!” düyməsinə basılır və ruletka təsadüfi olaraq bir oyunçunun üzərində dayanır.',
          },
          {
            title: 'Doğruluq və ya Cəsarət Seçimi',
            desc: 'Seçilən oyunçu ekrandan iki variantdan birini seçir: “Doğruluq” (səmimi cavab verməli olduğu sual) və ya “Cəsarət” (yerinə yetirməli olduğu tapşırıq).',
          },
          {
            title: 'Kartı Yerinə Yetir və ya Dəyiş',
            desc: 'Kartı yerinə yetirdikdən sonra “Hazırdır!” düyməsinə basaraq növbəti tura keçin. Sual uyğun gəlməsə “Dəyiş” düyməsi ilə başqa kart aça bilərsiniz.',
          },
        ]}
        tip="Əvvəlcə “Dostlar” və ya “Gülməli” kateqoriyası ilə başlayıb, mühit qızışdıqda “Çətin / Sərt” bölməsinə keçmək daha əyləncəli olur."
      />
    </div>
  );
}
