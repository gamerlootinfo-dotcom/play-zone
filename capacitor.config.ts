// Capacitor konfiqurasiyası (Android / iOS build üçün)
// İstifadə qaydası PLAYSTORE_GUIDE.md faylında yazılıb.
const config = {
  appId: 'com.playzone.app',
  appName: 'PlayZone',
  webDir: 'out',
  bundledWebRuntime: false,
  server: {
    androidScheme: 'https',
  },
  android: {
    backgroundColor: '#0b0e14',
    allowMixedContent: false,
  },
};

export default config;
