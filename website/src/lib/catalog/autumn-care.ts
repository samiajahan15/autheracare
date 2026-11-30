import type { Product } from "./types";

// A lighter autumn edit; products may also belong to winter or summer.
export const autumnCareProductIds = [
  // Light hydrating lotions
  "pdf-01-018-1-cerave-pm-facial-moisturizing-lotion-89-ml",
  "ordinary-rice-60",
  "ordinary-rice-120",
  // Gel moisturizers
  "pdf-12-003-1-neutrogena-hydro-boost-gel-cream-47-ml",
  "garnier-hyaluronic-aloe-jelly-50ml",
  "pdf-04-013-1-the-ordinary-natural-moisturizing-factors-beta-glucan-30-ml",
  "pdf-17-054-1-dr-ceuracle-vegan-kombucha-tea-gel-cream-duo-set-75-g",
  "pdf-03-013-1-aveeno-kids-enfants-gel-cream-face-body-227-ml",
  // Hydrating serums
  "ordinary-hyaluronic",
  "pdf-04-010-1-the-ordinary-hyaluronic-acid-2-b5-ceramide-30-ml",
  "pdf-07-005-1-la-roche-posay-hyalu-serum-b5-anti-aging-30-ml",
  // Gentle cleansing
  "pdf-05-001-1-cetaphil-gentle-skin-cleanser-all-skin-types-1-l",
  "pdf-05-002-1-cetaphil-gentle-skin-cleanser-sensitive-skin-250-ml",
  "pdf-03-017-1-aveeno-calm-restore-nourishing-oat-cleanser-232-ml",
  "neutrogena-ultra-gentle-cream-to-foam-cleanser-354ml",
  "pdf-01-008-1-cerave-hydrating-cleanser-237-ml",
  "pdf-01-008-2-cerave-hydrating-cleanser-355-ml",
  "pdf-01-008-3-cerave-hydrating-cleanser-562-ml",
  // Everyday lip care
  "eos-vanilla-bean-single",
  "lypsyl-original-lip-balm-4-2g",
  "burts-bees-fruit-lip-balm-8-pack",
  // Everyday body lotions
  "cerave-daily-lotion",
  "cerave-daily-lotion-237ml",
  "cerave-daily-lotion-473ml",
  "pdf-05-011-1-cetaphil-moisturizing-lotion-1-l",
  "pdf-14-025-1-lubriderm-unscented-lotion-710-ml",
  "pdf-03-005-1-aveeno-daily-moisturizing-lotion-71-ml",
  "pdf-03-006-1-aveeno-daily-moisturizing-lotion-nourishing-dry-skin-227-ml",
  "pdf-08-005-1-bath-body-works-daily-moisturizing-body-lotion-236-ml",
] as const;

const autumnIds = new Set<string>(autumnCareProductIds);
export function isAutumnCareProduct(product: Product) {
  return autumnIds.has(product.id);
}
