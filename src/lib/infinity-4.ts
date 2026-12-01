import selection from "@/data/infinity-4-products.json";
import { findProduct } from "@/lib/catalog";

export const infinityProductsPath = "/events/infinity-4/products";
// Keep the selection stable: printed QR links must not change between builds.
export const infinityProducts = selection.map((slug) => {
  const product = findProduct(slug);
  if (!product) throw new Error(`Unknown Infinity 4 product: ${slug}`);
  return product;
});
export function infinityProductPath(slug: string) { return `${infinityProductsPath}/${slug}`; }
export function findInfinityProduct(slug: string) { return infinityProducts.find((product) => product.slug === slug); }
