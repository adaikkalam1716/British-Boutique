import { MessageCircleMore } from 'lucide-react';
import { storeInfo } from '../data/storeInfo';

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${storeInfo.whatsapp}?text=Hi%20British%20Boutique%2C%20I%20want%20to%20know%20more%20about%20your%20latest%20collection.`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="btn-micro fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-none border border-black bg-black px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white dark:border-white dark:bg-white dark:text-black"
    >
      <MessageCircleMore size={18} /> WhatsApp
    </a>
  );
}
