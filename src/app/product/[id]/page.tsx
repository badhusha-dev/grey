import { redirect } from "next/navigation";

// Individual product pages have been replaced by collection galleries.
// Redirect all /product/* to /collections
export default function ProductDetailPage() {
  redirect("/collections");
}
