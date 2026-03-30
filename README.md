<div align="center">

# 🖤 GREY

### *GREY NEVER GOES OUT OF FASHION*

A premium collection-based men's fashion website built for **brand storytelling, visual impact, and in-store experience** — not typical eCommerce.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-latest-purple?style=flat-square)](https://www.framer.com/motion)
[![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?style=flat-square)](https://greensock.com/gsap)

</div>

---

## 📸 Screenshots

| Home | Collections |
|---|---|
| ![Home Page](./screenshots/home.png) | ![Collections](./screenshots/collections.png) |

| Collection Detail | Trending |
|---|---|
| ![Collection Detail](./screenshots/collection-detail.png) | ![Trending](./screenshots/trending.png) |

| Store Experience | Collections Grid |
|---|---|
| ![Store](./screenshots/store.png) | ![Collections Grid](./screenshots/collections-grid.png) |

---

## ✨ Features

| Feature | Detail |
|---|---|
| 🎯 **Collection-based** | No product clutter — 4 curated collections with price ranges |
| 🎬 **Premium Animations** | GSAP word-reveal, Framer Motion stagger, clip-path reveals |
| 🌾 **Film Grain** | Subtle CSS noise overlay for cinematic premium feel |
| 🖱️ **Custom Cursor** | Lerp-smoothed ring + instant dot with `mix-blend-difference` |
| 🖼️ **Lightbox Gallery** | Click-to-expand gallery with fade+scale transition & arrows |
| 🌙 **Dark / Light Mode** | System-aware theme with smooth toggle |
| 📱 **Fully Responsive** | Mobile-first layout with full-screen mobile menu |
| ⚡ **Optimised Assets** | WebP images, blur placeholders, lazy loading |
| 🔄 **Marquee Strip** | GSAP infinite scrolling text ticker |
| 🗺️ **Real Store Map** | Exact GREY store coordinates embedded via Google Maps |

---

## 🧥 Collections

| Collection | Price Range | Tagline |
|---|---|---|
| **Casual Shirts** | ₹899 – ₹1,499 | *Smart. Versatile. Timeless.* |
| **Oversized Tees** | ₹699 – ₹999 | *Heavy. Boxy. Essential.* |
| **Streetwear** | ₹999 – ₹1,799 | *Bold. Urban. Unapologetic.* |
| **Footwear** | ₹1,499 – ₹2,999 | *Step Up. Stand Out.* |

---

## 🛠️ Tech Stack

```
Next.js 16 (App Router) · TypeScript · Tailwind CSS v4
Framer Motion · GSAP (ScrollTrigger) · Sharp (image processing)
```

### Project Structure

```
grey/
├── src/
│   ├── app/
│   │   ├── page.tsx                  # Home — brand storytelling
│   │   ├── collections/
│   │   │   ├── page.tsx              # All collections — editorial grid
│   │   │   └── [slug]/page.tsx       # Collection gallery + lightbox
│   │   ├── about/page.tsx
│   │   └── contact/page.tsx          # Store map + WhatsApp CTA
│   ├── components/
│   │   ├── Navbar.tsx                # Transparent → solid on scroll
│   │   ├── CustomCursor.tsx          # Lerp cursor with blend mode
│   │   ├── Footer.tsx
│   │   └── WhatsAppButton.tsx
│   └── data/
│       ├── collections.ts            # Collection definitions + price ranges
│       └── products.ts               # Source product catalogue (images)
├── public/
│   └── images/
│       ├── products/                 # 1024×1024 WebP product images
│       └── store/                    # Store exterior + interior
└── scripts/
    └── process_final_images.mjs     # Sharp-based image processing pipeline
```

---

## 🚀 Getting Started

```bash
git clone git@github.com:badhusha-dev/grey.git
cd grey
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 🏪 Store Details

**GREY Men's Wear — Tirunelveli**

📍 5/2-a3, Ambai Rd, Kulavanigarpuram,  
Palayamkottai, Tirunelveli, Tamil Nadu 627005  

📞 [078712 12646](tel:+917871212646)  
📸 [instagram.com/grey_.store](https://instagram.com/grey_.store)  
🗺️ [View on Google Maps](https://www.google.com/maps/place/Grey/@8.7070937,77.7253583,17z)

**Store Hours:**  
Mon – Sat: 10:00 AM – 9:00 PM  
Sunday: 11:00 AM – 8:00 PM  

> ⚠️ No COD · No Refund · All sales final

---

## 🎨 Design Decisions

- **No "Add to Cart"** — This is a brand marketing site, not a transactional store. Customers visit, explore, then buy in-store or enquire via WhatsApp.
- **Collections, not products** — Inspiration from Zara, H&M, and luxury streetwear brands. Price ranges create aspiration without exposing inventory.
- **Film grain** — A subtle animated CSS SVG filter creates cinematic depth without performance cost.
- **Custom cursor** — Uses `requestAnimationFrame` lerp for butter-smooth ring tracking with `mix-blend-difference` for universal visibility.

---

<div align="center">

**GREY — Tirunelveli · Est. 2025 · Premium Menswear**

</div>
