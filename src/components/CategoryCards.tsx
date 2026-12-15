import Link from "next/link";
import { CATEGORY_LABELS } from "@/lib/types";

/**
 * Kategori kartlarının sağ üstünde duran teknik çizgi (line-art) silüetleri.
 * Detaylı wireframe: gövde hatları, kamera dizisi, klavye ızgarası, kadran, kulak yastıkları.
 */

const PHONE_WATERMARK = (
  <svg viewBox="0 0 160 220" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full" aria-hidden="true">
    {/* gövde + ekran çerçevesi */}
    <rect x="42" y="6" width="76" height="208" rx="17" />
    <rect x="49" y="13" width="62" height="194" rx="12" />
    <rect x="56" y="26" width="48" height="164" rx="6" opacity="0.75" />
    {/* dynamic island */}
    <rect x="67" y="19" width="26" height="7" rx="3.5" />
    <circle cx="88" cy="22.5" r="1.3" fill="currentColor" stroke="none" />
    {/* kamera adası */}
    <rect x="90" y="32" width="32" height="46" rx="10" />
    <circle cx="106" cy="44" r="7" />
    <circle cx="106" cy="44" r="3.2" />
    <circle cx="106" cy="65" r="7" />
    <circle cx="106" cy="65" r="3.2" />
    <circle cx="96" cy="55" r="4.4" />
    <circle cx="96" cy="55" r="1.6" opacity="0.7" />
    <circle cx="116" cy="55" r="2.2" opacity="0.7" />
    <path d="M110 32v-3" opacity="0.6" />
    {/* yan tuşlar */}
    <path d="M42 62h-3.5v20H42" />
    <path d="M42 90h-3.5v13H42" />
    <path d="M42 110h-3.5v13H42" opacity="0.6" />
    <path d="M118 68h3.5v28H118" />
    {/* alt: hoparlör delikleri + USB-C */}
    <path d="M62 204v0M64 207h4M74 207h4M84 207h4" opacity="0.75" />
    <rect x="95" y="204" width="12" height="5" rx="2.5" />
    {/* anten bantları */}
    <path d="M42 44h7M42 176h7M111 44h7M111 176h7" opacity="0.5" />
    {/* iç devre izleri */}
    <path d="M56 96h-6v-12M104 128h6v-18M56 152h-6M104 162h6" opacity="0.28" />
    <circle cx="64" cy="176" r="2.4" opacity="0.4" />
  </svg>
);

const LAPTOP_WATERMARK = (
  <svg viewBox="0 0 240 180" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full" aria-hidden="true">
    {/* ekran kapağı */}
    <path d="M60 10h120a7 7 0 0 1 7 7v75H53V17a7 7 0 0 1 7-7Z" />
    <rect x="62" y="18" width="116" height="66" rx="2.5" opacity="0.75" />
    {/* ekran içeriği (wireframe) */}
    <path d="M72 27h42M72 35h68M72 43h30" opacity="0.45" />
    <rect x="72" y="52" width="27" height="22" rx="2" opacity="0.45" />
    <rect x="105" y="52" width="27" height="22" rx="2" opacity="0.45" />
    <rect x="138" y="52" width="32" height="22" rx="2" opacity="0.45" />
    <circle cx="120" cy="14" r="1.3" fill="currentColor" stroke="none" />
    {/* menteşe */}
    <path d="M53 92h134" />
    <path d="M62 92h116" opacity="0.4" />
    {/* taban (perspektif) */}
    <path d="M24 100h192l16 30H8z" />
    <path d="M14 118h212" opacity="0.45" />
    {/* klavye ızgarası */}
    <path d="M58 105h124l5 5H53z" opacity="0.6" />
    <path d="M54 112h132l4 5H50z" opacity="0.6" />
    <path d="M50 119h140l3 5H47z" opacity="0.6" />
    <path d="M64 106v3M76 106v3M88 106v3M100 106v3M112 106v3M124 106v3M136 106v3M148 106v3M160 106v3M172 106v3" opacity="0.35" />
    <path d="M60 113v3M74 113v3M88 113v3M102 113v3M116 113v3M130 113v3M144 113v3M158 113v3M172 113v3M184 113v3" opacity="0.35" />
    <path d="M56 120v3M72 120v3M88 120v3M104 120v3M120 120v3M136 120v3M152 120v3M168 120v3M182 120v3" opacity="0.35" />
    {/* trackpad */}
    <path d="M92 126h56l3 4H89z" opacity="0.55" />
    {/* hoparlör ızgaraları */}
    <path d="M32 106h14M32 110h14M32 114h14" opacity="0.35" />
    <path d="M194 106h14M194 110h14M194 114h14" opacity="0.35" />
    {/* yan portlar */}
    <path d="M24 100v-3M34 100v-3M44 100v-3" opacity="0.45" />
    <path d="M204 128h10" opacity="0.4" />
  </svg>
);

