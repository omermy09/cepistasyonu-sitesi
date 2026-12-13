import Link from "next/link";
import { CATEGORY_LABELS } from "@/lib/types";

const CARDS = [
  {
    href: "/telefonlar",
    key: "telefon" as const,
    desc: "Sıfır, ikinci el ve yenilenmiş telefonlar; faturalı, garantili seçenekler.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-8 w-8" aria-hidden="true">
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <path strokeLinecap="round" d="M11 18.5h2" />
      </svg>
    ),
  },
  {
    href: "/bilgisayarlar",
    key: "bilgisayar" as const,
    desc: "Dizüstü ve masaüstü bilgisayarlar, yenilenmiş cihazlar.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-8 w-8" aria-hidden="true">
        <rect x="4" y="4" width="16" height="11" rx="1.5" />
        <path strokeLinecap="round" d="M2 19h20" />
      </svg>
    ),
  },
  {
    href: "/saatler",
    key: "saat" as const,
    desc: "Akıllı saatler ve klasik saat seçenekleri.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-8 w-8" aria-hidden="true">
        <circle cx="12" cy="12" r="5.5" />
        <path strokeLinecap="round" d="M12 9v3.2l2 1.6M9 2.5h6M12 2.5V6M9 21.5h6M12 18v3.5" />
      </svg>
    ),
  },
  {
    href: "/aksesuarlar",
    key: "aksesuar" as const,
    desc: "Powerbank, şarj aleti, AirPods, FreeBuds ve kulaklık seçenekleri.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-8 w-8" aria-hidden="true">
        <path strokeLinecap="round" d="M4 13v-1a8 8 0 0 1 16 0v1" />
        <rect x="2.5" y="13" width="4.5" height="7" rx="2" />
        <rect x="17" y="13" width="4.5" height="7" rx="2" />
      </svg>
    ),
  },
];

export default function CategoryCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      {CARDS.map((c) => (
        <Link
          key={c.href}
          href={c.href}
          className="card card-hover group flex flex-col items-start p-6 sm:p-7"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-surface2 text-brand transition-colors group-hover:border-brand/50 group-hover:bg-brand/10">
            {c.icon}
          </span>
          <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-ink">
            {CATEGORY_LABELS[c.key]}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{c.desc}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-brand">
            İncele <span aria-hidden="true">→</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
