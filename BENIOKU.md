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
