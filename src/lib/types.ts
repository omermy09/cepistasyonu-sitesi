export type Category = "telefon" | "bilgisayar" | "saat" | "aksesuar";
export type Condition = "Sıfır" | "İkinci El" | "Yenilenmiş";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  condition: Condition;
  price: number;
  description: string;
  specs?: string[];
  images: string[];
  featured?: boolean;
  createdAt: string;
}

export const CATEGORY_LABELS: Record<Category, string> = {
  telefon: "Telefonlar",
  bilgisayar: "Bilgisayarlar",
  saat: "Saatler",
  aksesuar: "Aksesuarlar",
};

export const CATEGORY_SLUGS: Record<Category, string> = {
  telefon: "/telefonlar",
  bilgisayar: "/bilgisayarlar",
  saat: "/saatler",
  aksesuar: "/aksesuarlar",
};

export const CONDITIONS: Condition[] = ["Sıfır", "İkinci El", "Yenilenmiş"];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(price);
