import type { Condition } from "@/lib/types";

/**
 * Ürün görselinin sol üst köşesine sıfır oturan, sağ alt köşesi açılı kesilmiş
 * durum şeridi. Pil etiketlerin yerini alır.
 */
const RIBBONS: Record<Condition, { className: string; label: string; icon?: boolean }> = {
  "Sıfır": {
    className: "bg-[#E52B30] text-white",
    label: "SIFIR | KUTULU",
  },
  "İkinci El": {
    className: "bg-[#374151] text-[#F3F4F6]",
    label: "İKİNCİ EL",
  },
  "Yenilenmiş": {
    className: "bg-[#F3F4F6] text-[#111827]",
    label: "YENİLENMİŞ",
    icon: true,
  },
};

export default function ConditionRibbon({
  condition,
  position = "absolute",
}: {
  condition: Condition;
  /** "absolute": görselin sol üst köşesine sıfır oturur. "inline": metin akışında normal şerit. */
  position?: "absolute" | "inline";
}) {
  const ribbon = RIBBONS[condition];
  const posClass =
    position === "absolute"
      ? "pointer-events-none absolute left-0 top-0 z-10"
      : "relative self-start";
  return (
    <span
      className={`${posClass} inline-flex items-center gap-1.5 whitespace-nowrap py-1.5 pl-2.5 pr-5 text-[11px] font-bold uppercase tracking-[0.04em] ${ribbon.className}`}
      style={{
        clipPath: "polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%)",
      }}
    >
      {ribbon.icon && (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3 w-3"
          aria-hidden="true"
        >
          <path d="M12 3l2.2 1.6 2.7-.2 1 2.5 2.3 1.4-.6 2.6.6 2.6-2.3 1.4-1 2.5-2.7-.2L12 21l-2.2-1.6-2.7.2-1-2.5L3.8 15.7l.6-2.6-.6-2.6 2.3-1.4 1-2.5 2.7.2z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      )}
      {ribbon.label}
    </span>
  );
}
