import type { Product } from "./types";

// A fixed winter edit: one representative listing per selected product,
// with explicit sizes and scents where the earlier list grouped variants.
export const winterCareProductIds = [
  "cerave",
  "ordinary-nmf",
  "pdf-04-013-1-the-ordinary-natural-moisturizing-factors-beta-glucan-30-ml",
  "pdf-04-014-1-the-ordinary-natural-moisturizing-factors-phytocramides-30-ml",
  "pdf-12-003-1-neutrogena-hydro-boost-gel-cream-47-ml",
  "pdf-16-055-1-dr-althea-345-relief-cream-50-ml",
  "pdf-15-049-1-numbuzin-pantothenic-b5-active-soothing-cream-80-ml",
  "pdf-16-063-1-vichy-aqualia-thermal-rehydration-cream-15-ml",
  "cerave-daily-lotion",
  "lotion",
  "pdf-03-005-1-aveeno-daily-moisturizing-lotion-71-ml",
  "pdf-03-010-1-aveeno-skin-relief-moisturizing-lotion-dry-extra-dry-skin-222-ml",
  "pdf-03-007-1-aveeno-stress-relief-moisturizing-lotion-532-ml",
  "pdf-05-011-1-cetaphil-moisturizing-lotion-1-l",
  "pdf-05-013-1-cetaphil-moisturizing-body-cream-very-dry-sensitive-skin-453-g",
  "pdf-05-006-1-cetaphil-ultra-hydrating-lotion-daily-advance-225-ml",
  "pdf-14-025-1-lubriderm-unscented-lotion-710-ml",
  "glaxal-base-moisturizing-cream-450g",
  "pdf-08-003-1-bath-body-works-moisturizer-body-cream-226-g",
  "pdf-08-005-1-bath-body-works-daily-moisturizing-body-lotion-236-ml",
  "eos-vanilla-bean-single",
  "eos-spritz-lip-balm",
  "lypsyl-original-lip-balm-4-2g",
  "blistex-lip-medex-mint-lip-balm-9-pack",
  "burts-bees-fruit-lip-balm-8-pack",
  "bbw-neapolitan-ice-cream-lip-mask-15g",
  "pdf-01-008-1-cerave-hydrating-cleanser-237-ml",
  "pdf-01-009-1-cerave-hydrating-cleanser-cream-to-foam-355-ml",
  "cerave-hydrating-foaming-oil-cleanser-236ml",
  "pdf-05-001-1-cetaphil-gentle-skin-cleanser-all-skin-types-1-l",
  "pdf-05-003-1-cetaphil-hydrating-cream-to-foam-cleanser-all-skin-types-473-ml",
  "pdf-03-017-1-aveeno-calm-restore-nourishing-oat-cleanser-232-ml",
  "glysomed-hand-cream-250ml",
  "around-me-watercolor-hand-cream-60g",
  "pdf-08-011-1-bath-body-works-true-blue-spa-hand-cream-100-ml",
  "dermal-therapy-heel-care-cream-300g",
  "barrier",
  "pdf-07-007-1-la-roche-posay-cicaplast-baume-b5-dame-thicon-cream-100-ml",
  "cerave-healing-ointment",
  "pdf-01-003-1-cerave-baby-healing-ointment-85g",
  "pdf-15-045-1-aquaphor-healing-ointment-396-g",
  "pdf-03-012-1-aveeno-healing-ointment-dry-cracked-skin-56-g",
  "pdf-05-004-1-cetaphil-soothing-moisturizer-hydratant-apaisant-eczema-295-ml",
] as const;

const winterIds = new Set<string>(winterCareProductIds);
export function isWinterCareProduct(product: Product) {
  return winterIds.has(product.id);
}
