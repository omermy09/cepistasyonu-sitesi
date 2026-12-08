import { whatsappAvailable, whatsappUrl } from "@/lib/whatsapp";

type Props = {
  message?: string;
  label?: string;
  className?: string;
  size?: "sm" | "md";
  variant?: "brand" | "ghost";
};

/** WhatsApp çağrısı. Numara yoksa pasif + "Numara yakında eklenecek". */
export default function WhatsAppCta({
  message,
  label = "WhatsApp'tan Yaz",
  className = "",
  size = "md",
  variant = "brand",
}: Props) {
  const url = whatsappUrl(message);
  const available = whatsappAvailable();
  const sizing = size === "sm" ? "px-4 py-2 text-xs" : "px-6 py-3 text-sm";
  const base = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 ${sizing}`;

  if (!available || !url) {
    return (
      <span
        className={`${base} ${className} cursor-not-allowed border border-line bg-white/5 text-muted opacity-70`}
        title="Numara yakında eklenecek"
        aria-disabled="true"
      >
        <WhatsAppIcon />
        {label}
        <span className="sr-only">— Numara yakında eklenecek</span>
      </span>
    );
  }

  const style =
    variant === "brand"
      ? "bg-brand text-white hover:bg-brand-hover active:scale-[0.98]"
      : "border border-line bg-white/5 text-ink hover:border-white/20 hover:bg-white/10 active:scale-[0.98]";

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${style} ${className}`}
    >
      <WhatsAppIcon />
      {label}
    </a>
  );
}

export function WhatsAppNote({ className = "" }: { className?: string }) {
  if (whatsappAvailable()) return null;
  return (
    <p className={`text-xs text-muted ${className}`}>
      Numara yakında eklenecek — butonlar yakında aktifleşecek.
    </p>
  );
}

export function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23Z" />
    </svg>
  );
}
