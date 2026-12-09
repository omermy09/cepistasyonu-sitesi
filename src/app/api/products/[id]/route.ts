import { NextResponse } from "next/server";
import { deleteProduct, getProductById, updateProduct } from "@/lib/products";
import { isAdmin } from "@/lib/auth";
import { validateProductInput } from "@/lib/validate";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function PUT(req: Request, { params }: Params) {
  if (!(await isAdmin(req))) {
    return NextResponse.json({ error: "Yetkisiz." }, { status: 401 });
  }

  const { id } = await params;
  if (!getProductById(id)) {
    return NextResponse.json({ error: "Ürün bulunamadı." }, { status: 404 });
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  const error = validateProductInput(body);
  if (error) return NextResponse.json({ error }, { status: 400 });

  const product = updateProduct(id, {
    name: String(body.name).trim(),
    category: body.category,
    condition: body.condition,
    price: Number(body.price),
    description: String(body.description ?? ""),
    specs: Array.isArray(body.specs) ? body.specs.map(String) : [],
    images: Array.isArray(body.images) ? body.images.map(String) : [],
    featured: Boolean(body.featured),
  });

  return NextResponse.json({ product });
}

export async function DELETE(req: Request, { params }: Params) {
  if (!(await isAdmin(req))) {
    return NextResponse.json({ error: "Yetkisiz." }, { status: 401 });
  }

  const { id } = await params;
  const ok = deleteProduct(id);
  if (!ok) return NextResponse.json({ error: "Ürün bulunamadı." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
