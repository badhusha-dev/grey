// ─────────────────────────────────────────────────────────
//  GREY Collections — Brand-level groupings with price ranges
//  NOT individual products — this is the marketing layer
// ─────────────────────────────────────────────────────────

import { allProducts, type ProductType } from "./products";

export type Collection = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  priceRange: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  images: any[];
  accentText: string;
  category: ProductType["category"];
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const getImages = (cat: ProductType["category"]): any[] =>
  allProducts.filter((p) => p.category === cat).map((p) => p.image);

export const collections: Collection[] = [
  {
    slug: "casual-shirts",
    name: "Casual Shirts",
    tagline: "Smart. Versatile. Timeless.",
    description:
      "From crisp plains to bold checks — GREY's shirt lineup is built for the man who moves between boardrooms and streets without skipping a beat. Premium woven fabric, structured collars, and cut for confidence.",
    priceRange: "₹899 – ₹1,499",
    accentText: "04 Styles",
    images: getImages("Casual Shirts"),
    category: "Casual Shirts",
  },
  {
    slug: "oversized-tees",
    name: "Oversized Tees",
    tagline: "Heavy. Boxy. Essential.",
    description:
      "Premium heavyweight cotton in a drop-shoulder boxy silhouette. Each piece in this collection is a wardrobe staple built for everyday wear with maximum visual impact.",
    priceRange: "₹699 – ₹999",
    accentText: "03 Styles",
    images: getImages("Oversized Tees"),
    category: "Oversized Tees",
  },
  {
    slug: "streetwear",
    name: "Streetwear",
    tagline: "Bold. Urban. Unapologetic.",
    description:
      "Graphic tees, utility cargos, and statement pieces. The GREY streetwear collection is for those who use clothing as a language — loud, deliberate, and unmistakably them.",
    priceRange: "₹999 – ₹1,799",
    accentText: "02 Styles",
    images: getImages("Streetwear"),
    category: "Streetwear",
  },
  {
    slug: "footwear",
    name: "Footwear",
    tagline: "Step Up. Stand Out.",
    description:
      "Clean low-tops and premium chunky silhouettes. GREY footwear is engineered for style-first individuals — leather uppers, cushioned soles, and designs that talk.",
    priceRange: "₹1,499 – ₹2,999",
    accentText: "02 Styles",
    images: getImages("Footwear"),
    category: "Footwear",
  },
];

export const getCollectionBySlug = (slug: string): Collection =>
  collections.find((c) => c.slug === slug) ?? collections[0];
