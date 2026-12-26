import productVariants from "@/data/product-image-variants.json";
import lianaVariants from "@/data/liana-photo-variants.json";
import { assetPath, basePath } from "@/lib/site-path";

type Variants = { version: string; widths: number[]; sources: Record<string, number>; omitted: Record<string, number[]> };
// Folders with generated smaller copies (scripts/build-responsive-products.mjs).
const collections: { folder: string; variants: Variants }[] = [
  { folder: "/images/products", variants: productVariants as Variants },
  { folder: "/images/events/infinity-4/liana/photography", variants: lianaVariants as Variants },
];

/** Static srcsets work on GitHub Pages without an image-optimization server. */
export function productImageSources(src: string) {
  const local = basePath && src.startsWith(`${basePath}/`) ? src.slice(basePath.length) : src;
  for (const { folder, variants } of collections) {
    const stem = local.startsWith(`${folder}/`) ? local.slice(folder.length + 1).match(/^([^/]+)\.webp$/)?.[1] : undefined;
    if (!stem) continue;
    const width = variants.sources[stem];
    if (!width) return undefined;
    const omitted = variants.omitted[stem] || [];
    const candidates = variants.widths.filter((value) => value < width && !omitted.includes(value)).map((value) => ({
      width: value,
      src: assetPath(`${folder}/responsive/${variants.version}/${stem}-${value}.webp`),
    }));
    candidates.push({ width, src: assetPath(local) });
    return candidates.map((candidate) => `${candidate.src} ${candidate.width}w`).join(", ");
  }
  return undefined;
}
