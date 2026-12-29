'use client';

import React, { useState, useEffect } from 'react';
import { initAdMob, showInterstitialOnGameEnd } from '@/utils/admob';
import ParticleBackground from '@/components/ParticleBackground';
import HomeBar from '@/components/HomeBar';
import Lobby from '@/components/Lobby';
import ImposterSetup from '@/components/imposter/ImposterSetup';
import CardReveal from '@/components/imposter/CardReveal';
import GameArena from '@/components/imposter/GameArena';
import MafiaSetup from '@/components/mafia/MafiaSetup';
import MafiaCardReveal from '@/components/mafia/MafiaCardReveal';
import MafiaArena from '@/components/mafia/MafiaArena';
import BombSetup, { BombConfig } from '@/components/bomb/BombSetup';
import BombArena from '@/components/bomb/BombArena';
import TruthDareSetup, { TruthDareConfig } from '@/components/truthdare/TruthDareSetup';
import TruthDareArena from '@/components/truthdare/TruthDareArena';
import MostLikelySetup, { MostLikelyConfig } from '@/components/mostlikely/MostLikelySetup';
import MostLikelyArena from '@/components/mostlikely/MostLikelyArena';
import TabooSetup, { TabooConfig } from '@/components/taboo/TabooSetup';
import TabooArena from '@/components/taboo/TabooArena';
import RulesModal from '@/components/RulesModal';
import SettingsModal from '@/components/SettingsModal';
import { GameType, NavigationTab, Player, ImposterGameState, MafiaPlayer, MafiaGameState } from '@/types';
import { sounds } from '@/utils/audio';
import { storage } from '@/utils/storage';
import { MAFIA_ROLES } from '@/data/mafiaRoles';
import { AVATAR_COLORS, AVATAR_EMOJIS, WORD_PAIRS } from '@/data/words';

