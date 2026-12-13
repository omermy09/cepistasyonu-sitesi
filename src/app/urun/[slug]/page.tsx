import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, getProducts } from "@/lib/products";
import { CATEGORY_LABELS, CATEGORY_SLUGS, formatPrice } from "@/lib/types";
import { BUSINESS } from "@/lib/business";
import ConditionBadge from "@/components/ConditionBadge";
import Gallery from "@/components/Gallery";
import ProductCard from "@/components/ProductCard";
import WhatsAppCta from "@/components/WhatsAppCta";
import SceneHeading from "@/components/motion/SceneHeading";
import Reveal from "@/components/motion/Reveal";
import RevealGroup from "@/components/motion/RevealGroup";

type Props = { params: Promise<{ slug: string }> };

/** Statik export için: build anında data/products.json'dan tüm slug'lar üretilir. */
export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Ürün bulunamadı" };
  return {
    title: product.name,
    description: product.description.slice(0, 155),
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const similar = getProducts()
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  const waMessage = `Merhaba, "${product.name}" ürünü hakkında bilgi almak istiyorum. Uygun mudur?`;

  return (
    <main id="icerik" className="container-x py-10 sm:py-14">
      <nav aria-label="İz yolu" className="mb-6 text-sm text-muted">
        <Link href="/" className="hover:text-ink">
          Ana Sayfa
        </Link>
        <span aria-hidden="true" className="mx-2">
          /
        </span>
        <Link href={CATEGORY_SLUGS[product.category]} className="hover:text-ink">
          {CATEGORY_LABELS[product.category]}
        </Link>
        <span aria-hidden="true" className="mx-2">
          /
        </span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Sol: galeri — masaüstünde sabit (Apple tipi) */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal effect="scale" duration={0.9}>
            <Gallery images={product.images} name={product.name} />
          </Reveal>
        </div>

        {/* Sağ: bilgi akışı */}
        <div>
          <Reveal delay={0.05}>
            <div className="flex flex-wrap items-center gap-3">
              <ConditionBadge condition={product.condition} />
              <span className="text-xs font-medium text-muted">
                {CATEGORY_LABELS[product.category]}
              </span>
            </div>
          </Reveal>

          <SceneHeading
            as="h1"
            text={product.name}
            effect="rise"
            className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.02em] sm:text-4xl"
          />

          <Reveal delay={0.15}>
            <p className="mt-4 text-3xl font-extrabold tracking-[-0.02em] text-brand sm:text-4xl">
              {formatPrice(product.price)}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-5 text-base leading-relaxed text-muted">{product.description}</p>
          </Reveal>

          {product.specs && product.specs.length > 0 && (
            <div className="mt-6">
              <Reveal>
                <h2 className="text-sm font-bold uppercase tracking-wider text-muted">
                  Teknik özellikler
                </h2>
              </Reveal>
              <RevealGroup className="mt-3 grid gap-2 sm:grid-cols-2" effect="up" stagger={0.07}>
                {product.specs.map((s) => (
                  <li
                    key={s}
                    className="flex items-start gap-2 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                    </svg>
                    {s}
                  </li>
                ))}
              </RevealGroup>
            </div>
          )}

          <Reveal delay={0.1} className="mt-8">
            <div className="flex flex-wrap gap-3">
              <WhatsAppCta message={waMessage} label="WhatsApp'tan Sor" />
            </div>
          </Reveal>

          <Reveal delay={0.15} className="card mt-6 p-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-ink">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-success" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Mağazada görün
            </p>
            <address className="mt-2 text-sm not-italic leading-relaxed text-muted">
              {BUSINESS.address}
            </address>
            <p className="mt-2 text-xs text-muted/80">
              <span className="font-semibold text-ink">Tarif:</span> {BUSINESS.directions}
            </p>
            <Link
              href="/iletisim"
              className="mt-4 inline-flex text-sm font-semibold text-brand hover:text-brand-hover"
            >
              İletişim &amp; yol tarifi →
            </Link>
          </Reveal>
        </div>
      </div>

      {/* Benzer ürünler */}
      {similar.length > 0 && (
        <section className="mt-16 border-t border-line pt-12" aria-labelledby="benzer">
          <SceneHeading
            id="benzer"
            as="h2"
            text="Benzer ürünler"
            effect="mask"
            className="text-2xl font-extrabold tracking-[-0.02em]"
          />
          <RevealGroup className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6" effect="up" stagger={0.09}>
            {similar.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </RevealGroup>
        </section>
      )}
    </main>
  );
}
