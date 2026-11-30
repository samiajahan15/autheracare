import type { Product } from "./types";
import { isWinterCareProduct } from "./winter-care";
import { isSummerCareProduct } from "./summer-care";
import { isAutumnCareProduct } from "./autumn-care";
import { isMonsoonCareProduct } from "./monsoon-care";
import { isSpringCareProduct } from "./spring-care";

export const seasons = ["Winter", "Summer", "Autumn", "Monsoon", "Spring"] as const;
export type Season = typeof seasons[number];
export const seasonDescriptions: Record<Season, string> = {
  Winter: "Comfort for colder days. Explore our curated moisturizers, body creams, lip care, hydrating cleansers, hand and foot creams, and barrier care.",
  Summer: "Care for sunny days. Explore sunscreen, lightweight hydration, and refreshing cleansers.",
  Autumn: "Ease into cooler days with hydrating lotions, gel creams, hydrating serums, gentle cleansers, everyday lip care, and lighter body lotions.",
  Monsoon: "Refresh your rainy-day routine with gel and foaming cleansers, gel moisturizers, sunscreen, niacinamide, acne care, soothing products, and body lotions.",
  Spring: "Refresh your everyday routine with daily SPF 50, gel moisturizers, gentle cleansers, niacinamide, hyaluronic acid and vitamin C serums, and body lotions.",
};
export function isSeasonalCareProduct(product: Product, season: Season) {
  if (season === "Winter") return isWinterCareProduct(product);
  if (season === "Summer") return isSummerCareProduct(product);
  if (season === "Autumn") return isAutumnCareProduct(product);
  if (season === "Monsoon") return isMonsoonCareProduct(product);
  return isSpringCareProduct(product);
}
