"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { type Collection, type Collection as CollectionType } from "@/data/collections";
import WhatsAppButton from "@/components/WhatsAppButton";

interface GalleryProps {
  collection: CollectionType;
  prevCol: Collection | undefined;
  nextCol: Collection | undefined;
  otherCollections: Collection[];
}

export default function CollectionGallery({ collection, prevCol, nextCol, otherCollections }: GalleryProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openLightbox = (i: number) => setLightboxIdx(i);
  const closeLightbox = () => setLightboxIdx(null);
  const prevImage = () =>
    lightboxIdx !== null &&
    setLightboxIdx((lightboxIdx - 1 + collection.images.length) % collection.images.length);
  const nextImage = () =>
    lightboxIdx !== null &&
    setLightboxIdx((lightboxIdx + 1) % collection.images.length);

  // Handle keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIdx]);

  return (
    <motion.div
      className="min-h-screen bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <WhatsAppButton />

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
          >
            <button
              className="absolute top-6 right-6 z-10 text-white/60 hover:text-white transition-colors"
              onClick={closeLightbox}
              aria-label="Close"
            >
              <X size={28} />
            </button>

            {/* Prev */}
            <button
              className="absolute left-4 md:left-8 z-10 text-white/40 hover:text-white transition-colors"
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              aria-label="Previous"
            >
              <ArrowLeft size={32} />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIdx}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35 }}
              className="relative w-[min(90vw,600px)] aspect-square"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={collection.images[lightboxIdx]}
                alt={collection.name}
                fill priority unoptimized
                className="object-contain"
              />
            </motion.div>

            {/* Next */}
            <button
              className="absolute right-4 md:right-8 z-10 text-white/40 hover:text-white transition-colors"
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              aria-label="Next"
            >
              <ArrowRight size={32} />
            </button>

            {/* Counter + Info */}
            <div className="absolute bottom-6 left-0 right-0 text-center">
              <p className="text-[9px] uppercase tracking-[0.25em] text-white/30 font-bold">
                {lightboxIdx + 1} / {collection.images.length} &nbsp;·&nbsp; {collection.name} &nbsp;·&nbsp; {collection.priceRange}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Hero ── */}
      <div className="pt-28 bg-foreground text-background overflow-hidden relative">
        {/* Background word */}
        <span className="absolute right-[-2%] bottom-0 text-[10rem] md:text-[14rem] font-black uppercase tracking-tighter text-white/[0.04] leading-none select-none pointer-events-none translate-y-1/4">
          {collection.name.split(" ")[0]}
        </span>

        <div className="container mx-auto px-6 pt-8 pb-16 relative">
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-white/30 font-bold mb-10">
            <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/collections" className="hover:text-white/70 transition-colors">Collections</Link>
            <span>/</span>
            <span className="text-white/60">{collection.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-3">
                {collection.accentText}
              </span>
              <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.88] mb-4">
                {collection.name}
              </h1>
              <p className="text-xl font-bold text-white/40 mb-2">{collection.priceRange}</p>
              <p className="text-sm text-white/30 italic">&ldquo;{collection.tagline}&rdquo;</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-white/50 leading-relaxed text-base max-w-md">
                {collection.description}
              </p>
              <div className="flex items-center gap-3 mt-8">
                <a
                  href="https://www.google.com/maps/place/Grey/@8.7070937,77.7253583,17z"
                  target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] px-6 py-3 hover:bg-white/90 transition-colors group"
                >
                  Visit In-Store <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="https://wa.me/917871212646"
                  target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-3 border border-white/20 text-white/60 text-[10px] font-black uppercase tracking-[0.2em] px-6 py-3 hover:border-white hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Prev / Next Collection Nav */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-6 flex justify-between py-4">
            {prevCol ? (
              <Link href={`/collections/${prevCol.slug}`} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/30 hover:text-white transition-colors group">
                <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
                {prevCol.name}
              </Link>
            ) : <div />}
            {nextCol ? (
              <Link href={`/collections/${nextCol.slug}`} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/30 hover:text-white transition-colors group">
                {nextCol.name}
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : <div />}
          </div>
        </div>
      </div>

      {/* ── Gallery Grid ── */}
      <section className="container mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">
            {collection.images.length} Pieces
          </h2>
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
            Click to expand
          </p>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {collection.images.map((img, i) => (
            <motion.button
              key={i}
              onClick={() => openLightbox(i)}
              className="group relative aspect-square overflow-hidden bg-accent dark:bg-accent/30"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.45, ease: "easeOut" }}
            >
              <Image
                src={img}
                alt={`${collection.name} style ${i + 1}`}
                fill unoptimized
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-contain p-6 transition-transform duration-700 group-hover:scale-[1.06]"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-400 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                  <span className="block text-white text-[9px] font-black uppercase tracking-[0.2em]">View</span>
                  <div className="w-8 h-px bg-white/60 mx-auto mt-2" />
                </div>
              </div>
              {/* Price range badge — only shown on hover */}
              <div className="absolute bottom-0 inset-x-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out">
                <p className="text-[9px] text-white/50 font-bold text-center uppercase tracking-widest">
                  {collection.priceRange}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* ── Other Collections ── */}
      <section className="border-t border-border py-16 container mx-auto px-6">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground mb-10">
          Explore More
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {otherCollections.slice(0, 3).map((col, i) => (
            <motion.div
              key={col.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
            >
              <Link href={`/collections/${col.slug}`} className="collection-card block aspect-[4/3]">
                <Image
                  src={col.images[0]}
                  alt={col.name}
                  fill unoptimized
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-contain card-img bg-accent dark:bg-accent/30 p-5"
                />
                <div className="overlay" />
                <div className="absolute bottom-0 left-0 p-5 z-10">
                  <h4 className="text-base font-black text-white uppercase tracking-tight">{col.name}</h4>
                  <p className="text-white/60 text-[11px] font-semibold mt-0.5">{col.priceRange}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── WhatsApp CTA ── */}
      <div className="bg-foreground text-background py-14 text-center">
        <p className="text-[9px] uppercase tracking-[0.35em] text-white/25 mb-4">
          Can&apos;t find what you need?
        </p>
        <h2 className="text-3xl font-black uppercase tracking-tighter mb-6">
          Ask Us Directly
        </h2>
        <a
          href="https://wa.me/917871212646"
          target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-3 bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] px-8 py-4 hover:bg-white/90 transition-colors group"
        >
          Chat on WhatsApp <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
        </a>
        <p className="mt-8 text-[9px] text-white/20 uppercase tracking-[0.2em]">
          No COD · No Refund · All sales final
        </p>
      </div>
    </motion.div>
  );
}
