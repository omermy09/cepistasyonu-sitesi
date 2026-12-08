"use client";

import { useState } from "react";
import { whatsappAvailable, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppCta";

const HIZMETLER = [
  "Ekran değişimi",
  "Batarya değişimi",
  "Şarj soketi",
  "Hoparlör",
  "Veri aktarımı",
  "Kılıf / Ekran koruyucu",
  "Diğer",
];

export default function ServiceForm() {
  const [ad, setAd] = useState("");
  const [hizmet, setHizmet] = useState("");
  const [cihaz, setCihaz] = useState("");
  const [not, setNot] = useState("");
  const [error, setError] = useState<string | null>(null);

  const available = whatsappAvailable();

  function buildMessage(): string {
    const parcalar: string[] = [];
    parcalar.push(ad.trim() ? `Merhaba, ${ad.trim()} olarak yazıyorum.` : "Merhaba,");
    parcalar.push(`${hizmet} için ${cihaz.trim()} cihazım var.`);
    if (not.trim()) parcalar.push(`${not.trim()}`);
    parcalar.push("Uygun mudur?");
    return parcalar.join(" ");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!hizmet) {
      setError("Lütfen hizmet türü seçin.");
      return;
    }
    if (!cihaz.trim()) {
      setError("Lütfen cihaz marka/modelini yazın.");
      return;
    }
    setError(null);
    const url = whatsappUrl(buildMessage());
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-7" noValidate>
      <div className="grid gap-5">
        <div>
          <label htmlFor="sf-ad" className="label">
            Adınız <span className="text-muted/60">(opsiyonel)</span>
          </label>
          <input
            id="sf-ad"
            type="text"
            className="input"
            placeholder="Örn. Ahmet Yılmaz"
            value={ad}
            onChange={(e) => setAd(e.target.value)}
            autoComplete="name"
          />
        </div>

        <div>
          <label htmlFor="sf-hizmet" className="label">
            Hizmet türü <span className="text-brand">*</span>
          </label>
          <select
            id="sf-hizmet"
            required
            className="input appearance-none"
            value={hizmet}
            onChange={(e) => setHizmet(e.target.value)}
          >
            <option value="">Seçiniz…</option>
            {HIZMETLER.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sf-cihaz" className="label">
            Cihaz marka/model <span className="text-brand">*</span>
          </label>
          <input
            id="sf-cihaz"
            type="text"
            required
            className="input"
            placeholder="Örn. iPhone 13, Samsung Galaxy A54"
            value={cihaz}
            onChange={(e) => setCihaz(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="sf-not" className="label">
            Not <span className="text-muted/60">(opsiyonel)</span>
          </label>
          <textarea
            id="sf-not"
            rows={4}
            className="input resize-y"
            placeholder="Arıza, talep veya sorunuz…"
            value={not}
            onChange={(e) => setNot(e.target.value)}
          />
        </div>

        {error && (
          <p role="alert" className="rounded-xl border border-brand/40 bg-brand/10 px-4 py-3 text-sm text-brand-hover">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={!available}
          title={available ? undefined : "Numara yakında eklenecek"}
          className="btn-brand w-full disabled:cursor-not-allowed disabled:opacity-60"
        >
          <WhatsAppIcon />
          WhatsApp ile Talep Oluştur
        </button>

        {!available && (
          <p className="text-center text-xs text-muted">
            Numara yakında eklenecek — form şu an pasif.
          </p>
        )}

        {/* Önizleme: mesajın nasıl görüneceği */}
        {(hizmet || cihaz.trim() || ad.trim() || not.trim()) && (
          <div className="rounded-xl border border-line bg-surface2 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Mesaj önizlemesi
            </p>
            <p className="mt-2 break-words text-sm leading-relaxed text-ink">
              {(ad.trim() ? `Merhaba, ${ad.trim()} olarak yazıyorum.` : "Merhaba,") +
                (hizmet ? ` ${hizmet}` : "") +
                (cihaz.trim() ? ` için ${cihaz.trim()} cihazım var.` : "") +
                (not.trim() ? ` ${not.trim()}` : "") +
                (hizmet && cihaz.trim() ? " Uygun mudur?" : "")}
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
