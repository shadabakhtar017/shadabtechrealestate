import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';
import { scrollToTarget } from '../utils/scrollNavigation';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onQuoteClick }) {
  const sectionRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-eyebrow', {
        y: 18,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          '.hero-line-inner',
          {
            yPercent: 110,
            opacity: 0,
            duration: 1.05,
            stagger: 0.12,
          },
          '-=0.4'
        )
        .from(
          '.hero-stagger',
          {
            y: 22,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
          },
          '-=0.65'
        )
        .fromTo(
          imageWrapRef.current,
          {
            clipPath: 'inset(14% 6% 14% 6% round 24px)',
            opacity: 0.35,
          },
          {
            clipPath: 'inset(0% 0% 0% 0% round 20px)',
            opacity: 1,
            duration: 1.35,
            ease: 'power4.out',
          },
          '-=0.95'
        );

      // Subtle scroll parallax on the hero architectural frame
      gsap.to(imageRef.current, {
        yPercent: 5,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: imageWrapRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Meta Row */}
        <div className="hero-eyebrow mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#121210]/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2 w-2 rounded-full bg-[#9A7B4F]" />
            <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#5E5B53] uppercase">
              {SITE_CONFIG.fullBrandName}
            </span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.16em] text-[#5E5B53] uppercase">
            Property Management · Investment · Sales
          </span>
        </div>

        {/* Asymmetric Headline + Subtext Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[clamp(3.15rem,7.2vw,6.75rem)] leading-[0.94] tracking-[-0.03em] text-[#121210]">
              <span className="line-mask">
                <span className="hero-line-inner block">Quiet precision in</span>
              </span>
              <span className="line-mask">
                <span className="hero-line-inner block">
                  property <em className="italic text-[#9A7B4F]">stewardship</em>
                </span>
              </span>
              <span className="line-mask">
                <span className="hero-line-inner block">&amp; modern real estate.</span>
              </span>
            </h1>
          </div>

          <div className="flex flex-col justify-between gap-7 lg:col-span-4 lg:pb-2">
            <p className="hero-stagger text-base leading-relaxed text-[#5E5B53] sm:text-[17px]">
              From residential and vacation property management to rent collection,
              inspections, repairs, and discreet property sales—built for owners and
              buyers who expect effortless execution.
            </p>

            {/* Primary CTA Cluster: Get Quote / WhatsApp / Call */}
            <div className="hero-stagger flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                onClick={() => onQuoteClick()}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#121210] px-6 py-3.5 text-sm font-medium text-[#F6F4EF] transition-colors duration-300 hover:bg-[#2A2824] hover:shadow-lg hover:shadow-[#121210]/10"
              >
                <span>Get Quote</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.button>

              <motion.a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="group inline-flex items-center gap-2 rounded-full border border-[#121210]/18 bg-[#FCFBF8] px-5 py-3.5 text-sm font-medium text-[#121210] transition-colors duration-300 hover:border-[#4A5849]"
              >
                <MessageCircle className="h-4 w-4 text-[#4A5849]" />
                <span>WhatsApp</span>
              </motion.a>

              <motion.a
                href={SITE_CONFIG.phoneHref}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#121210]/18 bg-transparent px-5 py-3.5 text-sm font-medium text-[#121210] transition-colors duration-300 hover:border-[#121210]/50 hover:bg-[#FCFBF8]"
              >
                <Phone className="h-4 w-4 text-[#9A7B4F]" />
                <span>Call</span>
              </motion.a>
            </div>
          </div>
        </div>

        {/* Hero Architectural Image Frame with Clip-Path Reveal & Parallax */}
        <div className="mt-12 lg:mt-16">
          <div
            ref={imageWrapRef}
            className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#EDEAE2] sm:aspect-[16/9] lg:aspect-[21/10]"
          >
            <img
              ref={imageRef}
              src="/images/hero-villa.jpg"
              alt="Minimalist luxury limestone residence with reflecting pool at golden hour"
              className="h-[112%] w-full -translate-y-[6%] object-cover will-change-transform"
              loading="eager"
              fetchPriority="high"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121210]/45 via-transparent to-transparent" />

            {/* Architectural Overlay Caption Bar */}
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 text-[#F6F4EF] sm:p-8">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#F6F4EF]/75 uppercase">
                  Full-Lifecycle Representation
                </p>
                <p className="mt-1 font-display text-2xl tracking-tight sm:text-3xl">
                  Acquire. Manage. Preserve.
                </p>
              </div>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#services');
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#F6F4EF]/30 bg-[#121210]/40 px-4 py-2 text-xs font-medium text-[#F6F4EF] backdrop-blur-md transition-colors hover:bg-[#121210]/70"
              >
                <span>Explore 10 Core Services</span>
                <ArrowDownRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
