import type { CategoryCode } from "../data/categories";

export type ProductBadgeType = "eco" | "bestseller" | "promo" | "factory";

export type Product = {
  id: number;
  name: string;
  categoryCode: Exclude<CategoryCode, "all">;
  category: string;
  presentation: string;
  price: number;
  badge?: string;
  badgeType?: ProductBadgeType;
  description: string;
  image: string;
  imageUrl?: string;
  fragrances?: string[];
};
