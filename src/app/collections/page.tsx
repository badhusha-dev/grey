"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { collections } from "@/data/collections";

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-background">

      {/* ── Header ── */}
      <div className="pt-32 pb-16 bg-foreground text-background overflow-hidden relative">
        {/* Background text */}
        <span className="absolute right-0 bottom-0 text-[12rem] font-black uppercase tracking-tighter text-white/[0.03] leading-none select-none translate-y-1/4 pointer-events-none">
          GREY
        </span>
        <div className="container mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-4">
              GREY · 2025
            </span>
            <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-none mb-4">
              Collections
            </h1>
            <p className="text-white/40 text-sm max-w-md leading-relaxed">
              Four distinct pillars of men&apos;s fashion, each built with a clear identity and uncompromising quality.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── Collections — Editorial Stacked Layout ── */}
      <div className="container mx-auto px-6 py-16 space-y-6">
        {collections.map((col, i) => (
          <motion.div
            key={col.slug}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.55, ease: "easeOut" }}
          >
            <Link
              href={`/collections/${col.slug}`}
              className="group relative overflow-hidden flex flex-col md:flex-row bg-accent/40 dark:bg-accent/20 border border-border hover:border-foreground/20 transition-all duration-500"
            >
              {/* Image strip */}
              <div className="relative w-full md:w-[420px] shrink-0 aspect-[4/3] md:aspect-auto md:h-72 overflow-hidden bg-accent dark:bg-accent/30">
                <div className="flex h-full">
                  {col.images.slice(0, 3).map((img, ii) => (
                    <div key={ii} className="relative flex-1 overflow-hidden">
                      <Image
                        src={img}
                        alt={col.name}
                        fill placeholder="blur" loading="lazy"
                        sizes="(max-width: 768px) 33vw, 140px"
                        className="object-contain p-3 transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Info */}
              <div className="flex flex-col justify-between p-8 md:p-10 flex-1">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                      <span className="block text-[9px] font-bold uppercase tracking-[0.25em] text-muted-foreground mb-2">
                        {col.accentText}
                      </span>
                      <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter leading-none">
                        {col.name}
                      </h2>
                    </div>
                    <span className="shrink-0 text-sm font-black border border-border px-4 py-2 text-muted-foreground group-hover:border-foreground group-hover:text-foreground transition-colors">
                      {col.priceRange}
                    </span>
                  </div>

                  <p className="text-muted-foreground leading-relaxed max-w-lg text-sm">
                    {col.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground italic">
                    &quot;{col.tagline}&quot;
                  </span>
                  <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] border-b border-foreground pb-0.5 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    View Collection <ArrowRight size={10} />
                  </span>
                </div>
              </div>

              {/* Hover progress line */}
              <div className="absolute bottom-0 left-0 h-[2px] bg-foreground w-0 group-hover:w-full transition-all duration-700 ease-out" />
            </Link>
          </motion.div>
        ))}
      </div>

      {/* ── Store CTA ── */}
      <div className="bg-foreground text-background py-16 text-center mt-8">
        <p className="text-[9px] uppercase tracking-[0.35em] text-white/25 mb-4">See in person</p>
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-6">
          Visit GREY · Tirunelveli
        </h2>
        <a
          href="https://www.google.com/maps/place/Grey/@8.7070937,77.7253583,17z/data=!3m1!4b1!4m6!3m5!1s0x3b0413fcbe47e4bf:0x42629edf8ff31a36!8m2!3d8.7070937!4d77.7253583"
          target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-3 border border-white/30 text-white text-[10px] font-black uppercase tracking-[0.2em] px-8 py-4 hover:bg-white hover:text-black transition-all duration-300 group"
        >
          Get Directions <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
        </a>
        <p className="mt-8 text-[9px] text-white/20 uppercase tracking-[0.2em]">
          No COD · No Refund · All sales final
        </p>
      </div>
    </div>
  );
}
