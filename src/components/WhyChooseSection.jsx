import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS, WHY_CHOOSE_PILLARS } from '../data/portfolio';
import SectionHeader from './ui/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Trigger each card individually near viewport bottom without hiding accessibility tree
      gsap.utils.toArray('.why-card').forEach((card, idx) => {
        gsap.from(card, {
          y: 16,
          duration: 0.55,
          delay: (idx % 4) * 0.05,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 96%',
            once: true,
          },
        });
      });

      gsap.from('.process-step', {
        y: 14,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.process-row',
          start: 'top 94%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="scroll-mt-20 bg-[#121210] py-16 text-[#F6F4EF] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-[#F6F4EF]/14 pb-10 sm:pb-12 lg:grid-cols-12 lg:items-end lg:gap-8">
          <SectionHeader
            eyebrow="04 / Why Shadabtech"
            titlePrefix="Designed to remove friction from"
            titleAccent="property ownership"
            titleSuffix="."
            dark
            className="lg:col-span-7"
          />

          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#F6F4EF]/70">
              Luxury real estate management isn’t louder marketing—it is quiet
              operational reliability, verified financials, and swift care when
              something needs attention.
            </p>
          </div>
        </div>

        {/* 4 Asymmetric Pillar Cards with Motion hover elevation */}
        <div className="why-grid mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {WHY_CHOOSE_PILLARS.map((pillar) => (
            <motion.div
              key={pillar.index}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="why-card group flex flex-col justify-between rounded-[20px] border border-[#F6F4EF]/12 bg-[#1C1B18] p-7 transition-colors duration-300 hover:border-[#9A7B4F]/50 hover:bg-[#22201C]"
            >
              <div>
                <span className="font-mono text-xs tracking-[0.16em] text-[#9A7B4F]">
                  {pillar.index}
                </span>
                <h3 className="mt-5 font-display text-2xl tracking-tight text-[#F6F4EF] sm:text-[1.75rem]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F6F4EF]/68">
                  {pillar.description}
                </p>
              </div>
              <div className="mt-8 h-px w-full bg-gradient-to-r from-[#9A7B4F]/40 to-transparent transition-all duration-300 group-hover:from-[#9A7B4F]" />
            </motion.div>
          ))}
        </div>

        {/* 3-Step Onboarding Cadence */}
        <div className="process-row mt-12 rounded-[24px] border border-[#F6F4EF]/12 bg-[#171614] p-6 sm:mt-16 sm:p-10 lg:p-12">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#9A7B4F] uppercase">
                How We Engage
              </span>
              <h3 className="mt-2 font-display text-3xl tracking-tight text-[#F6F4EF] sm:text-4xl">
                Three calm steps from audit to full stewardship
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="process-step border-t border-[#F6F4EF]/12 pt-6"
              >
                <span className="font-mono text-xs text-[#9A7B4F]">
                  STEP {item.step}
                </span>
                <h4 className="mt-3 font-sans text-base font-semibold tracking-tight text-[#F6F4EF]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#F6F4EF]/65">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
