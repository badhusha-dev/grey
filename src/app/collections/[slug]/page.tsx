import { collections, getCollectionBySlug } from "@/data/collections";
import CollectionGallery from "./Gallery";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export function generateStaticParams() {
  return collections.map((collection) => ({
    slug: collection.slug,
  }));
}

export default function Page({ params }: { params: { slug: string } }) {
  const collection = getCollectionBySlug(params.slug);
  const otherCollections = collections.filter((c) => c.slug !== params.slug);
  const currentIdx = collections.findIndex((c) => c.slug === params.slug);
  const prevCol = collections[currentIdx - 1];
  const nextCol = collections[currentIdx + 1];

  return (
    <>
      <Navbar />
      <CollectionGallery 
        collection={collection}
        prevCol={prevCol}
        nextCol={nextCol}
        otherCollections={otherCollections}
      />
      <Footer />
    </>
  );
}
