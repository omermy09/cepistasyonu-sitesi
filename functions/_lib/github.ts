/**
 * Ürün dosyası erişimi — GitHub Contents API.
 *
 * Kaynak gerçek: repo'daki `data/products.json`. Admin kaydı bu dosyayı
 * commit'ler; Cloudflare Pages push'u algılayıp yeniden build eder ve statik
 * sayfalar aynı dosyadan taze veriyi prerender eder. (KV global yayılım
 * gecikmesi olmadan güçlü tutarlılık.)
 */

import type { Product } from "../../src/lib/types";
import type { Env } from "./store";

const API = "https://api.github.com";
const FILE_PATH = "data/products.json";

function headers(env: Env): Record<string, string> {
  return {
    Authorization: `Bearer ${env.GH_TOKEN}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "cepistasyonu-admin",
  };
}

function target(env: Env): { repo: string; branch: string } {
  return {
    repo: env.GH_REPO || "omermy09/cepistasyonu-sitesi",
    branch: env.GH_BRANCH || "main",
  };
}

export function hasToken(env: Env): boolean {
  return Boolean(env.GH_TOKEN);
}

/** UTF-8 güvenli base64 (Workers'ta `btoa` yalnızca latin1 alır). */
function toBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function fromBase64(b64: string): string {
  const binary = atob(b64.replace(/\n/g, ""));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export interface ProductsFile {
  products: Product[];
  sha: string;
}

/** Ürün dosyasını okur (sha bir sonraki yazım için gerekir). */
export async function getProductsFile(env: Env): Promise<ProductsFile> {
  if (!hasToken(env)) throw new Error("GH_TOKEN tanımlı değil.");
  const { repo, branch } = target(env);
  const res = await fetch(
    `${API}/repos/${repo}/contents/${FILE_PATH}?ref=${encodeURIComponent(branch)}`,
    { headers: headers(env) },
  );
  if (!res.ok) throw new Error(`GitHub okuma hatası (HTTP ${res.status}).`);
  const data = (await res.json()) as { content?: string; sha?: string };
  if (!data.content || !data.sha) throw new Error("GitHub yanıtı beklenmedi.");
  let products: unknown;
  try {
    products = JSON.parse(fromBase64(data.content));
  } catch {
    throw new Error("Ürün dosyası okunamadı (JSON hatası).");
  }
  return { products: Array.isArray(products) ? (products as Product[]) : [], sha: data.sha };
}

/**
 * Ürün dosyasını commit eder.409 (sha çakışması) durumunda bir kez
 * taze sha ile tekrar dener — tek yöneticili kullanım için yeterlidir.
 */
export async function commitProducts(
  env: Env,
  products: Product[],
  message: string,
): Promise<void> {
  if (!hasToken(env)) throw new Error("GH_TOKEN tanımlı değil.");
  const { repo, branch } = target(env);
  const url = `${API}/repos/${repo}/contents/${FILE_PATH}`;
  const content = toBase64(JSON.stringify(products, null, 2));

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const { sha } = await getProductsFile(env);
    const res = await fetch(url, {
      method: "PUT",
      headers: { ...headers(env), "Content-Type": "application/json" },
      body: JSON.stringify({ message, content, branch, sha }),
    });
    if (res.ok) return;
    if (res.status === 409 && attempt === 0) continue; // bayat sha — tazeleyip tekrar
    const detail = await res.text().catch(() => "");
    throw new Error(`GitHub yazma hatası (HTTP ${res.status})${detail ? `: ${detail.slice(0, 200)}` : ""}`);
  }
  throw new Error("GitHub yazma hatası (çakışma çözülemedi).");
}
