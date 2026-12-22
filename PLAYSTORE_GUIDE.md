# PlayZone — Android Tətbiq və Google Play Store Bələdçisi

Bu layihə həm **Capacitor** (tam oflayn real Android `.aab` / `.apk`), həm də **PWABuilder** (PWA → Play Store `.aab`) üçün tam hazır vəziyyətə gətirilib.

## Artıq hazır olanlar
- `next.config.mjs` — `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`
- `capacitor.config.ts` — `appId: com.playzone.app`, `webDir: out`
- `public/icons/` — real `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`
- `public/manifest.json` — Google Play / PWA uyğun tam manifest
- `src/app/privacy/page.tsx` — Play Console üçün hazır **Məxfilik Siyasəti** (`/privacy`)

---

## Variant 1: Capacitor ilə tam oflayn Android tətbiqi (.aab / .apk)

> **Tələb:** Kompüterdə **Node.js** və **Android Studio** quraşdırılmış olmalıdır.

```powershell
cd C:\Users\Pervan\Downloads\play-zone\play-zone

# 1. Paketləri quraşdır
npm install
npm install @capacitor/core @capacitor/cli @capacitor/android

# 2. Statik build al (out/ qovluğu yaranır)
npm run build

# 3. Android layihəsini əlavə et və sinxronlaşdır
npx cap add android
npx cap sync

# 4. Android Studio-nu aç
npx cap open android
```

Android Studio açıldıqdan sonra:
1. Üst menyudan **Build → Generate Signed Bundle / APK...** seçin.
2. **Android App Bundle** (`.aab`) seçin (Play Store bunu tələb edir).
3. **Create new...** ilə keystore yaradıb parollarını etibarlı yerdə saxlayın.
4. `release` seçib yaradın — `.aab` faylı hazırdır!

### Gələcəkdə kodu yenilədikdən sonra:
```powershell
npm run build
npx cap sync
```

---

## Variant 2: PWABuilder (Ən sürətli üsul)

1. Layihəni GitHub-a push edin ki, Vercel yayımlasın.
2. [https://www.pwabuilder.com/](https://www.pwabuilder.com/) saytını açın.
3. Vercel linkinizi daxil edin → **Start**.
4. **Package for stores → Android → Generate Package** seçib `.aab` faylını endirin.

---

## Google Play Console Checklist
- [ ] Google Play Developer hesabı ($25 birdəfəlik ödəniş)
- [ ] Privacy Policy linki: `https://<sayt-linkiniz>/privacy`
- [ ] İkon: `public/icons/icon-512.png`
- [ ] Feature Graphic: `1024×500` PNG
- [ ] Minimum 2 ədəd telefon ekran görüntüsü
- [ ] Yeni şəxsi hesablar üçün: Qapalı testdə **12 tester / 14 gün**
