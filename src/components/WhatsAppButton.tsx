import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a 
      href="https://wa.me/917871212646" 
      target="_blank" 
      rel="noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center animate-bounce duration-[2000ms]"
      aria-label="Order on WhatsApp"
    >
      <MessageCircle size={24} />
    </a>
  );
}
