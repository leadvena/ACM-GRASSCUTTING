import { Phone } from 'lucide-react';

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/447836658695"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      {/* Assuming standard phone icon to represent WhatsApp as we don't have the exact icon easily without external, though requested 'WhatsApp floating button... phone icon' */}
      <Phone className="w-8 h-8 fill-white group-hover:rotate-12 transition-transform" />
    </a>
  );
}