const WATCH_WATERMARK = (
  <svg viewBox="0 0 160 220" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full" aria-hidden="true">
    {/* üst kordon */}
    <path d="M57 62V30a9 9 0 0 1 9-9h28a9 9 0 0 1 9 9v32" />
    <path d="M64 30h32M64 40h32M64 50h32" opacity="0.4" />
    {/* alt kordon + toka */}
    <path d="M57 158v32a9 9 0 0 0 9 9h28a9 9 0 0 0 9-9v-32" />
    <path d="M64 170h32M64 180h32" opacity="0.4" />
    <circle cx="80" cy="191" r="2.4" opacity="0.7" />
    <circle cx="80" cy="200" r="2.4" opacity="0.7" />
    {/* kasa */}
    <rect x="41" y="58" width="78" height="104" rx="21" />
    <rect x="49" y="66" width="62" height="88" rx="15" opacity="0.7" />
    {/* kadran */}
    <circle cx="80" cy="110" r="31" />
    <circle cx="80" cy="110" r="26" opacity="0.45" />
    {/* tik işaretleri */}
    <path d="M80 80v5M80 135v5M50 110h5M105 110h5" />
    <path d="M59 89l3.5 3.5M101 89l-3.5 3.5M59 131l3.5-3.5M101 131l-3.5-3.5" opacity="0.6" />
    {/* akrep + yelkovan */}
    <path d="M80 110V92" />
    <path d="M80 110l14 9" />
    <circle cx="80" cy="110" r="2.6" />
    <circle cx="80" cy="110" r="5.5" opacity="0.35" />
    {/* komplikasyon */}
    <circle cx="80" cy="88" r="4.5" opacity="0.55" />
    {/* taç + yan buton */}
    <path d="M119 92h4.5v12H119z" />
    <path d="M119 96h4.5M119 100h4.5" opacity="0.55" />
    <rect x="119" y="112" width="4.5" height="15" rx="2.2" />
    <path d="M41 100h-4v12h4" opacity="0.7" />
    {/* gövde çizgileri */}
    <path d="M53 58v-4M107 58v-4M53 162v-4M107 162v-4" opacity="0.4" />
  </svg>
);

const HEADPHONES_WATERMARK = (
  <svg viewBox="0 0 220 195" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full" aria-hidden="true">
    {/* kafa bandı */}
    <path d="M32 112V94a78 78 0 0 1 156 0v18" />
    <path d="M46 104V92a64 64 0 0 1 128 0v12" opacity="0.55" />
    {/* bant pedi */}
    <path d="M64 78a52 52 0 0 1 92 0" opacity="0.4" />
    <path d="M70 74a46 46 0 0 1 80 0" opacity="0.25" />
    {/* çatallar */}
    <path d="M50 118v-14M170 118v-14" opacity="0.6" />
    {/* sol kulak yastığı */}
    <rect x="16" y="106" width="36" height="64" rx="16" />
    <ellipse cx="34" cy="138" rx="11" ry="19" />
    <ellipse cx="34" cy="138" rx="6" ry="12" opacity="0.45" />
    <path d="M24 118v40M44 118v40" opacity="0.35" />
    {/* sağ kulak yastığı */}
    <rect x="168" y="106" width="36" height="64" rx="16" />
    <ellipse cx="186" cy="138" rx="11" ry="19" />
    <ellipse cx="186" cy="138" rx="6" ry="12" opacity="0.45" />
    <path d="M176 118v40M196 118v40" opacity="0.35" />
    {/* kablosuz kulaklık kutusu */}
    <rect x="72" y="124" width="76" height="48" rx="15" />
    <path d="M72 150h76" opacity="0.45" />
    <path d="M104 124v48" opacity="0.25" />
    {/* sol kulaklık */}
    <rect x="86" y="130" width="12" height="16" rx="6" />
    <path d="M92 144v6" opacity="0.7" />
    <circle cx="92" cy="136" r="2.4" opacity="0.65" />
    {/* sağ kulaklık */}
    <rect x="122" y="130" width="12" height="16" rx="6" />
    <path d="M128 144v6" opacity="0.7" />
    <circle cx="128" cy="136" r="2.4" opacity="0.65" />
    {/* LED + şarj göstergesi */}
    <circle cx="110" cy="166" r="2" opacity="0.5" />
    <path d="M88 160h10M124 160h10" opacity="0.3" />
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
          className="group relative flex min-h-[230px] flex-col items-start overflow-hidden rounded-2xl border border-[#1E2127] bg-[#121418] p-7 transition-all duration-300 hover:border-[#2B2F38] hover:shadow-[0_0_20px_rgba(229,43,48,0.12)]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-1/2 h-[74%] w-[44%] -translate-y-1/2 text-[#E52B30] opacity-[0.45] transition-opacity duration-300 group-hover:opacity-[0.5]"
          >
            {c.watermark}
          </span>
          <div className="relative max-w-[56%]">
            <h3 className="text-xl font-bold tracking-[-0.02em] text-ink">
              {CATEGORY_LABELS[c.key]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">{c.desc}</p>
          </div>
          <span className="relative mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-[#E52B30] group-hover:underline">
            İncele <span aria-hidden="true">→</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
