import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';
import { SERVICES } from '../data/services';
import { scrollToTarget } from '../utils/scrollNavigation';

export default function Footer({ onQuoteClick }) {
  const scrollToSection = (e, selector) => {
    e.preventDefault();
    scrollToTarget(selector);
  };

  return (
    <footer className="border-t border-[#F6F4EF]/10 bg-[#121210] pt-16 pb-10 text-[#F6F4EF]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-[#F6F4EF]/12 pb-14 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <div className="flex items-baseline gap-2.5">
              <span className="font-sans text-sm font-semibold tracking-[0.22em] text-[#F6F4EF] uppercase">
                {SITE_CONFIG.brandName}
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#9A7B4F] uppercase">
                {SITE_CONFIG.brandSuffix}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F6F4EF]/60">
              Residential &amp; vacation property management, rent collection,
              tenant stewardship, inspections, maintenance, investment advisory,
              and discreet property sales.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#F6F4EF]/18 px-4 py-2 text-xs text-[#F6F4EF] transition-colors hover:border-[#9A7B4F]"
              >
                <Phone className="h-3.5 w-3.5 text-[#9A7B4F]" />
                <span>Call</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F6F4EF]/18 px-4 py-2 text-xs text-[#F6F4EF] transition-colors hover:border-[#4A5849]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#4A5849]" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onQuoteClick()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F6F4EF] px-4 py-2 text-xs font-medium text-[#121210] transition-colors hover:bg-[#EDEAE2]"
              >
                <span>Get Quote</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-[11px] tracking-[0.16em] text-[#9A7B4F] uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F6F4EF]/70">
              <li>
                <a
                  href="#about"
                  onClick={(e) => scrollToSection(e, '#about')}
                  className="transition-colors hover:text-[#F6F4EF]"
                >
                  Philosophy
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => scrollToSection(e, '#services')}
                  className="transition-colors hover:text-[#F6F4EF]"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#offerings"
                  onClick={(e) => scrollToSection(e, '#offerings')}
                  className="transition-colors hover:text-[#F6F4EF]"
                >
                  Offerings
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  onClick={(e) => scrollToSection(e, '#portfolio')}
                  className="transition-colors hover:text-[#F6F4EF]"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => scrollToSection(e, '#faq')}
                  className="transition-colors hover:text-[#F6F4EF]"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* All 10 Services */}
          <div className="lg:col-span-6">
            <h2 className="font-mono text-[11px] tracking-[0.16em] text-[#9A7B4F] uppercase">
              Core Services
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-[#F6F4EF]/70 sm:grid-cols-2">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => onQuoteClick(svc.title)}
                    className="cursor-pointer text-left transition-colors hover:text-[#F6F4EF]"
                  >
                    {svc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#F6F4EF]/45 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.fullBrandName}. All rights
            reserved.
          </p>
          <p className="font-mono text-[10px] tracking-[0.14em] uppercase">
            {SITE_CONFIG.locationLabel}
          </p>
        </div>
      </div>
    </footer>
  );
}
