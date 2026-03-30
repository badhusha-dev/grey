"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  image: any;
  category: string;
}

export default function ProductCard({ id, name, price, image, category }: ProductCardProps) {
  return (
    <Link href={`/product/${id}`} className="block group">
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="cursor-pointer"
      >
        {/* Image frame */}
        <div className="relative aspect-square overflow-hidden bg-[#f2f2f2] dark:bg-[#111]">
          <Image
            src={image}
            alt={`${name} — GREY men's fashion Tirunelveli`}
            fill
            placeholder="blur"
            loading="lazy"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-[1.07]"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-500" />

          {/* "Explore Style" label */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-center pb-5 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 ease-out">
            <span className="bg-white dark:bg-black text-black dark:text-white text-[10px] font-black uppercase tracking-[0.25em] px-6 py-2.5 shadow-xl">
              Explore Style
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="mt-3 space-y-0.5 px-0.5">
          <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            {category}
          </span>
          <h3 className="text-sm font-semibold leading-tight tracking-tight text-foreground">
            {name}
          </h3>
          <p className="text-sm font-medium text-foreground">
            ₹{price.toLocaleString("en-IN")}
          </p>
        </div>
      </motion.article>
    </Link>
  );
}
