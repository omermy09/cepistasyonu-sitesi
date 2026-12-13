# Dağıtım Rehberi — Cloudflare Pages (ücretsiz, ₺0)

Bu site **statik export + Cloudflare Pages Functions** mimarisindedir. Ücretli hosting,
kredi kartı ve sunucu yönetimi **yoktur**. Tüm kurulum bir kez yapılır, yaklaşık 20-30
dakika sürer.

## Mimari özeti

```
Yönetim paneli (/admin)  ──►  Cloudflare Pages Functions (functions/)
        │                          │
        │                          ├─ Ürünler: GitHub "data/products.json" dosyasına commit
        │                          ├─ Fotoğraflar: Cloudflare KV (DATA bağlaması)
        │                          └─ Oturum: httpOnly çerez (HMAC)
        │
        └─ Her ürün kaydı → GitHub push → Cloudflare otomatik yeniden build (~1-2 dk)
                                             │
                                             └─ Statik sayfalar taze veriyle üretilir (out/)
```

- **Kaynak gerçek (ürünler):** depodaki `data/products.json`. Admin paneli bu dosyayı
  GitHub API üzerinden commit'ler; Pages push'u algılayıp siteyi yeniden build eder.
- **Fotoğraflar:** Cloudflare KV'de (`file:<ad>` anahtarı), orijinal kalitede, en fazla 20 MB.
- **Ödeme/kart bilgisi istenmez.** Cloudflare ücretsiz planı bu kullanım için ömür boyu yeterlidir.

---

## Adım 0 — Gerekenler

- GitHub hesabınız (var: `omermy09`) — depo **açık (public)** olmalı.
- Bir e-posta ile **ücretsiz** Cloudflare hesabı (kredi kartı istenmez).
- Elinizde cep telefonu/PC — adımlar tarayıcıda yapılır.

---

## Adım 1 — GitHub erişim anahtarı (PAT) oluşturun

Ürün kayıtları GitHub'a bu anahtarla yazılacaktır. Depoya özel, iptal edilebilir bir
anahtar oluşturun (5 dakika):

