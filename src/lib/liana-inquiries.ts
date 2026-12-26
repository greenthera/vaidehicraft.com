import collection from "@/data/liana-collection.json";
import images from "@/data/liana-collection-images.json";

/** "Perla" + "Floor lamp" → "Perla Floor lamp"; names that already end with the piece ("Feugo Table") are left as they are. */
export function lianaFullName(product: { name: string; piece: string }, lowerPiece = false) {
  if (product.name.toLowerCase().endsWith(` ${product.piece.toLowerCase()}`)) return product.name;
  return `${product.name} ${lowerPiece ? product.piece.toLowerCase() : product.piece}`;
}

const artwork: Record<string, { src: string; width: number; height: number; alt: string }> = images;
export const lianaInquiryProducts = collection.products.map(product => ({
  slug: product.slug,
  name: lianaFullName(product),
  category: product.category,
  path: `/events/infinity-4/products/${product.slug}`,
  quotePath: `/make-an-inquiry/${product.slug}`,
  images: [artwork[product.image].src],
}));
export function findLianaInquiryProduct(slug: string) { return lianaInquiryProducts.find(product => product.slug === slug); }
