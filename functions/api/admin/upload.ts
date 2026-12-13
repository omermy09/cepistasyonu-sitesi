/**
 * POST /api/admin/upload — kimlik doğrulamalı fotoğraf yükleme.
 * FormData alan adı `files` (bir veya birden çok). KV'ye `file:<ad>` yazar.
 * Yanıt: { urls: ["/api/files/<ad>", ...] } — 201.
 */
import { json } from "../../_lib/http";
import { requireAdmin } from "../../_lib/auth";
import { putFile } from "../../_lib/store";
import type { PagesHandler } from "../../_lib/context";

const MAX_BYTES = 20 * 1024 * 1024; // 20 MB (orijinal kalite)
const ALLOWED_EXT = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"] as const;

export const onRequestPost: PagesHandler = async ({ request, env }) => {
  if (!(await requireAdmin(request, env.ADMIN_PASSWORD))) {
    return json({ error: "Yetkisiz." }, 401);
  }
  if (!env.DATA) return json({ error: "Sunucu yapılandırması eksik (KV)." }, 500);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "Geçersiz istek." }, 400);
  }

  const entries = form
    .getAll("files")
    .filter((f): f is File => f instanceof File && f.size > 0);
  if (entries.length === 0) return json({ error: "Dosya bulunamadı." }, 400);

  const urls: string[] = [];
  for (const file of entries) {
    if (file.size > MAX_BYTES) return json({ error: "Dosya en fazla 20 MB olabilir." }, 400);

    const ext = (file.name.split(".").pop() || "").toLowerCase();
    if (!ALLOWED_EXT.includes(`.${ext}` as (typeof ALLOWED_EXT)[number])) {
      return json({ error: "Desteklenmeyen dosya türü (jpg, png, webp, gif, avif)." }, 400);
    }

    const bytes = await file.arrayBuffer();
    const name = `${crypto.randomUUID()}.${ext}`;
    try {
      await putFile(env, name, bytes, file.type || `image/${ext === "jpg" ? "jpeg" : ext}`);
    } catch (err) {
      return json({ error: `Yükleme başarısız: ${(err as Error).message}` }, 500);
    }
    urls.push(`/api/files/${name}`);
  }

  return json({ urls }, 201);
};
