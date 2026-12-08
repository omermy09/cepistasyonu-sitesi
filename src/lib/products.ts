import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";
import type { Category, Condition, Product } from "./types";
import { slugify } from "./slug";

const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");

export function getProducts(): Product[] {
  try {
    if (!fs.existsSync(PRODUCTS_FILE)) return [];
    const raw = fs.readFileSync(PRODUCTS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Product[]) : [];
  } catch {
    return [];
  }
}

export function saveProducts(products: Product[]): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), "utf8");
}

export function getProductById(id: string): Product | undefined {
  return getProducts().find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return getProducts().find((p) => p.slug === slug);
}

function uniqueSlug(name: string, excludeId?: string): string {
  const products = getProducts();
  const base = slugify(name) || `urun-${randomUUID().slice(0, 8)}`;
  let slug = base;
  let i = 2;
  while (products.some((p) => p.slug === slug && p.id !== excludeId)) {
    slug = `${base}-${i}`;
    i += 1;
  }
  return slug;
}

export interface ProductInput {
  name: string;
  category: Category;
  condition: Condition;
  price: number;
  description: string;
  specs?: string[];
  images: string[];
  featured?: boolean;
}

export function createProduct(input: ProductInput): Product {
  const products = getProducts();
  const product: Product = {
    id: randomUUID(),
    slug: uniqueSlug(input.name),
    name: input.name.trim(),
    category: input.category,
    condition: input.condition,
    price: input.price,
    description: input.description.trim(),
    specs: input.specs?.map((s) => s.trim()).filter(Boolean),
    images: input.images,
    featured: input.featured,
    createdAt: new Date().toISOString(),
  };
  saveProducts([product, ...products]);
  return product;
}

export function updateProduct(id: string, input: ProductInput): Product | null {
  const products = getProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;
  const existing = products[index];
  const updated: Product = {
    ...existing,
    name: input.name.trim(),
    slug: input.name.trim() === existing.name ? existing.slug : uniqueSlug(input.name, id),
    category: input.category,
    condition: input.condition,
    price: input.price,
    description: input.description.trim(),
    specs: input.specs?.map((s) => s.trim()).filter(Boolean),
    images: input.images,
    featured: input.featured,
  };
  products[index] = updated;
  saveProducts(products);
  return updated;
}

export function deleteProduct(id: string): boolean {
  const products = getProducts();
  const next = products.filter((p) => p.id !== id);
  if (next.length === products.length) return false;
  saveProducts(next);
  return true;
}
