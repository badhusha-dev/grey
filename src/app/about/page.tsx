"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 container mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto text-center"
      >
        <span className="text-sm font-bold tracking-widest uppercase text-muted-foreground block mb-4">Our Story</span>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter uppercase mb-6">Born from the streets. Refined for the modern individual.</h1>
      </motion.div>

      <div className="my-16 grid grid-cols-1 md:grid-cols-2 gap-8 h-[600px]">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="relative aspect-square md:aspect-auto"
        >
          <Image src="/images/hero.png" alt="Brand aesthetics" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700" />
        </motion.div>
        <div className="flex flex-col justify-center space-y-6">
          <p className="text-xl text-muted-foreground leading-relaxed">
            GREY was founded on the belief that clothing should not be loud to make a statement. 
            We focus on minimalist silhouettes, premium materials, and structured fits that empower confidence.
          </p>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Every piece is designed with extreme attention to proportion, creating a seamless fusion between 
            everyday streetwear and smart casual elegance. We do not chase trends. We build the foundation of 
            your wardrobe.
          </p>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mt-32 max-w-2xl mx-auto"
      >
        <h2 className="text-3xl font-bold uppercase tracking-widest mb-4">Our Values</h2>
        <div className="space-y-8 mt-12">
          <div>
            <h3 className="text-xl font-bold uppercase tracking-widest text-foreground">Premium Materials</h3>
            <p className="text-muted-foreground mt-2">Sourced globally to ensure durability and comfort.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold uppercase tracking-widest text-foreground">Minimal Aesthetic</h3>
            <p className="text-muted-foreground mt-2">Less noise, more style. Stripped back to what matters.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold uppercase tracking-widest text-foreground">Ethical Production</h3>
            <p className="text-muted-foreground mt-2">Manufactured responsibly with fair labor practices.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
