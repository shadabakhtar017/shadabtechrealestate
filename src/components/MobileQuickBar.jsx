import { useEffect, useState } from 'react';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

export default function MobileQuickBar({ onQuoteClick }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const pastHero = window.scrollY > 420;
      const enquiryEl = document.querySelector('#enquiry');
      let nearEnquiry = false;
      if (enquiryEl) {
        const rect = enquiryEl.getBoundingClientRect();
        nearEnquiry = rect.top < window.innerHeight - 80;
      }
      setVisible(pastHero && !nearEnquiry);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed inset-x-4 bottom-4 z-30 flex items-center justify-between gap-2 rounded-full border border-[#121210]/15 bg-[#FCFBF8]/95 p-1.5 shadow-lg shadow-[#121210]/10 backdrop-blur-md lg:hidden"
    >
      <a
        href={SITE_CONFIG.phoneHref}
        className="flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-medium text-[#121210]"
        aria-label={`Call ${SITE_CONFIG.phoneDisplay}`}
      >
        <Phone className="h-3.5 w-3.5 text-[#9A7B4F]" />
        <span>Call</span>
      </a>

      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-medium text-[#121210]"
        aria-label="Message on WhatsApp"
      >
        <MessageCircle className="h-3.5 w-3.5 text-[#4A5849]" />
        <span>WhatsApp</span>
      </a>

      <button
        type="button"
        onClick={() => onQuoteClick()}
        className="flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-full bg-[#121210] py-2.5 text-xs font-medium text-[#F6F4EF]"
      >
        <span>Quote</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