export default function HomePage() {
  // Əsas Naviqasiya Vəziyyəti
  const [activeTab, setActiveTab] = useState<NavigationTab>('lobby');
  const [selectedGame, setSelectedGame] = useState<GameType | null>(null);
  const [isRulesOpen, setIsRulesOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // İmposter Oyunu Vəziyyətləri
  const [imposterState, setImposterState] = useState<ImposterGameState>('setup');
  const [players, setPlayers] = useState<Player[]>([]);
  const [activeWordPair, setActiveWordPair] = useState<{
    civilian: string;
    imposter: string;
    category: string;
    icon: string;
  }>({
    civilian: 'Çay',
    imposter: 'Qəhvə',
    category: 'Qida & İçki',
    icon: '🍕',
  });

  // Mafia Oyunu Vəziyyətləri
  const [mafiaState, setMafiaState] = useState<MafiaGameState>('setup');
  const [mafiaPlayers, setMafiaPlayers] = useState<MafiaPlayer[]>([]);

  // Saatlı Bomba Vəziyyətləri
  const [bombState, setBombState] = useState<'setup' | 'arena'>('setup');
  const [bombConfig, setBombConfig] = useState<BombConfig | null>(null);

  // Doğruluq yoxsa Cəsarət Vəziyyətləri
  const [tdState, setTdState] = useState<'setup' | 'arena'>('setup');
  const [tdConfig, setTdConfig] = useState<TruthDareConfig | null>(null);

  // Kim Daha Çox Ehtimalla Vəziyyətləri
  const [mlState, setMlState] = useState<'setup' | 'arena'>('setup');
  const [mlConfig, setMlConfig] = useState<MostLikelyConfig | null>(null);

  // Söz Tapma (Tabu) Vəziyyətləri
  const [tabooState, setTabooState] = useState<'setup' | 'arena'>('setup');
  const [tabooConfig, setTabooConfig] = useState<TabooConfig | null>(null);

  // Səs idarəsi
  const handleToggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    sounds.setMuted(nextMute);
  };

  // Native Android (Capacitor) mühitində AdMob-u başlat
  useEffect(() => {
    initAdMob();
  }, []);

  // Naviqasiya Seçimi
  const handleSelectTab = (tab: NavigationTab) => {
    setActiveTab(tab);
    if (tab === 'rules') {
      setIsRulesOpen(true);
    } else if (tab === 'settings') {
      setIsSettingsOpen(true);
    }
  };

  // Oyun Seçimi (Lobi -> Oyun)
  const handleSelectGame = (game: GameType) => {
    if (game === 'imposter') {
      setSelectedGame('imposter');
      setImposterState('setup');
    } else if (game === 'mafia') {
      setSelectedGame('mafia');
      setMafiaState('setup');
    } else if (game === 'bomb') {
      setSelectedGame('bomb');
      setBombState('setup');
    } else if (game === 'truth-dare') {
      setSelectedGame('truth-dare');
      setTdState('setup');
    } else if (game === 'most-likely') {
      setSelectedGame('most-likely');
      setMlState('setup');
    } else if (game === 'taboo') {
      setSelectedGame('taboo');
      setTabooState('setup');
    }
  };

  // Lobiyə qayıdış
  const handleGoHome = () => {
    setSelectedGame(null);
    setImposterState('setup');
    setMafiaState('setup');
    setBombState('setup');
    setTdState('setup');
    setMlState('setup');
    setTabooState('setup');
    setActiveTab('lobby');
  };

  // İmposter Oyunu Başladı (Quraşdırma bitdi -> Kart baxışı)
  const handleStartImposterGame = (
    newPlayers: Player[],
    categoryId: string,
    wordPair: { civilian: string; imposter: string; category: string; icon: string }
  ) => {
    setPlayers(newPlayers);
    setActiveWordPair(wordPair);
    setImposterState('reveal');
  };

  // Bütün İmposter kartlarına baxıldı -> Arena
  const handleAllCardsRevealed = () => {
    setImposterState('arena');
  };

  // Mafia Oyunu Başladı (Quraşdırma bitdi -> Kart baxışı)
  const handleStartMafiaGame = (newMafiaPlayers: MafiaPlayer[]) => {
    setMafiaPlayers(newMafiaPlayers);
    setMafiaState('reveal');
  };

  // Bütün Mafia kartlarına baxıldı -> Arena
  const handleAllMafiaCardsRevealed = () => {
    setMafiaState('arena');
  };

  // Eyni oyunçularla yenidən Mafia başlatmaq (adları təkrar yazmadan)
  const handleRestartMafiaSamePlayers = () => {
    showInterstitialOnGameEnd();
    const rawNames = mafiaPlayers.length > 0 ? mafiaPlayers.map((p) => p.name) : storage.getMafiaPlayers();
    const settings = storage.getMafiaSettings();

    const rolesPool: (typeof MAFIA_ROLES)[keyof typeof MAFIA_ROLES][] = [];
    if (settings.includeDon) rolesPool.push(MAFIA_ROLES.don);
    for (let i = 0; i < settings.mafiaCount; i++) {
      rolesPool.push(MAFIA_ROLES.mafia);
    }
    if (settings.includeSheriff) rolesPool.push(MAFIA_ROLES.sheriff);
    if (settings.includeDoctor) rolesPool.push(MAFIA_ROLES.doctor);
    if (settings.includeManiac) rolesPool.push(MAFIA_ROLES.maniac);

    while (rolesPool.length < rawNames.length) {
      rolesPool.push(MAFIA_ROLES.civilian);
    }

    for (let i = rolesPool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rolesPool[i], rolesPool[j]] = [rolesPool[j], rolesPool[i]];
    }

    const tempPlayers = rawNames.map((name, idx) => ({
      id: `mp-${idx}-${Date.now()}`,
      name,
      avatarColor: AVATAR_COLORS[idx % AVATAR_COLORS.length],
      avatarEmoji: AVATAR_EMOJIS[idx % AVATAR_EMOJIS.length],
      role: rolesPool[idx],
    }));

    const mafiaTeamNames = tempPlayers
      .filter((p) => p.role.id === 'mafia' || p.role.id === 'don')
      .map((p) => p.name);

    const finalPlayers: MafiaPlayer[] = tempPlayers.map((p) => {
      const isBlack = p.role.id === 'mafia' || p.role.id === 'don';
      return {
        ...p,
        allies: isBlack ? mafiaTeamNames.filter((n) => n !== p.name) : undefined,
      };
    });

    handleStartMafiaGame(finalPlayers);
  };

  // Eyni oyunçularla yenidən Imposter başlatmaq (adları təkrar yazmadan)
  const handleRestartImposterSamePlayers = () => {
    showInterstitialOnGameEnd();
    const rawNames = players.length > 0 ? players.map((p) => p.name) : storage.getImposterPlayers();
    const settings = storage.getImposterSettings();

    const availablePairs = settings.selectedCategory === 'all'
      ? WORD_PAIRS
      : WORD_PAIRS.filter((p) => p.catId === settings.selectedCategory);

    const randomIndex = Math.floor(Math.random() * availablePairs.length);
    const chosen = availablePairs[randomIndex] || WORD_PAIRS[0];

    const shouldSwap = Math.random() > 0.5;
    const randomPair = {
      civilian: shouldSwap ? chosen.imposter : chosen.civilian,
      imposter: shouldSwap ? chosen.civilian : chosen.imposter,
      category: chosen.category,
      icon: chosen.icon,
    };

    const imposterIndices = new Set<number>();
    const maxImposters = Math.min(settings.imposterCount, Math.floor((rawNames.length - 1) / 2) || 1);
    while (imposterIndices.size < maxImposters) {
      imposterIndices.add(Math.floor(Math.random() * rawNames.length));
    }

    const newPlayers: Player[] = rawNames.map((name, idx) => ({
      id: `p-${idx}-${Date.now()}`,
      name,
      avatarColor: AVATAR_COLORS[idx % AVATAR_COLORS.length],
      avatarEmoji: AVATAR_EMOJIS[idx % AVATAR_EMOJIS.length],
      isImposter: imposterIndices.has(idx),
      word: imposterIndices.has(idx) ? randomPair.imposter : randomPair.civilian,
    }));

    handleStartImposterGame(newPlayers, settings.selectedCategory, randomPair);
  };

  return (
    <main className="relative min-h-screen flex flex-col justify-between pt-14 md:pt-20 pb-16 md:pb-6 overflow-x-hidden">
      {/* İşıqlı Partikıl Arxa Fonu */}
      <ParticleBackground />

      {/* Əsas Oyun Məzmunu */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center w-full">
        {/* 1. LOBİ (Oyun Seçilməyibsə) */}
        {!selectedGame && (
          <Lobby
            onSelectGame={handleSelectGame}
            onOpenRules={() => setIsRulesOpen(true)}
          />
        )}

        {/* 2. İMPOSTER OYUN SƏHNƏLƏRİ */}
        {selectedGame === 'imposter' && (
          <>
            {/* 2.1 Quraşdırma Mərhələsi */}
            {imposterState === 'setup' && (
              <ImposterSetup
                onStartGame={handleStartImposterGame}
                onBackToLobby={handleGoHome}
              />
            )}

            {/* 2.2 Kart Baxışı (Hold to Reveal) */}
            {imposterState === 'reveal' && (
              <CardReveal
                players={players}
                wordPairCategory={activeWordPair.category}
                wordPairIcon={activeWordPair.icon}
                onAllCardsRevealed={handleAllCardsRevealed}
                onResetGame={() => setImposterState('setup')}
              />
            )}

            {/* 2.3 Oyun Arenası (İlk Başlayan Seçimi və İmposterləri Aç) */}
            {imposterState === 'arena' && (
              <GameArena
                players={players}
                wordPair={activeWordPair}
                onPlayAgain={handleRestartImposterSamePlayers}
                onEditSetup={() => setImposterState('setup')}
                onNewGameSetup={handleGoHome}
              />
            )}
          </>
        )}

        {/* 3. MAFIA OYUN SƏHNƏLƏRİ */}
        {selectedGame === 'mafia' && (
          <>
            {/* 3.1 Mafia Quraşdırma */}
            {mafiaState === 'setup' && (
              <MafiaSetup
                onStartGame={handleStartMafiaGame}
                onBackToLobby={handleGoHome}
              />
            )}

            {/* 3.2 Mafia Kart Baxışı (Hold to Reveal) */}
            {mafiaState === 'reveal' && (
              <MafiaCardReveal
                players={mafiaPlayers}
                onAllCardsRevealed={handleAllMafiaCardsRevealed}
                onResetGame={() => setMafiaState('setup')}
              />
            )}

            {/* 3.3 Mafia Arena / Gecə-Gündüz Aparıcı və Rolları Aç */}
            {mafiaState === 'arena' && (
              <MafiaArena
                players={mafiaPlayers}
                onPlayAgain={handleRestartMafiaSamePlayers}
                onEditSetup={() => setMafiaState('setup')}
                onNewGameSetup={handleGoHome}
              />
            )}
          </>
        )}

        {/* 4. SAATLI BOMBA */}
        {selectedGame === 'bomb' && (
          <>
            {bombState === 'setup' && (
              <BombSetup
                onStartGame={(cfg) => {
                  setBombConfig(cfg);
                  setBombState('arena');
                }}
                onBackToLobby={handleGoHome}
              />
            )}
            {bombState === 'arena' && bombConfig && (
              <BombArena
                config={bombConfig}
                onEditSetup={() => setBombState('setup')}
                onGoHome={handleGoHome}
              />
            )}
          </>
        )}

        {/* 5. DOĞRULUQ YOXSA CƏSARƏT */}
        {selectedGame === 'truth-dare' && (
          <>
            {tdState === 'setup' && (
              <TruthDareSetup
                onStartGame={(cfg) => {
                  setTdConfig(cfg);
                  setTdState('arena');
                }}
                onBackToLobby={handleGoHome}
              />
            )}
            {tdState === 'arena' && tdConfig && (
              <TruthDareArena
                config={tdConfig}
                onEditSetup={() => setTdState('setup')}
                onGoHome={handleGoHome}
              />
            )}
          </>
        )}

        {/* 6. KİM DAHA ÇOX EHTİMALLA…? */}
        {selectedGame === 'most-likely' && (
          <>
            {mlState === 'setup' && (
              <MostLikelySetup
                onStartGame={(cfg) => {
                  setMlConfig(cfg);
                  setMlState('arena');
                }}
                onBackToLobby={handleGoHome}
              />
            )}
            {mlState === 'arena' && mlConfig && (
              <MostLikelyArena
                config={mlConfig}
                onEditSetup={() => setMlState('setup')}
                onGoHome={handleGoHome}
              />
            )}
          </>
        )}

        {/* 7. SÖZ TAPMA (TABU) */}
        {selectedGame === 'taboo' && (
          <>
            {tabooState === 'setup' && (
              <TabooSetup
                onStartGame={(cfg) => {
                  setTabooConfig(cfg);
                  setTabooState('arena');
                }}
                onBackToLobby={handleGoHome}
              />
            )}
            {tabooState === 'arena' && tabooConfig && (
              <TabooArena
                config={tabooConfig}
                onEditSetup={() => setTabooState('setup')}
                onGoHome={handleGoHome}
              />
            )}
          </>
        )}
      </div>

      {/* Naviqasiya Paneli (Masaüstü & Mobil Home Bar) */}
      <HomeBar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onGoHome={handleGoHome}
      />

      {/* Qaydalar Modalı */}
      <RulesModal
        isOpen={isRulesOpen}
        onClose={() => {
          setIsRulesOpen(false);
          if (activeTab === 'rules') setActiveTab('lobby');
        }}
      />

      {/* Ayarlar / Haqqında Modalı */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => {
          setIsSettingsOpen(false);
          if (activeTab === 'settings') setActiveTab('lobby');
        }}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />
    </main>
  );
}
