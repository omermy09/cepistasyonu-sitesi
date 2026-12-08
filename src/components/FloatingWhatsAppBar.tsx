import WhatsAppCta from "./WhatsAppCta";

/** Mobilde altta sabit WhatsApp çubuğu (güvenli alan destekli). */
export default function FloatingWhatsAppBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/90 backdrop-blur-md sm:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="px-4 py-3">
        <WhatsAppCta className="w-full" label="WhatsApp'tan Yaz" />
      </div>
    </div>
  );
}
