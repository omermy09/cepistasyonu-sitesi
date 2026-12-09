import type { Category, Condition } from "./types";
import { CONDITIONS } from "./types";

const CATEGORIES: Category[] = ["telefon", "bilgisayar", "saat", "aksesuar"];

export function validateProductInput(body: any): string | null {
  if (!body || typeof body !== "object") return "Geçersiz veri.";
  if (!body.name || !String(body.name).trim()) return "Ürün adı zorunlu.";
  if (!CATEGORIES.includes(body.category as Category)) return "Geçersiz kategori.";
  if (!CONDITIONS.includes(body.condition as Condition)) return "Geçersiz durum.";
  const price = Number(body.price);
  if (!Number.isFinite(price) || price < 0) return "Geçerli bir fiyat girin.";
  return null;
}
