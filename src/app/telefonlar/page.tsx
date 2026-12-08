import type { Metadata } from "next";
import { getProducts } from "@/lib/products";
import ProductGrid from "@/components/ProductGrid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Telefonlar",
  description: "Sıfır, ikinci el ve yenilenmiş telefonlar — faturalı, garantili seçenekler.",
};

export default function TelefonlarPage() {
  const products = getProducts().filter((p) => p.category === "telefon");

  return (
    <main id="icerik" className="container-x py-12 sm:py-16">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand">Vitrin</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl">Telefonlar</h1>
        <p className="text-sm font-medium text-muted" aria-live="polite">
          {products.length} ürün
        </p>
      </div>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
        Sıfır, ikinci el ve yenilenmiş telefonlar; faturalı, garantili seçenekler.
      </p>

      <div className="mt-8">
        <ProductGrid products={products} />
      </div>
    </main>
  );
}
