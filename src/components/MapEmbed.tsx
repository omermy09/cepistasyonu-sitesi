import { BUSINESS, MAP_DIRECTIONS, MAP_EMBED } from "@/lib/business";

export function HoursTable({ compact = false }: { compact?: boolean }) {
  return (
    <table className="w-full text-sm">
      <caption className="sr-only">Çalışma saatleri</caption>
      <tbody>
        {BUSINESS.hours.map((h) => (
          <tr key={h.day} className="border-b border-line/70 last:border-0">
            <th
              scope="row"
              className={`py-2.5 text-left font-medium ${
                h.closed ? "text-brand" : "text-muted"
              }`}
            >
              {h.day}
            </th>
            <td
              className={`py-2.5 text-right font-semibold ${
                h.closed ? "text-brand" : "text-ink"
              }`}
            >
              {h.time}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <iframe
      src={MAP_EMBED}
      title="Cep İstasyonu konumu — Google Haritalar"
      loading="lazy"
      allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
      className={`h-full w-full rounded-2xl border border-line ${className}`}
      style={{ border: 0 }}
    />
  );
}

export function DirectionsButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={MAP_DIRECTIONS}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-ghost ${className}`}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
      Yol Tarifi Al
    </a>
  );
}
