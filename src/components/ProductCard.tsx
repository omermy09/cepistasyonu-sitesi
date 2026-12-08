import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/types";
import ConditionBadge from "./ConditionBadge";

export default function ProductCard({ product }: { product: Product }) {
  const cover = product.images[0];
  return (
    <Link
      href={`/urun/${product.slug}`}
      className="card card-hover group flex flex-col overflow-hidden"
      aria-label={`${product.name} detayları`}
    >
      <div className="relative aspect-square overflow-hidden bg-surface2">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover}
            alt={`${product.name} — ${product.condition} ürün görseli`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center text-muted"
            role="img"
            aria-label="Görsel yok"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-10 w-10" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="9" cy="9" r="2" />
              <path d="m3 16 5-5 4 4 3-3 6 6" />
            </svg>
          </div>
        )}
        <div className="absolute left-3 top-3">
          <ConditionBadge condition={product.condition} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug tracking-[-0.01em] text-ink sm:text-base">
          {product.name}
        </h3>
        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="text-lg font-extrabold tracking-[-0.02em] text-ink">
            {formatPrice(product.price)}
          </p>
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </span>
        </div>
        <span className="mt-3 text-xs font-medium text-muted">Detay</span>
      </div>
    </Link>
  );
}
