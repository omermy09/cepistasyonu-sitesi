import type { Metadata } from "next";
import { getProducts } from "@/lib/products";
import ProductGrid from "@/components/ProductGrid";
import SceneHeading from "@/components/motion/SceneHeading";
import Reveal from "@/components/motion/Reveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Saatler",
  description: "Akıllı saatler ve klasik saat seçenekleri.",
};

export default function SaatlerPage() {
  const products = getProducts().filter((p) => p.category === "saat");

  return (
    <main id="icerik" className="container-x py-12 sm:py-16">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">Vitrin</p>
      </Reveal>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <SceneHeading
          as="h1"
          text="Saatler"
          effect="mask"
          className="text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
        />
        <p className="text-sm font-medium text-muted" aria-live="polite">
          {products.length} ürün
        </p>
      </div>
      <Reveal delay={0.1}>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
          Akıllı saatler ve klasik saat seçenekleri.
        </p>
      </Reveal>

      <div className="mt-8">
        <ProductGrid products={products} />
      </div>
    </main>
  );
}
