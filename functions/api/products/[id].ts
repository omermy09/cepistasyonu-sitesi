/**
 * PUT /api/products/[id] — güncelle (auth) → GitHub commit.
 * DELETE /api/products/[id] — sil (auth) → GitHub commit.
 * Yanıt şekilleri eski src/app/api/products/[id]/route.ts ile birebir aynıdır.
 */
import { json } from "../../_lib/http";
import { requireAdmin } from "../../_lib/auth";
import { uniqueSlug } from "../../_lib/store";
import { commitProducts, getProductsFile } from "../../_lib/github";
import { validateProductInput } from "../../../src/lib/validate";
import type { PagesHandler } from "../../_lib/context";

function idOf(params: Record<string, string | string[]>): string {
  const raw = params.id;
  return Array.isArray(raw) ? String(raw[0] ?? "") : String(raw ?? "");
}

export const onRequestPut: PagesHandler = async ({ request, env, params }) => {
  if (!(await requireAdmin(request, env.ADMIN_PASSWORD))) {
    return json({ error: "Yetkisiz." }, 401);
  }

  const id = idOf(params);

  try {
    const { products } = await getProductsFile(env);
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return json({ error: "Ürün bulunamadı." }, 404);

    let body: any; // eslint-disable-line @typescript-eslint/no-explicit-any
    try {
      body = await request.json();
    } catch {
      return json({ error: "Geçersiz istek." }, 400);
    }

    const error = validateProductInput(body);
    if (error) return json({ error }, 400);

    const existing = products[index];
    const name = String(body.name).trim();
    // Ad değişmediyse slug korunur (URL'ler bozulmasın) — eski products.ts ile aynı.
    const updated = {
      ...existing,
      name,
      slug: name === existing.name ? existing.slug : uniqueSlug(products, name, id),
      category: body.category,
      condition: body.condition,
      price: Number(body.price),
      description: String(body.description ?? "").trim(),
      specs: (Array.isArray(body.specs) ? body.specs.map(String) : [])
        .map((s: string) => s.trim())
        .filter(Boolean),
      images: Array.isArray(body.images) ? body.images.map(String) : [],
      featured: Boolean(body.featured),
    };

    products[index] = updated;
    await commitProducts(env, products, `admin: "${name}" güncellendi`);
    return json({ product: updated });
  } catch (err) {
    return json({ error: `Güncellenemedi: ${(err as Error).message}` }, 500);
  }
};

export const onRequestDelete: PagesHandler = async ({ request, env, params }) => {
  if (!(await requireAdmin(request, env.ADMIN_PASSWORD))) {
    return json({ error: "Yetkisiz." }, 401);
  }

  const id = idOf(params);
  try {
    const { products } = await getProductsFile(env);
    const target = products.find((p) => p.id === id);
    if (!target) return json({ error: "Ürün bulunamadı." }, 404);

    await commitProducts(env, products.filter((p) => p.id !== id), `admin: "${target.name}" silindi`);
    return json({ ok: true });
  } catch (err) {
    return json({ error: `Silinemedi: ${(err as Error).message}` }, 500);
  }
};
