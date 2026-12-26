import { categoryLabel } from "@/lib/product-categories";

export type NavigationItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const navigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Infinity 4", href: "/events/infinity-4/invite", children: [{ label: "LIANA collection", href: "/events/infinity-4/products" }, { label: "Journal", href: "/events/infinity-4/insights" }] },
  { label: categoryLabel("sofas"), href: "/furniture/sofas" },
  { label: categoryLabel("chairs"), href: "/furniture/chairs" },
  { label: categoryLabel("swings"), href: "/furniture/swings" },
  { label: categoryLabel("tables"), href: "/furniture/tables" },
  { label: "Contact", href: "/contact" },
];
