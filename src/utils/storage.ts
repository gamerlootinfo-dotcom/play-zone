'use client';

const DEFAULT_MAFIA_PLAYERS = ['Rəşad', 'Aysel', 'Tural', 'Nigar', 'Elvin', 'Leyla'];
const DEFAULT_IMPOSTER_PLAYERS = ['Murad', 'Nigar', 'Elvin', 'Aysel'];

export interface MafiaSettings {
  mafiaCount: number;
  includeDon: boolean;
  includeSheriff: boolean;
  includeDoctor: boolean;
  includeManiac: boolean;
}

export const DEFAULT_MAFIA_SETTINGS: MafiaSettings = {
  mafiaCount: 1,
  includeDon: true,
  includeSheriff: true,
  includeDoctor: true,
  includeManiac: false,
};

export interface ImposterSettings {
  imposterCount: number;
  selectedCategory: string;
}

export const DEFAULT_IMPOSTER_SETTINGS: ImposterSettings = {
  imposterCount: 1,
  selectedCategory: 'all',
};

export const storage = {
  getMafiaPlayers(): string[] {
    if (typeof window === 'undefined') return DEFAULT_MAFIA_PLAYERS;
    try {
      const data = localStorage.getItem('playzone_mafia_players');
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Failed to load mafia players from storage', e);
    }
    return DEFAULT_MAFIA_PLAYERS;
  },

  setMafiaPlayers(players: string[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('playzone_mafia_players', JSON.stringify(players));
    } catch (e) {
      console.warn('Failed to save mafia players to storage', e);
    }
  },

  getImposterPlayers(): string[] {
    if (typeof window === 'undefined') return DEFAULT_IMPOSTER_PLAYERS;
    try {
      const data = localStorage.getItem('playzone_imposter_players');
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Failed to load imposter players from storage', e);
    }
    return DEFAULT_IMPOSTER_PLAYERS;
  },

  setImposterPlayers(players: string[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('playzone_imposter_players', JSON.stringify(players));
    } catch (e) {
      console.warn('Failed to save imposter players to storage', e);
    }
  },

  getMafiaSettings(): MafiaSettings {
    if (typeof window === 'undefined') return DEFAULT_MAFIA_SETTINGS;
    try {
      const data = localStorage.getItem('playzone_mafia_settings');
      if (data) {
        return { ...DEFAULT_MAFIA_SETTINGS, ...JSON.parse(data) };
      }
    } catch (e) {
      console.warn('Failed to load mafia settings', e);
    }
    return DEFAULT_MAFIA_SETTINGS;
  },

  setMafiaSettings(settings: MafiaSettings): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('playzone_mafia_settings', JSON.stringify(settings));
    } catch (e) {
      console.warn('Failed to save mafia settings', e);
    }
  },

  getImposterSettings(): ImposterSettings {
    if (typeof window === 'undefined') return DEFAULT_IMPOSTER_SETTINGS;
    try {
      const data = localStorage.getItem('playzone_imposter_settings');
      if (data) {
        return { ...DEFAULT_IMPOSTER_SETTINGS, ...JSON.parse(data) };
      }
    } catch (e) {
      console.warn('Failed to load imposter settings', e);
    }
    return DEFAULT_IMPOSTER_SETTINGS;
  },

  setImposterSettings(settings: ImposterSettings): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('playzone_imposter_settings', JSON.stringify(settings));
    } catch (e) {
      console.warn('Failed to save imposter settings', e);
    }
  },
<<<<<<< HEAD

  getPartyPlayers(key: string, fallback: string[] = DEFAULT_IMPOSTER_PLAYERS): string[] {
    if (typeof window === 'undefined') return fallback;
    try {
      const data = localStorage.getItem(`playzone_${key}_players`);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn(`Failed to load ${key} players from storage`, e);
    }
    return fallback;
  },

  setPartyPlayers(key: string, players: string[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(`playzone_${key}_players`, JSON.stringify(players));
    } catch (e) {
      console.warn(`Failed to save ${key} players to storage`, e);
    }
  },
=======
>>>>>>> 562bcc8f045ad110ee07bfe4c95e3ad6148778a5
};
