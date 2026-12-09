import { NextResponse } from "next/server";
import { createProduct, getProducts } from "@/lib/products";
import { isAdmin } from "@/lib/auth";
import { validateProductInput } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ products: getProducts() });
}

export async function POST(req: Request) {
  if (!(await isAdmin(req))) {
    return NextResponse.json({ error: "Yetkisiz." }, { status: 401 });
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  const error = validateProductInput(body);
  if (error) return NextResponse.json({ error }, { status: 400 });

  const product = createProduct({
    name: String(body.name).trim(),
    category: body.category,
    condition: body.condition,
    price: Number(body.price),
    description: String(body.description ?? ""),
    specs: Array.isArray(body.specs) ? body.specs.map(String) : [],
    images: Array.isArray(body.images) ? body.images.map(String) : [],
    featured: Boolean(body.featured),
  });

  return NextResponse.json({ product }, { status: 201 });
}
