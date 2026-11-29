import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';
import { scrollToTarget } from '../utils/scrollNavigation';

const NAV_LINKS = [
  { label: 'Philosophy', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Offerings', href: '#offerings' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar({ onQuoteClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuToggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      const handleEsc = (e) => {
        if (e.key === 'Escape') {
          setMobileOpen(false);
          menuToggleRef.current?.focus();
        }
      };
      window.addEventListener('keydown', handleEsc);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleEsc);
      };
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToTarget(href, href === '#top' ? 0 : -76);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          mobileOpen
            ? 'border-b border-[#F6F4EF]/12 bg-[#121210] py-4'
            : scrolled
            ? 'border-b border-[#121210]/10 bg-[#F6F4EF]/90 py-3.5 backdrop-blur-md'
            : 'bg-transparent py-5 lg:py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, '#top')}
            className="group flex items-baseline gap-2.5 focus-visible:outline-none"
            aria-label={SITE_CONFIG.fullBrandName}
          >
            <span
              className={`font-sans text-sm font-semibold tracking-[0.22em] uppercase transition-colors duration-300 ${
                mobileOpen ? 'text-[#F6F4EF]' : 'text-[#121210]'
              }`}
            >
              {SITE_CONFIG.brandName}
            </span>
            <span
              className={`hidden font-mono text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 sm:inline-block ${
                mobileOpen ? 'text-[#9A7B4F]' : 'text-[#5E5B53]'
              }`}
            >
              {SITE_CONFIG.brandSuffix}
            </span>
          </a>

          {/* Desktop Center Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="relative text-[13px] font-medium tracking-[0.02em] text-[#121210]/75 transition-colors duration-300 hover:text-[#121210]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Action Cluster */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#121210]/15 bg-[#FCFBF8]/60 px-3.5 py-2 text-xs font-medium text-[#121210] transition-all duration-300 hover:border-[#121210]/40 hover:bg-[#FCFBF8]"
              aria-label={`Call ${SITE_CONFIG.phoneDisplay}`}
            >
              <Phone className="h-3.5 w-3.5 text-[#9A7B4F]" />
              <span>Call</span>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#121210]/15 bg-[#FCFBF8]/60 px-3.5 py-2 text-xs font-medium text-[#121210] transition-all duration-300 hover:border-[#4A5849]/50 hover:bg-[#FCFBF8]"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#4A5849]" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => onQuoteClick()}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#121210] px-5 py-2.5 text-xs font-medium tracking-[0.04em] text-[#F6F4EF] transition-all duration-300 hover:bg-[#2A2824]"
            >
              <span>Get Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            {!mobileOpen && (
              <button
                type="button"
                onClick={() => onQuoteClick()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#121210] px-4 py-2 text-xs font-medium text-[#F6F4EF]"
              >
                <span>Get Quote</span>
              </button>
            )}
            <button
              ref={menuToggleRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                mobileOpen
                  ? 'border-[#F6F4EF]/20 bg-[#1C1B18] text-[#F6F4EF]'
                  : 'border-[#121210]/15 bg-[#FCFBF8] text-[#121210]'
              }`}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#121210] px-6 pt-24 pb-10 text-[#F6F4EF] lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="flex items-baseline justify-between border-b border-[#F6F4EF]/12 py-4 font-display text-4xl tracking-tight text-[#F6F4EF]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[#9A7B4F]">0{idx + 1}</span>
                </a>
              ))}
            </nav>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#F6F4EF]/20 px-4 py-3.5 text-sm font-medium text-[#F6F4EF]"
                >
                  <Phone className="h-4 w-4 text-[#9A7B4F]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-[#F6F4EF]/20 px-4 py-3.5 text-sm font-medium text-[#F6F4EF]"
                >
                  <MessageCircle className="h-4 w-4 text-[#9A7B4F]" />
                  <span>WhatsApp</span>
                </a>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onQuoteClick();
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F6F4EF] px-6 py-4 text-sm font-semibold text-[#121210]"
              >
                <span>Request a Custom Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
