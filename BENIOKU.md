# Takiple • Öğretmen Portalı (v2)

Sınıf değerlendirme, konuşma sınavı, ders katılımı ve kitap okuma takibi. Tüm veriler **yalnızca öğretmenin cihazında** (tarayıcı hafızası) tutulur; sunucuya hiçbir öğrenci verisi gitmez.

## Derleme

```bash
npm install
npm run build        # → dist/
```

Çıktılar:

| Dosya | Ne işe yarar |
|---|---|
| `dist/` klasörü | Web/PWA sürümü. Herhangi bir statik barındırmaya (GitHub Pages, Netlify, Cloudflare Pages, kendi sunucunuz) olduğu gibi yüklenir. HTTPS şart (kamera, ana ekrana yükleme ve çevrimdışı çalışma için). |
| `dist/takiple-tek-dosya.html` | Tek dosya sürümü. İnternetsiz çalışır, eskisi gibi dosyaya dokunarak açılır. Güncelleme otomatik gelmez. |

İkonları yeniden üretmek için: `python3 scripts/make_icons.py`
Duman testi (sunucu açıkken): `python3 scripts/smoke_test.py http://127.0.0.1:4173/ shots`

## Yayın ve güncelleme

Canlı adres: **https://mtuyar.github.io/takiple-ogretmen/** · tek dosya: https://mtuyar.github.io/takiple-ogretmen/takiple-tek-dosya.html

`main` dalına her push'ta GitHub Actions derleyip GitHub Pages'e yayınlar (`.github/workflows/pages.yml`).
Telefondaki uygulama bir sonraki açılışta yeni sürümü fark eder, altta **“Yeni sürüm hazır → Güncelle”** bandı çıkar. Veriler korunur.
Sürüm numarası `package.json` → `version`.

## Kaynak yapısı

- `src/head.part.html`, `src/body.part.html`: sayfa iskeleti ve tüm pencereler
- `src/app.js`: uygulama mantığı
- `src/styles.css`: Tailwind + özel stiller
- `src/vendor/`: QR üretme kütüphanesi (diğerleri npm'den)

## Veri anahtarları (localStorage), v1 ile aynı

- `egitim_portal_state_v16`: sınıflar, öğrenciler, puanlar
- `takiple_book_catalog_v1`, `takiple_book_readings_v1`: kitaplar
- `takiple_meta_v1`: son yedek zamanı
- `takiple_snapshot_v1`: yedek yükleme/sıfırlama öncesi otomatik kopya

Yedek dosyası (`takiple_yedek_*.json`) v1 ile uyumludur: kök nesne yine `state`, kitaplar `takipleBooks` alanında.

## Android uygulaması (APK)

```bash
npm run apk     # web derle → Capacitor senkronla → imzalı APK: release/Takiple.apk
```

- Paket adı `com.mtuyar.takiple`, sürüm `package.json` → `version` (2.1.0 → versionCode 20100). **Her yeni APK'da sürümü artır.**
- Veriler uygulamanın kendi hafızasında (WebView localStorage) durur, Chrome'dan bağımsızdır. Uygulama silinirse gider; güncelleme kurulumunda kalır.
- Excel, PDF ve yedekler telefonda **Belgeler/Takiple** klasörüne kaydedilir, “Paylaş” ile WhatsApp/Drive/e-postaya gönderilir.
- Sesli komut telefonun kendi ses tanımasını kullanır (`@capacitor-community/speech-recognition`, `scripts/patch_plugins.mjs` ile yamalı).
- A4 karekod etiketleri telefonda PDF olarak üretilir.

### Yeni APK yayınlama
1. `package.json` sürümünü artır (ör. 2.1.1)
2. `npm run apk`
3. `gh release create v2.1.1 release/Takiple.apk --title "Takiple 2.1.1" --notes "..."`
4. `git push`: site güncellenir, `version.json` yeni sürümü gösterir, uygulama açılınca “Yeni sürüm hazır → İndir” bandı çıkar.

### İmza anahtarı (ÇOK ÖNEMLİ)
- Dosya: `~/.android/keystores/takiple-release.jks` (repoda yok)
- Şifre: Anahtarlık → `TAKIPLE_ANDROID_KEYSTORE_PASSWORD`
- Anahtarın kendisinin yedeği: Anahtarlık → `TAKIPLE_ANDROID_KEYSTORE_B64`
  (geri almak: `anahtarlik al TAKIPLE_ANDROID_KEYSTORE_B64 | base64 -d > ~/.android/keystores/takiple-release.jks`)
- Anahtar kaybolursa yeni APK eskisinin üzerine kurulamaz; kullanıcı yedek alıp uygulamayı silip yeniden kurmak zorunda kalır.
