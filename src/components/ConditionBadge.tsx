import type { Condition } from "@/lib/types";

const STYLES: Record<Condition, string> = {
  "Sıfır": "border-success/30 bg-success/10 text-success",
  "İkinci El": "border-sky-400/30 bg-sky-400/10 text-sky-300",
  "Yenilenmiş": "border-amber-400/30 bg-amber-400/10 text-amber-300",
};

const DOTS: Record<Condition, string> = {
  "Sıfır": "bg-success",
  "İkinci El": "bg-sky-400",
  "Yenilenmiş": "bg-amber-400",
};

export default function ConditionBadge({ condition }: { condition: Condition }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${STYLES[condition]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${DOTS[condition]}`} aria-hidden="true" />
      {condition}
    </span>
  );
}
