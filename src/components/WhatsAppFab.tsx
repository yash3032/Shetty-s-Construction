import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/business';

export function WhatsAppFab() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Shetty's Construction on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center gap-2 h-12 w-12 sm:w-auto sm:px-4 rounded-full bg-[#15803d] text-white shadow-lg hover:bg-[#166534] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
