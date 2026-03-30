"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";

const MAPS_URL =
  "https://www.google.com/maps/place/Grey/@8.7070937,77.7253583,17z/data=!3m1!4b1!4m6!3m5!1s0x3b0413fcbe47e4bf:0x42629edf8ff31a36!8m2!3d8.7070937!4d77.7253583";

const MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3942.909!2d77.7227834!3d8.7070937!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0413fcbe47e4bf%3A0x42629edf8ff31a36!2sGrey!5e0!3m2!1sen!2sin!4v1743365000000!5m2!1sen!2sin";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">

      {/* ── Header ── */}
      <div className="pt-32 pb-16 bg-foreground text-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-4">
              Find Us
            </span>
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">
              Contact
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">

          {/* ── Store Info ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-10"
          >
            <div>
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground mb-8">
                Store Information
              </h2>

              <div className="space-y-8">
                {/* Address */}
                <div className="flex gap-5 items-start">
                  <MapPin size={20} className="text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-2">Address</p>
                    <p className="text-muted-foreground leading-relaxed">
                      5/2-a3, Ambai Rd, Kulavanigarpuram,<br />
                      Palayamkottai, Tirunelveli,<br />
                      Tamil Nadu 627005
                    </p>
                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 mt-3 text-[10px] font-black uppercase tracking-widest border-b border-foreground pb-0.5 hover:text-muted-foreground transition-colors group"
                    >
                      Get Directions <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-5 items-start">
                  <Phone size={20} className="text-muted-foreground shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-2">Phone</p>
                    <a
                      href="tel:+917871212646"
                      className="text-muted-foreground hover:text-foreground transition-colors link-hover"
                    >
                      078712 12646
                    </a>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex gap-5 items-start">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground shrink-0 mt-0.5">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-2">Instagram</p>
                    <a
                      href="https://instagram.com/grey_.store"
                      target="_blank"
                      rel="noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors link-hover"
                    >
                      @grey_.store
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-5 items-start">
                  <Clock size={20} className="text-muted-foreground shrink-0 mt-0.5" />
                  <div className="w-full">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-4">Store Hours</p>
                    <div className="space-y-2">
                      {[
                        ["Mon – Sat", "10:00 AM – 9:00 PM"],
                        ["Sunday", "11:00 AM – 8:00 PM"],
                      ].map(([day, time]) => (
                        <div key={day} className="flex justify-between text-sm border-b border-border pb-2">
                          <span className="text-muted-foreground">{day}</span>
                          <span className="font-medium">{time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Policy Note */}
            <div className="border border-border p-5 bg-accent/30">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-3 text-muted-foreground">
                Store Policy
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We do <strong className="text-foreground">not offer Cash on Delivery (COD)</strong> or
                accept returns. All sales are final. Please visit our store in person to see and
                try products before purchasing.
              </p>
            </div>
          </motion.div>

          {/* ── Map + WhatsApp ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">
              Find Us on the Map
            </h2>

            {/* Map Embed — exact GREY store location */}
            <div className="w-full h-80 overflow-hidden border border-border">
              <iframe
                src={MAPS_EMBED}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="GREY Men's Store Location — Palayamkottai, Tirunelveli"
                className="hover:grayscale-0 transition-all duration-500 grayscale-[60%]"
              />
            </div>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-foreground text-background text-xs font-black uppercase tracking-[0.2em] h-13 hover:opacity-90 transition-opacity group"
              style={{ height: "52px" }}
            >
              Open in Google Maps <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </a>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/917871212646"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 w-full border border-foreground text-foreground text-xs font-black uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-all duration-300 group"
              style={{ height: "52px" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
