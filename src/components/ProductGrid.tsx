"use client";

import { useMemo, useState } from "react";
import type { Condition, Product } from "@/lib/types";
import { CONDITIONS } from "@/lib/types";
import ProductCard from "./ProductCard";
import WhatsAppCta from "./WhatsAppCta";

type Filter = "Tümü" | Condition;

const FILTERS: Filter[] = ["Tümü", ...CONDITIONS];

export default function ProductGrid({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<Filter>("Tümü");

  const filtered = useMemo(
    () => (filter === "Tümü" ? products : products.filter((p) => p.condition === filter)),
    [products, filter],
  );

  return (
    <div>
      <div
        role="group"
        aria-label="Duruma göre filtrele"
        className="flex flex-wrap gap-2"
      >
        {FILTERS.map((f) => {
          const active = filter === f;
          const count =
            f === "Tümü" ? products.length : products.filter((p) => p.condition === f).length;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={active}
              className={`chip ${
                active
                  ? "border-brand/60 bg-brand/15 text-ink"
                  : "border-line bg-white/5 text-muted hover:border-white/20 hover:text-ink"
              }`}
            >
              {f}
              <span className="text-xs opacity-70">({count})</span>
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-line bg-surface/60 p-10 text-center">
          <p className="text-base font-semibold text-ink">
            {products.length === 0
              ? "Bu kategoride şu an ürün yok."
              : "Bu filtrede şu an ürün yok."}
          </p>
          <p className="mt-2 text-sm text-muted">
            {products.length === 0
              ? "Yeni ürünler geldikçe burada olacak."
              : "Farklı bir durum seçebilirsiniz."}{" "}
            WhatsApp&apos;tan sorabilirsiniz.
          </p>
          <div className="mt-5 flex justify-center">
            <WhatsAppCta label="WhatsApp'tan Sor" />
          </div>
        </div>
      )}
    </div>
  );
}
