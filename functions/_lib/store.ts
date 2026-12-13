/**
 * Veri yardımcıları — Cloudflare Pages Functions.
 *
 * - Fotoğraflar: KV (`file:<ad>` — orijinal baytlar + contentType meta).
 * - Ürünler: GitHub `data/products.json` (bkz. github.ts). Statik build de aynı
 *   dosyayı okuduğu için kayıt → push → otomatik rebuild → canlı veri tutarlıdır.
 */

import { slugify } from "../../src/lib/slug";
import type { Product } from "../../src/lib/types";

export interface KVLike {
  get(key: string, type: "text"): Promise<string | null>;
  get(key: string, type: "arrayBuffer"): Promise<ArrayBuffer | null>;
  getWithMetadata(
    key: string,
    options: { type: "arrayBuffer" },
  ): Promise<{ value: ArrayBuffer | null; metadata: Record<string, unknown> | null }>;
  put(
    key: string,
    value: string | ArrayBuffer,
    options?: { metadata?: Record<string, unknown> },
  ): Promise<void>;
}

export interface Env {
  /** KV namespace bağlaması (Cloudflare panelde `DATA` adıyla bağlanır). */
  DATA?: KVLike;
  ADMIN_PASSWORD?: string;
  /** GitHub Contents API için repo yazma izni (fine-grained PAT). */
  GH_TOKEN?: string;
  /** Varsayılan: omermy09/cepistasyonu-sitesi */
  GH_REPO?: string;
  /** Varsayılan: main */
  GH_BRANCH?: string;
}

const FILE_PREFIX = "file:";

/** Adı URL'e uygun, çakışmayan slug'a çevirir (eski src/lib/products.ts ile aynı). */
export function uniqueSlug(products: Product[], name: string, excludeId?: string): string {
  const base = slugify(name) || `urun-${crypto.randomUUID().slice(0, 8)}`;
  let slug = base;
  let i = 2;
  while (products.some((p) => p.slug === slug && p.id !== excludeId)) {
    slug = `${base}-${i}`;
    i += 1;
  }
  return slug;
}

/** Fotoğraf baytlarını KV'ye yazar. */
export async function putFile(
  env: Env,
  name: string,
  bytes: ArrayBuffer,
  contentType: string,
): Promise<void> {
  if (!env.DATA) throw new Error("KV bağlaması (DATA) tanımlı değil.");
  await env.DATA.put(FILE_PREFIX + name, bytes, { metadata: { contentType } });
}

/** Fotoğraf baytlarını okur (yoksa null). */
export async function getFile(
  env: Env,
  name: string,
): Promise<{ bytes: ArrayBuffer; contentType: string | null } | null> {
  if (!env.DATA) return null;
  const res = await env.DATA.getWithMetadata(FILE_PREFIX + name, { type: "arrayBuffer" });
  if (!res.value) return null;
  const meta = res.metadata as { contentType?: string } | null;
  return { bytes: res.value, contentType: meta?.contentType ?? null };
}
