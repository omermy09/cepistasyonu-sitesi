import Link from "next/link";

type Props = {
  size?: "sm" | "md" | "lg";
  showName?: boolean;
  className?: string;
};

const SIZES = {
  sm: { img: "h-7 w-7", text: "text-base" },
  md: { img: "h-9 w-9", text: "text-lg" },
  lg: { img: "h-14 w-14", text: "text-2xl" },
};

/** Tek kaynak: logo/ikon görselleri yalnızca buradan render edilir. */
export default function Logo({ size = "md", showName = true, className = "" }: Props) {
  const s = SIZES[size];
  return (
    <Link
      href="/"
      aria-label="Cep İstasyonu — Ana sayfa"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-mark.png"
        alt="Cep İstasyonu logosu"
        className={`${s.img} shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5`}
        width={36}
        height={36}
      />
      {showName && (
        <span className={`${s.text} whitespace-nowrap font-extrabold tracking-[-0.02em] leading-none`}>
          Cep <span className="text-brand">İstasyonu</span>
        </span>
      )}
    </Link>
  );
}
