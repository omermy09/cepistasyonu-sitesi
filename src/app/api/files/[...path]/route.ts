import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

const UPLOAD_DIR = path.join(process.cwd(), "data", "uploads");

const MIME: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
};

type Params = { params: Promise<{ path: string[] }> };

export async function GET(_req: Request, { params }: Params) {
  const { path: parts } = await params;
  const safe = parts.map((p) => path.basename(p)).join("/");
  const filePath = path.join(UPLOAD_DIR, safe);

  if (!filePath.startsWith(UPLOAD_DIR) || !fs.existsSync(filePath)) {
    return NextResponse.json({ error: "Bulunamadı." }, { status: 404 });
  }

  const ext = path.extname(filePath).toLowerCase();
  const mime = MIME[ext];
  if (!mime) return NextResponse.json({ error: "Geçersiz dosya." }, { status: 400 });

  const data = fs.readFileSync(filePath);
  return new NextResponse(data, {
    headers: {
      "Content-Type": mime,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
