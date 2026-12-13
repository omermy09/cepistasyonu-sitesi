# Cep İstasyonu — Web Sitesi

Aydın/Efeler'deki **Cep İstasyonu (Yegen GSM)** için mobil öncelikli, Türkçe, premium koyu
temalı vitrin sitesi. Online satış yoktur: müşteri ürünleri/fiyatları görür, hizmetleri
anlar ve WhatsApp ile hazır mesaj göndererek dükkâna gelir.

## Sayfalar

| Yol | Açıklama |
| --- | --- |
| `/` | Ana sayfa (hero, güven şeridi, kategoriler, öne çıkan ürünler, hizmetler, konum) |
| `/telefonlar` | Telefon vitrini (durum filtreleri: Tümü / Sıfır / İkinci El / Yenilenmiş) |
| `/bilgisayarlar` | Bilgisayar vitrini |
| `/saatler` | Saat vitrini |
| `/urun/[slug]` | Ürün detayı (galeri + tam ekran lightbox, benzer ürünler) |
| `/aksesuar-tamir` | Aksesuar & teknik servis talebi (form → hazır WhatsApp mesajı) |
| `/iletisim` | Adres, çalışma saatleri, Google Haritalar, sosyal linkler |
| `/admin` | Şifreli ürün ekleme/düzenleme/silme paneli |

## Kurulum

```bash
npm install
cp .env.example .env.local   # değerleri doldurun
npm run dev                  # yalnızca sayfalar
npm run build                # statik export → out/
npm start                    # out/ önizlemesi (npx serve out)
```

Fonksiyonlarla birlikte üretim birebir yerel test (wrangler):

```bash
# .dev.vars: ADMIN_PASSWORD=..., GH_TOKEN=..., GH_BRANCH=main
npm run build && npx wrangler pages dev ./out --port 8081 --kv DATA
```

### Ortam değişkenleri (`.env.local`)

| Değişken | Açıklama |
| --- | --- |
| `NEXT_PUBLIC_WHATSAPP` | WhatsApp numarası (uluslararası, sadece rakam; örn. `905...`). **Boşsa** WhatsApp butonları pasif görünür ve "Numara yakında eklenecek" yazar. Hiçbir metne/JSON-LD'ye numara uydurulmaz. |
| `ADMIN_PASSWORD` | `/admin` paneli şifresi. Tanımlı değilse giriş yapılamaz. |

> `NEXT_PUBLIC_*` değişkenleri derleme anında gömülür; numarayı değiştirdikten sonra
> derlemeyi yeniden başlatın. **Canlıda** bu değerler Cloudflare Pages ortam
> değişkenleri olarak tanımlanır — bkz. [DEPLOY.md](DEPLOY.md).

## Dağıtım

Ücretsiz Cloudflare Pages üzerine statik export + Functions olarak dağıtılır
(₺0, kredi kartı yok). Ürün kaydı → GitHub commit → otomatik yeniden build (~1-2 dk).
Adım adım kurulum: **[DEPLOY.md](DEPLOY.md)**.

## Veri & ürünler

- **Ürünler:** kaynak gerçek depodaki `data/products.json` dosyasıdır (seed örnek
  veri dahildir). Yönetim paneli bu dosyayı **GitHub API üzerinden commit'ler**;
  Cloudflare Pages push'u algılayıp siteyi yeniden build eder — böylece yeni ilan
  ~1-2 dakikada canlıya yansır.
- **Fotoğraflar:** Cloudflare KV'de `file:<ad>` anahtarıyla **orijinal kalitede**
  saklanır, `functions/api/files/[[path]].ts` üzerinden `/api/files/<dosya>`
  adresiyle servis edilir (en fazla 20 MB; jpg/png/webp/gif/avif).
- **API:** Next.js API route'ları yoktur; tüm uçlar Cloudflare **Pages Functions**
  (`functions/api/...`) olarak çalışır — `/api/products` (liste herkese açık, yazma
  korumalı), `/api/admin/*` (giriş/oturum/çıkış/yükleme), `/api/files/*`.
- **Oturum:** httpOnly çerezli, `ADMIN_PASSWORD` üzerinden HMAC ile türetilir;
  şifre hiçbir yere yazılmaz (panelde `Authorization: Bearer` da desteklenir).
- **Statik sayfalar** build anında `data/products.json`'dan üretilir
  (`output: "export"`); `/admin` sayfası da statiktir, veriyi fonksiyonlardan okur.
- Logolar tek bileşenden gelir: `src/components/Logo.tsx` (`public/logo-mark.png`
  amblem + HTML metni; `public/logo-full.png` tam kilit — OG/JSON-LD). Logo
  değişikliği yalnızca bu dosyalar ve `Logo` bileşeninden yapılır.

## Notlar

- Ürün fotoğrafları şu an örnek/placeholder görsellerdir; mağazanın kendi
  fotoğraflarıyla değiştirilmelidir.
- WhatsApp Business API, otomasyon veya sipariş/ödeme altyapısı **yoktur**;
  yalnızca `wa.me` bağlantısı ile hazır mesaj açılır.
- Gelecek kod değişikliklerinde PR birleştirmeden önce `git pull origin main`
  yapın; `data/products.json` canlıda admin paneli tarafından güncellenir.
