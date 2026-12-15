import Link from "next/link";
import { CATEGORY_LABELS } from "@/lib/types";

/** Kategori kartlarının sağ üstünde çok hafif duran teknik çizgi silüetleri. */
const PHONE_WATERMARK = (
  <svg viewBox="0 0 120 160" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full" aria-hidden="true">
    <rect x="30" y="8" width="60" height="144" rx="13" />
    <rect x="36" y="15" width="48" height="130" rx="8" />
    <rect x="66" y="21" width="14" height="32" rx="4" />
    <circle cx="73" cy="28" r="3.4" />
    <circle cx="73" cy="37" r="3.4" />
    <circle cx="73" cy="46" r="3.4" />
    <path d="M70 52h6" />
    <path d="M48 21h14" />
    <path d="M30 44h-3M30 56h-3M90 50h3M90 64h3" />
    <path d="M40 132h16" />
    <path d="M18 72h10M18 84h6M18 96h10M102 72h-6M102 84h-10" opacity="0.5" />
    <circle cx="60" cy="142" r="3" />
  </svg>
);

const LAPTOP_WATERMARK = (
  <svg viewBox="0 0 180 130" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full" aria-hidden="true">
    <rect x="42" y="10" width="96" height="66" rx="5" />
    <rect x="48" y="16" width="84" height="54" rx="2.5" />
    <path d="M70 22h40" />
    <path d="M20 86h140l10 18H10z" />
    <path d="M24 96h132" />
    <path d="M62 91h56" />
    <path d="M48 86h84" opacity="0.5" />
    <circle cx="90" cy="18.5" r="0.8" fill="currentColor" />
  </svg>
);

const WATCH_WATERMARK = (
  <svg viewBox="0 0 120 165" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full" aria-hidden="true">
    <rect x="34" y="46" width="52" height="70" rx="15" />
    <rect x="42" y="54" width="36" height="54" rx="10" />
    <path d="M34 64h-4M34 78h-4M86 70h4" />
    <circle cx="60" cy="81" r="17" />
    <path d="M60 71v10l7 5" />
    <path d="M60 60v4M60 98v4M39 81h4M77 81h4" opacity="0.6" />
    <path d="M45 46V22h30v24M45 116v24h30v-24" />
    <path d="M52 30h16M52 108h16" opacity="0.5" />
  </svg>
);

const HEADPHONES_WATERMARK = (
  <svg viewBox="0 0 170 150" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full" aria-hidden="true">
    <path d="M28 88V74a57 57 0 0 1 114 0v14" />
    <path d="M40 80V72a45 45 0 0 1 90 0v8" opacity="0.55" />
    <rect x="14" y="84" width="26" height="46" rx="12" />
    <rect x="130" y="84" width="26" height="46" rx="12" />
    <path d="M20 96v22M150 96v22" opacity="0.5" />
    <circle cx="62" cy="128" r="6" />
    <path d="M68 128h8" />
    <circle cx="108" cy="128" r="6" />
    <path d="M102 128h-8" />
    <path d="M56 122v-4M114 122v-4" opacity="0.5" />
  </svg>
);

const CARDS = [
  {
    href: "/telefonlar",
    key: "telefon" as const,
    desc: "Sıfır, ikinci el ve yenilenmiş telefonlar; faturalı, garantili seçenekler.",
    watermark: PHONE_WATERMARK,
  },
  {
    href: "/bilgisayarlar",
    key: "bilgisayar" as const,
    desc: "Dizüstü ve masaüstü bilgisayarlar, yenilenmiş cihazlar.",
    watermark: LAPTOP_WATERMARK,
  },
  {
    href: "/saatler",
    key: "saat" as const,
    desc: "Akıllı saatler ve klasik saat seçenekleri.",
    watermark: WATCH_WATERMARK,
  },
  {
    href: "/aksesuarlar",
    key: "aksesuar" as const,
    desc: "Powerbank, şarj aleti, AirPods, FreeBuds ve kulaklık seçenekleri.",
    watermark: HEADPHONES_WATERMARK,
  },
];

export default function CategoryCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      {CARDS.map((c) => (
        <Link
          key={c.href}
          href={c.href}
          className="group relative flex flex-col items-start overflow-hidden rounded-2xl border border-[#1E2127] bg-[#121418] p-8 transition-all duration-300 hover:border-[#2B2F38] hover:shadow-[0_0_20px_rgba(229,43,48,0.12)]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-[58%] w-[58%] text-[#E52B30] opacity-[0.21] transition-opacity duration-300 group-hover:opacity-[0.22]"
          >
            {c.watermark}
          </span>
          <h3 className="relative text-xl font-bold tracking-[-0.02em] text-ink">
            {CATEGORY_LABELS[c.key]}
          </h3>
          <p className="relative mt-2 flex-1 text-sm leading-relaxed text-[#9CA3AF]">{c.desc}</p>
          <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E52B30] group-hover:underline">
            İncele <span aria-hidden="true">→</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
