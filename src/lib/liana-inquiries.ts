import collection from "@/data/liana-collection.json";
import images from "@/data/liana-collection-images.json";

const artwork: Record<string, { src: string; width: number; height: number; alt: string }> = images;
export const lianaInquiryProducts = collection.products.map(product => ({
  slug: product.slug,
  name: `${product.name} ${product.piece}`,
  category: product.category,
  path: `/events/infinity-4/products/${product.slug}`,
  quotePath: `/make-an-inquiry/${product.slug}`,
  images: [artwork[product.image].src],
}));
export function findLianaInquiryProduct(slug: string) { return lianaInquiryProducts.find(product => product.slug === slug); }
