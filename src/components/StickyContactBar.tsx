import { MessageCircle, Phone } from 'lucide-react';
import { CONTACT, waLink } from '../data/contact';

/** Sticky mobile bottom bar: Call Now + WhatsApp. */
export default function StickyContactBar() {
  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-slate-200 bg-white/95 backdrop-blur px-3 py-2 shadow-[0_-4px_16px_rgba(10,35,80,0.08)]">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={CONTACT.tel}
          className="flex items-center justify-center gap-2 rounded-xl bg-navy px-3 py-3 text-sm font-bold text-white active:scale-[0.99]"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>
        <a
          href={waLink('Hello Bhavna Group, I would like a quote for rubber seals.')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-3 py-3 text-sm font-bold text-white active:scale-[0.99]"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}