// ─────────────────────────────────────────────────────────
//  GREY Store — Product Catalogue
//  All images: 1024×1024 WebP, sharp studio photography
//  Naming convention: [Color] + [Style] + [Type]
// ─────────────────────────────────────────────────────────

import checkedCasualShirt   from "../../public/images/products/shirts/grey-checked-casual-shirt.webp";
import slimWhiteShirt       from "../../public/images/products/shirts/slim-fit-plain-white-shirt.webp";
import charcoalFormalShirt  from "../../public/images/products/shirts/slim-fit-charcoal-formal-shirt.webp";
import greyWhiteChecked     from "../../public/images/products/shirts/grey-white-checked-shirt.webp";

import blackOversizedTee    from "../../public/images/products/tshirts/black-oversized-tshirt.webp";
import greyOversizedTee     from "../../public/images/products/tshirts/grey-oversized-tshirt.webp";
import whitePrintedTee      from "../../public/images/products/tshirts/white-printed-streetwear-tee.webp";

import streetwearGraphicTee from "../../public/images/products/streetwear/streetwear-graphic-tee.webp";
import cargoPants           from "../../public/images/products/streetwear/dark-grey-cargo-pants.webp";

import greySneakers         from "../../public/images/products/footwear/grey-casual-sneakers.webp";
import chunkySneakers       from "../../public/images/products/footwear/premium-chunky-sneakers.webp";

import storeExtImg          from "../../public/images/store/grey-store-exterior.webp";
import storeIntImg          from "../../public/images/store/grey-store-interior.webp";

// ── Store Assets ─────────────────────────────────────────
export const storeAssets = {
  exterior: storeExtImg,
  interior: [storeIntImg],
};

// ── Product Type ─────────────────────────────────────────
export type ProductType = {
  id: string;
  name: string;
  price: number;
  category: "Casual Shirts" | "Oversized Tees" | "Streetwear" | "Footwear";
  image: unknown;
  description: string;
};

// ── Product Catalogue ────────────────────────────────────
export const allProducts: ProductType[] = [
  // Casual Shirts
  {
    id: "shirt-checked-grey",
    name: "Grey Checked Casual Shirt",
    price: 1299,
    category: "Casual Shirts",
    image: checkedCasualShirt,
    description:
      "Classic grey-and-white check pattern with a relaxed regular fit. Woven cotton blend, perfect for smart-casual days.",
  },
  {
    id: "shirt-white-slim",
    name: "Slim Fit Plain White Shirt",
    price: 1099,
    category: "Casual Shirts",
    image: slimWhiteShirt,
    description:
      "Crisp plain white with a clean slim silhouette. Versatile enough for office wear or evening outings.",
  },
  {
    id: "shirt-charcoal-formal",
    name: "Slim Fit Charcoal Formal Shirt",
    price: 1499,
    category: "Casual Shirts",
    image: charcoalFormalShirt,
    description:
      "Deep charcoal tone with a sharp collar and slim cut. Elevates any formal or smart-casual look effortlessly.",
  },
  {
    id: "shirt-checked-white",
    name: "Grey & White Checked Shirt",
    price: 1199,
    category: "Casual Shirts",
    image: greyWhiteChecked,
    description:
      "Fine grey-on-white check with a relaxed camp-collar cut. Lightweight fabric, ideal for layering.",
  },

  // Oversized Tees
  {
    id: "tee-black-oversize",
    name: "Black Oversized T-Shirt",
    price: 899,
    category: "Oversized Tees",
    image: blackOversizedTee,
    description:
      "100% heavyweight cotton in a boxy drop-shoulder cut. The essential all-black staple for any streetwear wardrobe.",
  },
  {
    id: "tee-grey-oversize",
    name: "Grey Oversized T-Shirt",
    price: 849,
    category: "Oversized Tees",
    image: greyOversizedTee,
    description:
      "Premium midweight grey cotton with a relaxed silhouette. Structured enough for everyday wear, comfortable enough for all day.",
  },
  {
    id: "tee-printed-white",
    name: "White Printed Streetwear Tee",
    price: 999,
    category: "Oversized Tees",
    image: whitePrintedTee,
    description:
      "Bold graphic print on a crisp white oversized base. Statement piece with minimal effort.",
  },

  // Streetwear
  {
    id: "street-graphic-tee",
    name: "Streetwear Graphic Tee",
    price: 1299,
    category: "Streetwear",
    image: streetwearGraphicTee,
    description:
      "Dark graphic long-sleeve with premium screen-print detail. Heavy boxy fit for an authentic streetwear aesthetic.",
  },
  {
    id: "street-cargo-pants",
    name: "Dark Grey Cargo Pants",
    price: 1799,
    category: "Streetwear",
    image: cargoPants,
    description:
      "Loose utility cargo silhouette in matte dark grey. Multiple pockets, adjustable cuffs, premium twill fabric.",
  },

  // Footwear
  {
    id: "shoe-grey-casual",
    name: "Grey Casual Sneakers",
    price: 2499,
    category: "Footwear",
    image: greySneakers,
    description:
      "Clean low-top silhouette in tonal grey. Leather upper with cushioned sole for all-day comfort.",
  },
  {
    id: "shoe-chunky-premium",
    name: "Premium Chunky Sneakers",
    price: 2999,
    category: "Footwear",
    image: chunkySneakers,
    description:
      "Retro-modern chunky sole with hand-stitched upper detailing. The statement footwear piece for any outfit.",
  },
];

// ── Helpers ───────────────────────────────────────────────
export const getProductById = (id: string): ProductType =>
  allProducts.find((p) => p.id === id) ?? allProducts[0];

export const getProductsByCategory = (cat: ProductType["category"]) =>
  allProducts.filter((p) => p.category === cat);
