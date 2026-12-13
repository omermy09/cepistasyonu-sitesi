/**
 * GET /api/files/* — KV'deki fotoğraf baytlarını servis eder.
 * Uzantı doğrulaması + MIME haritası eski src/app/api ile aynı.
 */
import { json } from "../../_lib/http";
import { getFile } from "../../_lib/store";
import type { PagesHandler } from "../../_lib/context";

const MIME: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
};

const SAFE_NAME = /^[A-Za-z0-9._-]+$/;

export const onRequestGet: PagesHandler = async ({ env, params }) => {
  const raw = params.path;
  const parts = (Array.isArray(raw) ? raw : String(raw ?? "").split("/")).filter(Boolean);
  // Sadece tek segment + güvenli karakterler (yol geçişi imkânsız; KV anahtarı `file:` önekli).
  const name = parts.length === 1 ? parts[0] : "";
  if (!name || !SAFE_NAME.test(name)) return json({ error: "Bulunamadı." }, 404);

  const entry = await getFile(env, name);
  if (!entry) return json({ error: "Bulunamadı." }, 404);

  const ext = (name.split(".").pop() || "").toLowerCase();
  const contentType = entry.contentType || MIME[ext] || "application/octet-stream";

  return new Response(entry.bytes, {
    headers: {
      "Content-Type": contentType,
      "Content-Length": String(entry.bytes.byteLength),
      // UUID adları değişmez → uzun ömürlü önbellek güvenli.
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
};
