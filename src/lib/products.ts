/**
 * Ürün verisi okuma (yalnızca build zamanı — `next build` sırasında).
 *
 * Kaynak gerçek: repo'daki `data/products.json`. Yönetim paneli bu dosyayı
 * Cloudflare Functions üzerinden GitHub'a yazar; Pages push'u algılayıp
 * yeniden build eder ve statik sayfalar taze veriyi prerender eder.
 * (Yazma işlemleri artık functions/ altındadır.)
 */

import fs from "fs";
import path from "path";
import type { Product } from "./types";

const PRODUCTS_FILE = path.join(process.cwd(), "data", "products.json");

export function getProducts(): Product[] {
  try {
    const raw = fs.readFileSync(PRODUCTS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Product[]) : [];
  } catch {
    // İlk kurulumda dosya yoksa veya bozuksa boş liste.
    return [];
  }
}

export function getProductBySlug(slug: string): Product | undefined {
  return getProducts().find((p) => p.slug === slug);
}
