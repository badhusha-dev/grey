"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { collections } from "@/data/collections";
import { storeAssets } from "@/data/products";

gsap.registerPlugin(ScrollTrigger);

const MAPS_URL =
  "https://www.google.com/maps/place/Grey/@8.7070937,77.7253583,17z/data=!3m1!4b1!4m6!3m5!1s0x3b0413fcbe47e4bf:0x42629edf8ff31a36!8m2!3d8.7070937!4d77.7253583";

export default function Home() {
  const heroTextRef = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, [0, 700], [0, 200]);

  useEffect(() => {
    // GSAP word-by-word hero reveal
    if (heroTextRef.current) {
      const text = heroTextRef.current.dataset.text || "";
      heroTextRef.current.innerHTML = "";
      text.split(" ").forEach((word) => {
        const wrap = document.createElement("span");
        wrap.className = "inline-block overflow-hidden mr-[0.2em]";
        const inner = document.createElement("span");
        inner.className = "inline-block translate-y-full opacity-0";
        inner.textContent = word;
        wrap.appendChild(inner);
        heroTextRef.current?.appendChild(wrap);
      });
      gsap.to(heroTextRef.current.querySelectorAll("span > span"), {
        y: 0, opacity: 1,
        stagger: 0.08,
        duration: 0.9,
        ease: "power3.out",
        delay: 0.8,
      });
    }

    // Clip-reveal panels
    gsap.utils.toArray<HTMLElement>(".reveal-clip").forEach((el) => {
      gsap.fromTo(el,
        { clipPath: "inset(100% 0 0 0)" },
        { clipPath: "inset(0% 0 0 0)", scrollTrigger: { trigger: el, start: "top 88%", end: "top 40%", scrub: 1.5 } }
      );
    });

    // Marquee
    const mq = document.querySelector<HTMLElement>(".marquee-track");
    if (mq) gsap.to(mq, { xPercent: -50, ease: "none", duration: 20, repeat: -1 });
  }, []);

  return (
    <div ref={containerRef} className="overflow-hidden bg-background">

      {/* ──────────────────── HERO ──────────────────── */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ y: yHero }}
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={storeAssets.exterior}
            alt="GREY flagship store Tirunelveli"
            fill priority placeholder="blur"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black/80" />
        </motion.div>

        <div className="relative z-10 container mx-auto px-6 text-center text-white">
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.6em" }}
            animate={{ opacity: 1, letterSpacing: "0.4em" }}
            transition={{ delay: 0.3, duration: 1.2 }}
            className="block text-[9px] font-bold uppercase text-white/50 mb-8 tracking-[0.4em]"
          >
            Tirunelveli · Est. 2025 · Premium Menswear
          </motion.span>

          <h1
            ref={heroTextRef}
            data-text="GREY NEVER GOES OUT OF FASHION"
            className="text-5xl sm:text-7xl md:text-[6rem] lg:text-[8rem] font-black uppercase tracking-tighter leading-[0.88]"
          >
            GREY NEVER GOES OUT OF FASHION
          </h1>

          <motion.div
            className="flex flex-wrap gap-4 mt-12 justify-center"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
          >
            <Link
              href="/collections"
              className="group flex items-center gap-3 bg-white text-black text-[11px] font-black uppercase tracking-[0.2em] px-10 hover:bg-white/90 transition-colors shadow-2xl btn-glow"
              style={{ height: "52px" }}
            >
              Explore Collections
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#store"
              className="flex items-center gap-3 border border-white/45 text-white text-[11px] font-black uppercase tracking-[0.2em] px-10 hover:bg-white/10 transition-colors"
              style={{ height: "52px" }}
            >
              Visit Store
            </a>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
        >
          <span className="text-[8px] text-white/35 uppercase tracking-[0.35em]">Scroll</span>
          <motion.div
            className="w-px h-10 bg-white/30"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            style={{ originY: "top" }}
          />
        </motion.div>
      </section>

      {/* ──────────────────── MARQUEE ──────────────────── */}
      <div className="py-4 border-y border-border overflow-hidden bg-foreground text-background">
        <div className="marquee-track flex whitespace-nowrap">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="text-[10px] font-black uppercase tracking-[0.25em] mx-8 shrink-0">
              GREY Menswear &nbsp;·&nbsp; Tirunelveli &nbsp;·&nbsp; Collections 2025 &nbsp;·&nbsp; Shirts &nbsp;·&nbsp; Oversized Tees &nbsp;·&nbsp; Streetwear &nbsp;·&nbsp; Footwear &nbsp;·&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ──────────────────── BRAND STATEMENT ──────────────────── */}
      <section className="py-32 container mx-auto px-6 max-w-4xl mx-auto text-center">
        <motion.span
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="block text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground mb-6"
        >
          The Brand
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] mb-8"
        >
          Style That
          <br /><span className="text-muted-foreground">Defines You.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto"
        >
          GREY isn&apos;t just clothing — it&apos;s a statement. Born in Tirunelveli, built for the modern
          man who values clean lines, premium fabric, and understated confidence.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10"
        >
          <Link href="/about" className="inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.2em] border-b-2 border-foreground pb-1 link-hover group">
            Our Story <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </section>

      {/* ──────────────────── COLLECTIONS GRID ──────────────────── */}
      <section className="py-16 container mx-auto px-6">
        <div className="flex items-end justify-between mb-14">
          <div>
            <motion.span
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="block text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground mb-3"
            >
              Discover
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none"
            >
              Our Collections
            </motion.h2>
          </div>
          <Link
            href="/collections"
            className="hidden md:inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] border-b border-foreground pb-0.5 link-hover group"
          >
            View All <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 2×2 editorial grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {collections.map((col, i) => (
            <motion.div
              key={col.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: "easeOut" }}
            >
              <Link href={`/collections/${col.slug}`} className="collection-card block aspect-[3/4]">
                <Image
                  src={col.images[0]}
                  alt={col.name}
                  fill
                  placeholder="blur"
                  loading="lazy"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain card-img bg-accent dark:bg-accent/30 p-4"
                />
                <div className="overlay" />
                <div className="absolute bottom-0 left-0 p-5 z-10">
                  <span className="block text-[9px] text-white/50 font-bold uppercase tracking-[0.2em] mb-1">{col.accentText}</span>
                  <h3 className="text-lg font-black text-white uppercase tracking-tight leading-tight">{col.name}</h3>
                  <p className="text-white/70 text-[11px] font-semibold mt-1">{col.priceRange}</p>
                  <span className="inline-flex items-center gap-1.5 mt-3 text-white text-[9px] font-black uppercase tracking-widest border-b border-white/40 pb-0.5 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    Explore <ArrowRight size={8} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ──────────────────── FULLWIDTH VISUAL "WEAR LESS" ──────────────────── */}
      <section className="relative h-[70vh] overflow-hidden my-8">
        <Image
          src={storeAssets.interior[0]}
          alt="GREY store interior"
          fill placeholder="blur" loading="lazy"
          className="object-cover reveal-clip"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-transparent" />
        <div className="absolute inset-0 flex items-center px-10 md:px-24">
          <motion.div
            initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
          >
            <span className="section-line" />
            <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/45 mb-5">The Philosophy</p>
            <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[0.9] max-w-md">
              Wear Less.<br />Mean More.
            </h2>
            <Link
              href="/collections"
              className="inline-flex items-center gap-3 mt-8 bg-white text-black text-[11px] font-black uppercase tracking-[0.2em] px-8 py-4 hover:bg-white/90 transition-colors group"
            >
              Explore All Collections <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ──────────────────── TRENDING — Horizontal Scroll ──────────────────── */}
      <section className="py-20 overflow-hidden">
        <div className="container mx-auto px-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}
          >
            <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground mb-3">Right Now</span>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">Trending Now</h2>
          </motion.div>
        </div>
        <div className="flex gap-4 px-6 pb-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar">
          {collections.map((col) =>
            col.images.map((img, ii) => (
              <Link
                key={`${col.slug}-${ii}`}
                href={`/collections/${col.slug}`}
                className="min-w-[240px] sm:min-w-[280px] snap-start shrink-0 group"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-accent dark:bg-accent/30">
                  <Image
                    src={img}
                    alt={col.name}
                    fill placeholder="blur" loading="lazy"
                    sizes="280px"
                    className="object-contain p-4 transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-400">
                    <span className="block text-[9px] text-white font-black uppercase tracking-widest">{col.name}</span>
                    <span className="block text-[9px] text-white/70 mt-0.5">{col.priceRange}</span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>

      {/* ──────────────────── NEW ARRIVALS ──────────────────── */}
      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-6">
          <div className="flex items-end justify-between mb-14">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-3">Fresh In</span>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none text-white">New Arrivals</h2>
            </div>
            <Link
              href="/collections"
              className="hidden md:inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] border-b border-white/30 pb-0.5 text-white/60 hover:text-white transition-colors group"
            >
              All Collections <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Two featured collections large format */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {collections.slice(0, 2).map((col, i) => (
              <motion.div
                key={col.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
              >
                <Link href={`/collections/${col.slug}`} className="collection-card block aspect-[4/5]">
                  <Image
                    src={col.images[0]}
                    alt={col.name}
                    fill placeholder="blur" loading="lazy"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain card-img bg-white/5 p-8"
                  />
                  <div className="overlay" />
                  <div className="absolute bottom-0 left-0 p-8 z-10">
                    <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">{col.name}</h3>
                    <p className="text-white/60 text-sm font-semibold mt-1">{col.priceRange}</p>
                    <span className="inline-flex items-center gap-2 mt-4 text-[10px] font-black uppercase tracking-widest text-white/80 border-b border-white/40 pb-0.5 group-hover:text-white transition-colors">
                      View Collection <ArrowRight size={10} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────── STORE ──────────────────── */}
      <section id="store" className="py-28 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="space-y-8"
            >
              <div>
                <span className="section-line" />
                <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground mb-4">Find Us</span>
                <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none">
                  Visit GREY<br />
                  <span className="text-muted-foreground">Tirunelveli</span>
                </h2>
              </div>

              <div className="space-y-5 text-muted-foreground">
                <div className="flex gap-4">
                  <MapPin size={18} className="shrink-0 mt-0.5" />
                  <p className="text-base leading-relaxed">
                    5/2-a3, Ambai Rd, Kulavanigarpuram,<br />
                    Palayamkottai, Tirunelveli,<br />
                    Tamil Nadu — 627005
                  </p>
                </div>
                <div className="flex gap-4">
                  <Phone size={18} className="shrink-0 mt-0.5" />
                  <a href="tel:+917871212646" className="text-base hover:text-foreground transition-colors link-hover">
                    078712 12646
                  </a>
                </div>
              </div>

              <div className="border border-border p-5 space-y-2">
                <p className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground font-bold mb-3">Store Hours</p>
                {[["Mon – Sat", "10:00 AM – 9:00 PM"], ["Sunday", "11:00 AM – 8:00 PM"]].map(([d, t]) => (
                  <div key={d} className="flex justify-between text-sm text-muted-foreground border-b border-border/50 pb-2">
                    <span>{d}</span><span className="font-medium text-foreground">{t}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={MAPS_URL}
                  target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-foreground text-background text-[11px] font-black uppercase tracking-[0.2em] px-8 py-4 hover:opacity-90 transition-opacity group"
                >
                  Get Directions <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="tel:+917871212646"
                  className="inline-flex items-center gap-3 border border-foreground text-foreground text-[11px] font-black uppercase tracking-[0.2em] px-8 py-4 hover:bg-foreground hover:text-background transition-all"
                >
                  Call Now
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="space-y-4"
            >
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={storeAssets.interior[0]}
                  alt="GREY store interior Tirunelveli"
                  fill placeholder="blur" loading="lazy"
                  className="object-cover reveal-clip grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="h-52 overflow-hidden border border-border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3942.909!2d77.7227834!3d8.7070937!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0413fcbe47e4bf%3A0x42629edf8ff31a36!2sGrey!5e0!3m2!1sen!2sin!4v1743365000000!5m2!1sen!2sin"
                  width="100%" height="100%"
                  style={{ border: 0 }} loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="GREY Store Location"
                  className="grayscale-[60%] hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ──────────────────── BOTTOM CTA ──────────────────── */}
      <section className="py-24 bg-foreground text-background text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="container mx-auto px-6"
        >
          <p className="text-[9px] uppercase tracking-[0.35em] text-white/25 mb-6">The Label</p>
          <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-10">
            GREY.<br /><span className="text-white/25">Always.</span>
          </h2>
          <Link
            href="/collections"
            className="inline-flex items-center gap-3 border border-white/30 text-white text-[11px] font-black uppercase tracking-[0.25em] px-10 py-4 hover:bg-white hover:text-black transition-all duration-300 group"
          >
            Explore Collections <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <p className="mt-10 text-[9px] text-white/20 uppercase tracking-[0.2em]">
            No COD &nbsp;·&nbsp; No Refund &nbsp;·&nbsp; All Sales Final
          </p>
        </motion.div>
      </section>
    </div>
  );
}
