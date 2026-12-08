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
npm run dev                  # veya: npm run build && npm start
```

### Ortam değişkenleri (`.env.local`)

| Değişken | Açıklama |
| --- | --- |
| `NEXT_PUBLIC_WHATSAPP` | WhatsApp numarası (uluslararası, sadece rakam; örn. `905...`). **Boşsa** WhatsApp butonları pasif görünür ve "Numara yakında eklenecek" yazar. Hiçbir metne/JSON-LD'ye numara uydurulmaz. |
| `ADMIN_PASSWORD` | `/admin` paneli şifresi. Tanımlı değilse giriş yapılamaz. |

> `NEXT_PUBLIC_*` değişkenleri derleme anında gömülür; numarayı değiştirdikten sonra
> dev sunucusunu/derlemeyi yeniden başlatın.

## Veri & ürünler

- Ürünler `data/products.json` dosyasında tutulur (seed örnek veri dahildir).
- Admin panelinden yüklenen fotoğraflar `data/uploads/` altında **orijinal kalitede**
  saklanır ve `/api/files/<dosya>` üzerinden servis edilir (bu klasör git'e girmez).
- API uçları (`/api/products`, `/api/admin/*`) httpOnly çerezli oturumla korunur;
  oturum `ADMIN_PASSWORD` üzerinden HMAC ile türetilir, şifre hiçbir yere yazılmaz.
- Logolar tek bileşenden gelir: `src/components/Logo.tsx` (`public/logo-mark.png`
  amblem + HTML metni; `public/logo-full.png` tam kilit — OG/JSON-LD). Logo
  değişikliği yalnızca bu dosyalar ve `Logo` bileşeninden yapılır.

## Notlar

- Ürün fotoğrafları şu an örnek/placeholder görsellerdir; mağazanın kendi
  fotoğraflarıyla değiştirilmelidir.
- WhatsApp Business API, otomasyon veya sipariş/ödeme altyapısı **yoktur**;
  yalnızca `wa.me` bağlantısı ile hazır mesaj açılır.
