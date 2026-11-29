import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES, SERVICE_PILLARS } from '../data/services';
import SectionHeader from './ui/SectionHeader';
import { QuotePillButton, WhatsAppPillLink } from './ui/ActionControls';

gsap.registerPlugin(ScrollTrigger);

export default function ServicesSection({ onQuoteClick }) {
  const [activePillar, setActivePillar] = useState('all');
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const sectionRef = useRef(null);

  const visibleServices =
    activePillar === 'all'
      ? SERVICES
      : SERVICES.filter((item) => item.pillarId === activePillar);

  useEffect(() => {
    if (!visibleServices.some((item) => item.id === selectedService.id) && visibleServices.length > 0) {
      setSelectedService(visibleServices[0]);
    }
  }, [activePillar, visibleServices, selectedService.id]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.services-header-reveal', {
        y: 16,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 92%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="scroll-mt-20 border-t border-[#121210]/10 bg-[#EDEAE2]/45 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <SectionHeader
            eyebrow="02 / Capabilities"
            titlePrefix="Ten disciplines,"
            titleAccent="unified"
            titleSuffix="under one roof."
            className="services-header-reveal lg:col-span-7"
          />

          <div className="services-header-reveal lg:col-span-5">
            <p className="text-base leading-relaxed text-[#5E5B53]">
              Select any service to inspect deliverables or request an immediate
              tailored quote for your property or portfolio.
            </p>
          </div>
        </div>

        {/* Pillar Filter Pills */}
        <div
          role="tablist"
          aria-label="Service discipline categories"
          className="mt-9 flex flex-wrap gap-2.5 border-b border-[#121210]/10 pb-7 sm:mt-10 sm:pb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activePillar === 'all'}
            onClick={() => setActivePillar('all')}
            className={`cursor-pointer rounded-full px-4 py-2.5 text-xs font-medium tracking-[0.04em] transition-colors duration-200 sm:px-5 ${
              activePillar === 'all'
                ? 'bg-[#121210] text-[#F6F4EF]'
                : 'border border-[#121210]/15 bg-[#FCFBF8] text-[#5E5B53] hover:border-[#121210]/40 hover:text-[#121210]'
            }`}
          >
            All Services (10)
          </button>
          {SERVICE_PILLARS.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              role="tab"
              aria-selected={activePillar === pillar.id}
              onClick={() => setActivePillar(pillar.id)}
              className={`cursor-pointer rounded-full px-4 py-2.5 text-xs font-medium tracking-[0.04em] transition-colors duration-200 sm:px-5 ${
                activePillar === pillar.id
                  ? 'bg-[#121210] text-[#F6F4EF]'
                  : 'border border-[#121210]/15 bg-[#FCFBF8] text-[#5E5B53] hover:border-[#121210]/40 hover:text-[#121210]'
              }`}
            >
              {pillar.pillarTitle}
            </button>
          ))}
        </div>

        {/* Interactive Split Showcase: Left Index List + Right Sticky Editorial Card */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-14">
          {/* Interactive Service Rows */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#121210]/10 border-b border-[#121210]/10">
              {visibleServices.map((service) => {
                const isSelected = selectedService.id === service.id;
                return (
                  <div key={service.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      onMouseEnter={() => setSelectedService(service)}
                      className={`group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-all duration-200 sm:py-6 ${
                        isSelected ? 'pl-2 sm:pl-4' : 'hover:pl-2'
                      }`}
                      aria-expanded={isSelected}
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={`font-mono text-xs transition-colors duration-200 ${
                            isSelected ? 'text-[#9A7B4F]' : 'text-[#5E5B53]/70'
                          }`}
                        >
                          {service.number}
                        </span>
                        <h3
                          className={`font-display text-2xl tracking-tight transition-colors duration-200 sm:text-3xl ${
                            isSelected
                              ? 'text-[#121210]'
                              : 'text-[#121210]/70 group-hover:text-[#121210]'
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                          isSelected
                            ? 'border-[#121210] bg-[#121210] text-[#F6F4EF]'
                            : 'border-[#121210]/15 text-[#121210]/60 group-hover:border-[#121210] group-hover:text-[#121210]'
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </button>

                    {/* Mobile / Tablet Inline Detail Card when selected */}
                    {isSelected && (
                      <div className="mb-6 rounded-[18px] border border-[#121210]/10 bg-[#FCFBF8] p-4 sm:p-5 lg:hidden">
                        <div className="aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#EDEAE2]">
                          <img
                            src={service.image}
                            alt={service.imageAlt}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-[#5E5B53]">
                          {service.summary}
                        </p>
                        <ul className="mt-4 space-y-2 border-t border-[#121210]/10 pt-4">
                          {service.deliverables.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-xs text-[#121210]/85 sm:text-sm"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A7B4F]" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-5 flex flex-wrap gap-2.5">
                          <QuotePillButton
                            label="Get Quote"
                            onClick={() => onQuoteClick(service.title)}
                            className="px-4 py-2.5"
                          />
                          <WhatsAppPillLink
                            label="WhatsApp"
                            message={`Hello SHADABTECH REAL ESTATE, I would like a quote for ${service.title}.`}
                            className="px-4 py-2.5"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Desktop Sticky Detail Preview Panel */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 rounded-[24px] border border-[#121210]/10 bg-[#FCFBF8] p-7 shadow-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedService.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#EDEAE2]">
                    <img
                      src={selectedService.image}
                      alt={selectedService.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#121210]/80 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#F6F4EF] backdrop-blur-sm uppercase">
                      Service {selectedService.number}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-display text-3xl tracking-tight text-[#121210]">
                      {selectedService.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5E5B53]">
                      {selectedService.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#121210]/10 pt-5">
                      {selectedService.deliverables.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#121210]/85"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7B4F]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <QuotePillButton
                        label="Get Quote for This Service"
                        onClick={() => onQuoteClick(selectedService.title)}
                      />
                      <WhatsAppPillLink
                        label="Ask on WhatsApp"
                        message={`Hello SHADABTECH REAL ESTATE, I am interested in ${selectedService.title}.`}
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
