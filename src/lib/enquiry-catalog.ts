import products from "@/data/product-index.json";
import { productCategories } from "@/lib/product-categories";
import { lianaInquiryProducts } from "@/lib/liana-inquiries";

// Both static submissions and the API validate against the same permitted designs.
export const enquiryProducts = [...products, ...lianaInquiryProducts];
export const enquiryCategories = [...productCategories,
  { value: "lighting", label: "Lighting" },
  { value: "seating", label: "Seating" },
  { value: "decor", label: "Décor" },
];