1. GitHub'da sağ üst avatar → **Settings**
2. Sol menüden **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**
3. **Token name:** `cepistasyonu-cloudflare` (isterseniz seçin)
4. **Expiration:** `No expiration` (güvenlik isterseniz90 gün de olur; süresi dolunca
   Cloudflare'deki değeri güncellemeniz gerekir)
5. **Resource owner:** `omermy09`
6. **Only select repositories** → `omermy09/cepistasyonu-sitesi`
7. **Repository permissions** → **Contents** → `Read and write` (başka hiçbir izin gerekmez)
8. **Generate token** → kopyalayın (bir daha gösterilmez)

> Bu anahtar yalnızca bu depoya yazma izni verir; başka hiçbir şeye erişemez.

---

## Adım 2 — Cloudflare hesabı + Pages projesi

1. <https://dash.cloudflare.com/sign-up> → e-posta + şifre ile kayıt (ücretsiz plan).
2. Sol menüden **Workers & Pages** → **Create** → **Pages** sekmesi → **Connect to GitHub**
3. GitHub yetkilendirmesi istenince izin verin ve **yalnızca** `cepistasyonu-sitesi`
   deposuna erişim seçin.
4. Depoyu seçin:
   - **Production branch:** `main`
   - **Framework preset:** `None` (önerilir)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Root directory:** `/` (boş bırakın)
5. **Save and Deploy** — ilk build başlar (~1-2 dakika). Build başarılıysa size bir
   `https://<proje>.pages.dev` adresi verilir.

> Not: Proje adı olarak bir şey seçebilirsiniz (örn. `cepistasyonu`); bu yalnızca
> `pages.dev` alt alan adını etkiler. Özel alan adınız her hâlükârda eklenir.

---

## Adım 3 — Ortam değişkenleri (sırlar)

**Workers & Pages → projeniz → Settings → Environment variables** → hem **Production**
hem **Preview** ortamları için şu değerleri ekleyin (Preview, PR önizlemeleri için):

| Anahtar | Değer | Not |
| --- | --- | --- |
| `NEXT_PUBLIC_WHATSAPP` | `90532222224` | **Build öncesi** tanımlanmalı; WhatsApp butonlarını açar |
| `ADMIN_PASSWORD` | `aydin1453` | `/admin` giriş şifresi (dilediğinizce değiştirin) |
| `GH_TOKEN` | Adım 1'deki token | **Secret/encrypt** seçeneği varsa işaretleyin |

`NEXT_PUBLIC_*` derleme anında gömülür → değiştirdikten sonra yeni bir deploy tetikleyin
(Deployments sekmesinden "Retry deployment" yeterlidir).

---

## Adım 4 — Fotoğraf deposu (KV) bağlayın

1. Sol menü → **Storage & Databases** → **KV** → **Create namespace**
   - Namespace name: `cepistasyonu-fotolar` (örnek — önemsiz)
2. Projeye dönün: **Settings → Functions → KV namespace bindings** (bazı panellerde
   **Settings → Bindings**)
   - **Production** ve **Preview** ortamlarına ayrı ayrı:
   - **Variable name:** `DATA` (**tam olarak bu ad — büyük-küçük harf önemli**)
   - **KV namespace:** az önce oluşturduğunuz namespace
3. Save

> Bu adım yapılmazsa ürün kaydı çalışır ama fotoğraflar yüklenmez/404 verir.

---

## Adım 5 — İlk doğrulama

1. Verdiğiniz `https://<proje>.pages.dev` adresini açın — site görünmeli.
2. `<adres>/admin` → şifreyle giriş → panel ürün listesini göstermeli (GitHub'tan okur).
3. **Test ürünü ekleyin** (ör. "Test — silinecek"):
   - Kaydet → "site 1-2 dakika içinde güncellenecek" mesajı görünür.
   - **Cloudflare → Workers & Pages → projeniz → Deployments** sekmesinde yeni bir
     build başlar (GitHub push tetikler).
   - ~1-2 dakika sonra ürün hem kategori sayfasında hem `/urun/<slug>` adresinde görünür.
4. Fotoğraf yükleyip kaydedin → üründe fotoğraf görünmeli.
5. Testi bitirince panelden ürünü silin (silme de siteyi yeniden build eder).

---

## Adım 6 — Özel alan adı: cepistasyonu.com.tr

Alan adınız Natro'da kayıtlı olduğu için **NS kayıtlarını Cloudflare'a taşımak** gerekir
(Cloudflare'ın ücretsiz planında SSL/analytics bu sayede devreye girer):

1. Cloudflare'de **Add a site** → `cepistasyonu.com.tr` → Free plan → Continue.
2. Cloudflare size **iki nameserver** verir (örn. `xxx.ns.cloudflare.com` ve
   `yyy.ns.cloudflare.com` — sizinkiler farklıdır, paneldeki değerleri kullanın).
3. **Natro paneli** → Alan adlarınız → `cepistasyonu.com.tr` → **DNS/NS yönetimi** →
   NS kayıtlarını bu iki Cloudflare nameserver'ı ile değiştirin.
4. Propagasyonu bekleyin (saatler — genelde aynı gün; Cloudflare e-posta ile haber verir).
5. Cloudflare zone aktif olunca: **Workers & Pages → projeniz → Custom domains →
   Set up a custom domain** → `cepistasyonu.com.tr` → DNS kaydı otomatik yazılır,
   sertifika otomatik çıkar (HTTPS otomatik).
6. <https://cepistasyonu.com.tr> açılınca site canlıdır; `/admin` de aynı adreste çalışır.

> Sitemap/metadata içindeki `https://cepistasyonu.com.tr` adresi zaten buna görelidir.

---

## Sınırlar ve maliyet

| Kalem | Ücretsiz plan limiti | Bu site için |
| --- | --- | --- |
| Statik trafik/bant genişliği | Sınırsız | Yeterli |
| Build | 500 / ay (eşzamanlı1) | Günde ~16 ürün işlemi — bolca yeterli |
| Functions istek | 100.000 / gün | Yeterli |
| KV | 1 GB depolama, 100k okuma/gün, 1k yazma/gün | ~200+ fotoğraf |
| Kredi kartı | Hiç istenmez | — |

**Toplam maliyet: ₺0 / $0.**

## Sorun giderme

| Belirti | Sebep / Çözüm |
| --- | --- |
| Girişte "Sunucu yapılandırması eksik" | `ADMIN_PASSWORD` ortam değişkeni tanımlı değil (Adım 3) |
| Ürün kaydında "GH_TOKEN tanımlı değil" | `GH_TOKEN` eksik (Adım 3) |
| Ürün kaydında GitHub401/403 | Token yanlış, süresi dolmuş veya Contents izni yok (Adım 1'i tekrarlayın, değeri güncelleyin) |
| Fotoğraflar404 | KV bağlaması `DATA` adıyla eklenmedi veya yanlış ortamda (Adım 4) |
| Kayıt yaptım ama site değişmedi | Workers & Pages → Deployments'a bakın; build yoksa GitHub bağlantısını kontrol edin, varsa başarısız build'in loguna bakın |
| WhatsApp butonları pasif | `NEXT_PUBLIC_WHATSAPP` yok/eski → ekleyin + yeni deploy tetikleyin |
| Build hatası | Deployments → ilgili build → log; çoğunlukla `npm` hatasıdır, tekrar "Retry" deneyin |
| `pages.dev` adresi çalışmıyor | İlk build hâlâ sürüyor olabilir; Deployments durumuna bakın |

## Yerel geliştirme

```bash
npm install
cp .env.example .env.local   # NEXT_PUBLIC_WHATSAPP, ADMIN_PASSWORD
npm run dev                  # yalnızca sayfalar (giriş/ürün API'si çalışmaz)
```

Fonksiyonlarla birlikte (üretim birebir):

```bash
npm run build                # out/ üretir
# .dev.vars dosyasına: ADMIN_PASSWORD=..., GH_TOKEN=..., GH_BRANCH=main
npx wrangler pages dev ./out --port 8081 --kv DATA
```

## Önemli notlar

- `data/products.json` **yalnızca admin paneli üzerinden** değişir; elle/pull ile
  değiştirilen değerler sonraki kayıtta ezilebilir. Gelecek PR'ları birleştirirken
  önce `git pull origin main` yapın.
- Build çıktısı `out/` git'e girmez (`.gitignore`'dadır).
- `next start` bu mimaride kullanılmaz (statik export); yerelde `npm start`
  (`npx serve out`) statik önizleme açar.
