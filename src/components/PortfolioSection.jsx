import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, MessageCircle, X } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/portfolio';
import { getWhatsAppUrl } from '../config/siteConfig';

const CATEGORIES = ['All', 'Residential', 'Vacation', 'Investment'];

export default function PortfolioSection({ onQuoteClick }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeItem, setActiveItem] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    if (activeItem) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeItem]);

  return (
    <section
      id="portfolio"
      className="py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header & Category Filter */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#121210]/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="portfolio-header-reveal mb-5 flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.18em] text-[#9A7B4F] uppercase">
                05 / Portfolio &amp; Mandates
              </span>
              <span className="h-px w-12 bg-[#121210]/15" />
            </div>
            <h2 className="portfolio-header-reveal font-display text-[clamp(2.5rem,4.8vw,4.5rem)] leading-[0.98] tracking-[-0.03em] text-[#121210]">
              Curated mandates across{' '}
              <em className="italic text-[#9A7B4F]">residential, vacation</em> &amp;
              investment spaces.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Portfolio categories"
            className="portfolio-header-reveal flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                role="tab"
                aria-selected={activeCategory === category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-xs font-medium tracking-[0.04em] transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-[#121210] text-[#F6F4EF]'
                    : 'border border-[#121210]/15 bg-[#FCFBF8] text-[#5E5B53] hover:border-[#121210]/40 hover:text-[#121210]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-10">
          {filteredItems.map((item) => (
            <motion.article
              key={item.id}
              layout
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              onClick={() => setActiveItem(item)}
              className="group cursor-pointer rounded-[22px] border border-[#121210]/10 bg-[#FCFBF8] p-4 transition-colors duration-300 hover:border-[#121210]/25 hover:shadow-xl hover:shadow-[#121210]/5 sm:p-5"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[16px] bg-[#EDEAE2]">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span className="rounded-full bg-[#FCFBF8]/90 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.14em] text-[#121210] backdrop-blur-sm uppercase">
                    {item.category}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-start justify-between gap-4 px-1 pb-2">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.12em] text-[#9A7B4F] uppercase">
                    {item.scope}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl tracking-tight text-[#121210] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5E5B53]">
                    {item.summary}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#121210]/15 text-[#121210] transition-all duration-300 group-hover:border-[#121210] group-hover:bg-[#121210] group-hover:text-[#F6F4EF]"
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Mandate Detail Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#121210]/70 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-mandate-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] bg-[#FCFBF8] p-5 text-[#121210] shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close mandate details"
                className="absolute top-5 right-5 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#121210]/15 bg-[#FCFBF8] text-[#121210] transition-colors hover:bg-[#121210] hover:text-[#F6F4EF]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#EDEAE2]">
                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#EDEAE2] px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#121210] uppercase">
                    {activeItem.category}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.12em] text-[#9A7B4F] uppercase">
                    {activeItem.metric}
                  </span>
                </div>

                <h3
                  id="modal-mandate-title"
                  className="mt-3 font-display text-3xl tracking-tight text-[#121210] sm:text-4xl"
                >
                  {activeItem.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5E5B53] sm:text-base">
                  {activeItem.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#121210]/10 pt-5">
                  {activeItem.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-[#121210]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7B4F]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveItem(null);
                      onQuoteClick('Property Management');
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#121210] px-5 py-3 text-xs font-medium text-[#F6F4EF] transition-colors hover:bg-[#2A2824]"
                  >
                    <span>Request Similar Management</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={getWhatsAppUrl(
                      `Hello SHADABTECH REAL ESTATE, I would like to discuss a property mandate similar to ${activeItem.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#121210]/18 px-5 py-3 text-xs font-medium text-[#121210] transition-colors hover:border-[#4A5849]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#4A5849]" />
                    <span>Discuss on WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
