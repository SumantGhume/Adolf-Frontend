import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Quick Inquiry on WhatsApp"
      className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-navy-900 p-3 text-white shadow-lg shadow-navy-950/30 transition-all hover:-translate-y-0.5 hover:bg-emerald-600 hover:border-emerald-300 sm:bottom-6 sm:right-6 sm:px-4 sm:py-2.5"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white">
        <MessageCircle className="h-3.5 w-3.5" />
      </span>
      <span className="hidden text-xs font-semibold tracking-wide sm:inline">
        WhatsApp Quote
      </span>
    </a>
  );
}
