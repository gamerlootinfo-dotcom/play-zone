'use client';

/**
 * PlayZone — Google AdMob (Capacitor) inteqrasiya modulu.
 *
 * QEYD:
 * - Hazırda Google-un rəsmi TEST reklam ID-ləri istifadə olunur.
 * - Play Store-a çıxmazdan əvvəl öz AdMob hesabınızdan aldığınız real ID-ləri
 *   aşağıdakı `ADMOB_CONFIG` obyektinə yazın.
 * - Veb brauzerdə (Capacitor olmadığı halda) bu funksiyalar xəta vermədən ötürülür.
 */

export const ADMOB_CONFIG = {
  // Real yayımlayanda false edin!
  isTesting: true,

  // Rəsmi Google AdMob Android TEST ID-ləri
  android: {
    bannerId: 'ca-app-pub-3940256099942544/6300978111',
    interstitialId: 'ca-app-pub-3940256099942544/1033173712',
    appOpenId: 'ca-app-pub-3940256099942544/9257395921',
  },

  // İstifadəçini sıxmamaq üçün: neçə oyun bitdikdən sonra tam ekran reklam çıxsın
  interstitialEveryNGames: 2,
};

interface CapacitorGlobal {
  isNativePlatform?: () => boolean;
  Plugins?: {
    AdMob?: {
      initialize: (opts?: Record<string, unknown>) => Promise<void>;
      showBanner: (opts: Record<string, unknown>) => Promise<void>;
      hideBanner: () => Promise<void>;
      prepareInterstitial: (opts: Record<string, unknown>) => Promise<void>;
      showInterstitial: () => Promise<void>;
    };
  };
}

let isInitialized = false;
let completedGamesCount = 0;

function getNativeAdMob() {
  if (typeof window === 'undefined') return null;
  const cap = (window as unknown as { Capacitor?: CapacitorGlobal }).Capacitor;
  if (!cap?.isNativePlatform?.()) return null;
  return cap.Plugins?.AdMob ?? null;
}

/** Tətbiq açılanda 1 dəfə çağırılır */
export async function initAdMob(): Promise<void> {
  if (isInitialized) return;
  const adMob = getNativeAdMob();
  if (!adMob) return;

  try {
    await adMob.initialize({
      initializeForTesting: ADMOB_CONFIG.isTesting,
    });
    isInitialized = true;
    await showBannerAd();
  } catch (err) {
    console.warn('[AdMob] init error:', err);
  }
}

/** Ekranın altında sabit Banner reklam göstər */
export async function showBannerAd(): Promise<void> {
  const adMob = getNativeAdMob();
  if (!adMob) return;

  try {
    await adMob.showBanner({
      adId: ADMOB_CONFIG.android.bannerId,
      adSize: 'ADAPTIVE_BANNER',
      position: 'BOTTOM_CENTER',
      margin: 0,
      isTesting: ADMOB_CONFIG.isTesting,
    });
  } catch (err) {
    console.warn('[AdMob] banner error:', err);
  }
}

/** Banner reklamı gizlət */
export async function hideBannerAd(): Promise<void> {
  const adMob = getNativeAdMob();
  if (!adMob) return;

  try {
    await adMob.hideBanner();
  } catch (err) {
    console.warn('[AdMob] hideBanner error:', err);
  }
}

/**
 * Oyun bitdikdə və ya "Yenidən oyna" basıldıqda çağırın.
 * Hər `interstitialEveryNGames` oyundan bir tam ekran reklam göstərir.
 */
export async function showInterstitialOnGameEnd(): Promise<void> {
  completedGamesCount += 1;
  if (completedGamesCount % ADMOB_CONFIG.interstitialEveryNGames !== 0) return;

  const adMob = getNativeAdMob();
  if (!adMob) return;

  try {
    await adMob.prepareInterstitial({
      adId: ADMOB_CONFIG.android.interstitialId,
      isTesting: ADMOB_CONFIG.isTesting,
    });
    await adMob.showInterstitial();
  } catch (err) {
    console.warn('[AdMob] interstitial error:', err);
  }
}
