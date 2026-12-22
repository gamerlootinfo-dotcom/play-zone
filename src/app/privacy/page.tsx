import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Məxfilik Siyasəti | PLAYZONE',
  description: 'PLAYZONE partiya oyunları tətbiqinin məxfilik siyasəti.',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-game-dark text-gray-200 px-4 py-10 md:py-16">
      <div className="max-w-2xl mx-auto space-y-6 rounded-3xl bg-game-card border border-game-border p-6 md:p-10 shadow-2xl">
        <div className="space-y-2 border-b border-game-border pb-4">
          <h1 className="text-2xl md:text-3xl font-black text-white">
            Məxfilik Siyasəti (Privacy Policy)
          </h1>
          <p className="text-xs text-gray-400">Son yenilənmə: 2026</p>
        </div>

        <section className="space-y-2 text-sm leading-relaxed text-gray-300">
          <h2 className="text-base font-bold text-purple-300">1. Ümumi məlumat</h2>
          <p>
            <strong>PLAYZONE</strong> dostlarla bir telefon üzərindən (oflayn) oynanan partiya oyunları
            platformasıdır. İstifadəçi məxfiliyinə tam hörmət edirik.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-gray-300">
          <h2 className="text-base font-bold text-purple-300">2. Toplanılan məlumatlar</h2>
          <p>
            Tətbiq heç bir şəxsi məlumatınızı (ad, e-poçt, telefon nömrəsi, məkan və ya cihaz
            identifikatoru) serverlərimizə <strong>göndərmir və toplamır</strong>.
          </p>
          <p>
            Oyunlarda yazdığınız oyunçu adları və seçdiyiniz ayarlar yalnız sizin cihazınızın lokal
            yaddaşında (<code>localStorage</code>) saxlanılır ki, növbəti dəfə təkrar yazmayasınız.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-gray-300">
          <h2 className="text-base font-bold text-purple-300">3. Üçüncü tərəf xidmətləri və reklamlar</h2>
          <p>
            Android tətbiq versiyasında reklam göstərmək üçün <strong>Google AdMob</strong> xidmətindən
            istifadə oluna bilər. Google AdMob reklamların fərdiləşdirilməsi və performansının ölçülməsi
            üçün cihazın reklam identifikatorundan (Advertising ID) istifadə edə bilər.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-gray-300">
          <h2 className="text-base font-bold text-purple-300">4. Məlumatların silinməsi</h2>
          <p>
            Saxlanılan oyunçu adlarını və ayarları istənilən vaxt tətbiqin yaddaşını (və ya brauzer
            keşini) təmizləməklə silə bilərsiniz.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-gray-300">
          <h2 className="text-base font-bold text-purple-300">5. Əlaqə</h2>
          <p>
            Məxfilik siyasəti ilə bağlı suallarınız üçün GitHub səhifəmiz və ya rəsmi əlaqə ünvanımız
            vasitəsilə müraciət edə bilərsiniz.
          </p>
        </section>

        <div className="pt-4 border-t border-game-border">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-bold transition-all"
          >
            ← Oyunlara qayıt
          </Link>
        </div>
      </div>
    </main>
  );
}
