/**
 * GET  /api/products — ürün listesi (herkese açık; admin paneli de okur).
 * POST /api/products — yeni ürün (auth) → GitHub'a commit → otomatik rebuild.
 * Yanıt şekilleri eski src/app/api/products/route.ts ile birebir aynıdır.
 */
import { json } from "../../_lib/http";
import { requireAdmin } from "../../_lib/auth";
import { uniqueSlug } from "../../_lib/store";
import { commitProducts, getProductsFile } from "../../_lib/github";
import { validateProductInput } from "../../../src/lib/validate";
import type { PagesHandler } from "../../_lib/context";

export const onRequestGet: PagesHandler = async ({ env }) => {
  try {
    const { products } = await getProductsFile(env);
    return json({ products }, 200, { "Cache-Control": "no-store" });
  } catch (err) {
    return json({ error: (err as Error).message }, 500);
  }
};

export const onRequestPost: PagesHandler = async ({ request, env }) => {
  if (!(await requireAdmin(request, env.ADMIN_PASSWORD))) {
    return json({ error: "Yetkisiz." }, 401);
  }

  let body: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  try {
    body = await request.json();
  } catch {
    return json({ error: "Geçersiz istek." }, 400);
  }

  const error = validateProductInput(body);
  if (error) return json({ error }, 400);

  try {
    const { products } = await getProductsFile(env);
    const name = String(body.name).trim();
    const now = new Date().toISOString();
    const product = {
      id: crypto.randomUUID(),
      slug: uniqueSlug(products, name),
      name,
      category: body.category,
      condition: body.condition,
      price: Number(body.price),
      description: String(body.description ?? "").trim(),
      specs: (Array.isArray(body.specs) ? body.specs.map(String) : [])
        .map((s: string) => s.trim())
        .filter(Boolean),
      images: Array.isArray(body.images) ? body.images.map(String) : [],
      featured: Boolean(body.featured),
      createdAt: now,
    };

    await commitProducts(env, [product, ...products], `admin: "${name}" eklendi`);
    return json({ product }, 201);
  } catch (err) {
    return json({ error: `Kaydedilemedi: ${(err as Error).message}` }, 500);
  }
};
