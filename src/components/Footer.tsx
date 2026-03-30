import Link from "next/link";
import { MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 px-6 mt-20">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter uppercase">GREY</h2>
          <p className="text-muted text-sm max-w-xs">
            Crafted for style. Built for confidence. Minimalist streetwear for the modern individual.
          </p>
          <div className="pt-2 text-sm font-bold uppercase tracking-widest text-[#FFF]">
            No COD | No Refund
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Shop</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/shop" className="hover:text-background transition-colors">Oversized Tees</Link></li>
            <li><Link href="/shop" className="hover:text-background transition-colors">Casual Shirts</Link></li>
            <li><Link href="/shop" className="hover:text-background transition-colors">Streetwear Hoodie</Link></li>
            <li><Link href="/shop" className="hover:text-background transition-colors">Sneakers</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Support</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/contact" className="hover:text-background transition-colors">Contact Us</Link></li>
            <li><Link href="/about" className="hover:text-background transition-colors">About Us</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Connect</h3>
          <div className="flex gap-4 mb-4">
            <a href="https://instagram.com/grey_.store" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-background transition-colors" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
          </div>
          <div className="space-y-3 text-sm text-gray-400">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 flex-shrink-0" />
              <span>5/2-a3, Ambai Rd, Kulavanigarpuram,<br/>Palayamkottai, Tirunelveli,<br/>Tamil Nadu 627005</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="flex-shrink-0" />
              <span>078712 12646</span>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto mt-16 pt-8 border-t border-gray-800 text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
        <p>&copy; {new Date().getFullYear()} GREY Studios. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <Link href="/privacy" className="hover:text-gray-300">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-gray-300">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
