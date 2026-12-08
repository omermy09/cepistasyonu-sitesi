export function whatsappNumber(): string {
  return (process.env.NEXT_PUBLIC_WHATSAPP ?? "").replace(/[^0-9]/g, "");
}

/** Numara tanımlı değilse null döner; butonlar pasif görünür. */
export function whatsappUrl(message?: string): string | null {
  const number = whatsappNumber();
  if (!number) return null;
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

export function whatsappAvailable(): boolean {
  return whatsappNumber().length >= 10;
}
