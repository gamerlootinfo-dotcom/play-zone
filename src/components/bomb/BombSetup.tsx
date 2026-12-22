'use client';

import React, { useState, useEffect } from 'react';
import { Bomb, Plus, Trash2, Users, Play, ArrowLeft, Timer, Heart } from 'lucide-react';
import { BOMB_CATEGORIES } from '@/data/bombTopics';
import { sounds, triggerHaptic } from '@/utils/audio';
import { storage } from '@/utils/storage';
import GameHowToPlay from '@/components/GameHowToPlay';

export type BombSpeedMode = 'fast' | 'random' | 'long';

export interface BombConfig {
  players: string[];
  categoryId: string;
  speed: BombSpeedMode;
  lives: number;
}

interface BombSetupProps {
  onStartGame: (config: BombConfig) => void;
  onBackToLobby: () => void;
}

export default function BombSetup({ onStartGame, onBackToLobby }: BombSetupProps) {
  const [players, setPlayers] = useState<string[]>(['Rəşad', 'Aysel', 'Tural', 'Nigar']);
  const [newName, setNewName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [speed, setSpeed] = useState<BombSpeedMode>('random');
  const [lives, setLives] = useState(3);

  useEffect(() => {
    setPlayers(storage.getPartyPlayers('bomb', ['Rəşad', 'Aysel', 'Tural', 'Nigar']));
  }, []);

  const persistPlayers = (list: string[]) => {
    setPlayers(list);
    storage.setPartyPlayers('bomb', list);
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
    onStartGame({ players, categoryId: selectedCategory, speed, lives });
  };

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

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs font-bold">
          <Bomb className="w-4 h-4" />
          <span>Saatlı Bomba</span>
        </div>
      </div>

      {/* Başlıq */}
      <div className="text-center space-y-1.5">
        <h2 className="text-2xl md:text-3xl font-black text-white">Oyunu Hazırla</h2>
        <p className="text-xs md:text-sm text-gray-400">
          Mövzuya uyğun cavab deyib telefonu növbəti oyunçuya ötürün — bomba əlinizdə partlamasın!
        </p>
      </div>

      {/* Oyunçular */}
      <div className="rounded-2xl bg-game-card border border-game-border p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Users className="w-4 h-4 text-orange-400" />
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
            className="flex-1 px-4 py-2.5 rounded-xl bg-game-dark border border-game-border text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-400"
          />
          <button
            onClick={handleAddPlayer}
            className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm transition-all flex items-center gap-1.5 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Əlavə et</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {players.map((p, idx) => (
            <div
              key={`${p}-${idx}`}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-game-dark border border-orange-500/25 text-xs font-semibold text-white"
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
        <div className="text-sm font-bold text-white">Mövzu Kateqoriyası</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {BOMB_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  sounds.playClick();
                  setSelectedCategory(cat.id);
                }}
                className={`p-3 rounded-xl border text-left transition-all flex items-center gap-2 text-xs font-bold ${
                  active
                    ? 'bg-orange-500/20 border-orange-400 text-orange-200 shadow-lg shadow-orange-500/10'
                    : 'bg-game-dark border-game-border text-gray-300 hover:border-orange-500/40'
                }`}
              >
                <span className="text-base">{cat.icon}</span>
                <span className="leading-tight">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sürət və Can sayı */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-game-card border border-game-border p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Timer className="w-4 h-4 text-amber-400" />
            <span>Bomba Vaxtı</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {([
              { id: 'fast', label: 'Sürətli', sub: '10–22s' },
              { id: 'random', label: 'Təsadüfi', sub: '12–40s' },
              { id: 'long', label: 'Uzun', sub: '25–55s' },
            ] as { id: BombSpeedMode; label: string; sub: string }[]).map((opt) => (
              <button
                key={opt.id}
                onClick={() => {
                  sounds.playClick();
                  setSpeed(opt.id);
                }}
                className={`p-2.5 rounded-xl border text-center transition-all ${
                  speed === opt.id
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-game-dark border-game-border text-gray-400 hover:border-amber-500/40'
                }`}
              >
                <div className="text-xs font-bold">{opt.label}</div>
                <div className="text-[10px] opacity-75">{opt.sub}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-game-card border border-game-border p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Heart className="w-4 h-4 text-rose-400" />
            <span>Can Sayı</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[2, 3, 5].map((l) => (
              <button
                key={l}
                onClick={() => {
                  sounds.playClick();
                  setLives(l);
                }}
                className={`p-2.5 rounded-xl border text-center transition-all ${
                  lives === l
                    ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                    : 'bg-game-dark border-game-border text-gray-400 hover:border-rose-500/40'
                }`}
              >
                <div className="text-sm font-black">{l} ❤️</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Başla düyməsi */}
      <button
        onClick={handleStart}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-600 via-red-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-black text-base shadow-xl shadow-orange-600/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5"
      >
        <Play className="w-5 h-5 fill-current" />
        <span>Bombanı İşə Sal!</span>
      </button>

      {/* Oyunun Tam İzahı */}
      <GameHowToPlay
        title="Saatlı Bomba Necə Oynanılır?"
        subtitle="Sürətli reaksiya və diqqət tələb edən əyləncəli məclis oyunudur. Dəqiq partlayış vaxtı gizlidir — hər an partlaya bilər!"
        accent="orange"
        steps={[
          {
            title: 'Mövzu Açılır və Bomba İşə Düşür',
            desc: 'Ekranda təsadüfi bir mövzu çıxır (məsələn, “Bakıdakı metro stansiyaları” və ya “Qırmızı meyvələr”). Sürətlənən tik-tak səsi ilə taymer başlayır.',
          },
          {
            title: 'Cavab Ver və Telefonu Ötür',
            desc: 'Növbəsi çatan oyunçu mövzuya uyğun təkrar olunmayan 1 söz deyir, dərhal “CAVAB DEDİM — ÖTÜR!” düyməsinə basır və telefonu yanındakına verir.',
          },
          {
            title: 'Bomba Partlayanda Can Gedir',
            desc: 'Bomba kimin əlində partlayarsa, həmin oyunçu 1 can itirir. Bütün canları bitən oyunçu oyundan çıxır.',
          },
          {
            title: 'Qalib',
            desc: 'Ən sonda canı qalan sonuncu oyunçu qalib elan olunur! Sonda “Yenidən Oyna” düyməsi ilə adları təkrar yazmadan yeni oyun başlada bilərsiniz.',
          },
        ]}
        tip="Daha gərgin və sürətli oyun üçün “Sürətli (10–22s)” rejimini seçin və telefonun səsini açıq saxlayın."
      />
    </div>
  );
}
