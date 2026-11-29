import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection({ onQuoteClick }) {
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-mask-line', {
        yPercent: 100,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 90%',
          once: true,
        },
      });

      gsap.from('.about-stagger', {
        y: 16,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 90%',
          once: true,
        },
      });

      gsap.fromTo(
        mediaRef.current,
        { clipPath: 'inset(8% 0% 8% 0% round 20px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 20px)',
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: mediaRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );

      gsap.to(imgRef.current, {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: mediaRef.current,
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
      id="about"
      ref={sectionRef}
      className="scroll-mt-20 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy Column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="about-stagger mb-6 flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.18em] text-[#9A7B4F] uppercase">
                  01 / Philosophy
                </span>
                <span className="h-px w-12 bg-[#121210]/15" />
              </div>

              <h2 className="font-display text-[clamp(2.5rem,4.8vw,4.5rem)] leading-[0.98] tracking-[-0.025em] text-[#121210]">
                <span className="line-mask">
                  <span className="about-mask-line block">
                    Real estate deserves
                  </span>
                </span>
                <span className="line-mask">
                  <span className="about-mask-line block">
                    <em className="italic text-[#9A7B4F]">disciplined care</em>, not
                  </span>
                </span>
                <span className="line-mask">
                  <span className="about-mask-line block">
                    fragmented oversight.
                  </span>
                </span>
              </h2>

              <p className="about-stagger mt-8 max-w-xl text-base leading-relaxed text-[#5E5B53] sm:text-lg">
                SHADABTECH REAL ESTATE was built for property owners, investors, and
                discerning buyers who want one accountable partner across the entire
                lifecycle of an asset.
              </p>

              <p className="about-stagger mt-5 max-w-xl text-base leading-relaxed text-[#5E5B53]">
                Rather than splitting brokerage, leasing, rent collection, inspections,
                and physical repairs across disconnected vendors, we unify every discipline
                under calm, transparent processes—protecting both daily yield and
                long-term architectural integrity.
              </p>
            </div>

            <div className="about-stagger mt-12 border-t border-[#121210]/10 pt-8">
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
                <div>
                  <p className="font-display text-3xl text-[#121210] sm:text-4xl">10</p>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-[#5E5B53] uppercase">
                    Integrated Services
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl text-[#121210] sm:text-4xl">24/7</p>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-[#5E5B53] uppercase">
                    Maintenance Triage
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <button
                    type="button"
                    onClick={() => onQuoteClick('Property Management')}
                    className="group inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#121210] transition-colors hover:text-[#9A7B4F]"
                  >
                    <span>Book a Consultation</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Asymmetric Portrait Media Column */}
          <div className="lg:col-span-5 lg:col-start-8">
            <div
              ref={mediaRef}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[#EDEAE2]"
            >
              <img
                ref={imgRef}
                src="/images/about-interior.jpg"
                alt="Serene luxury residential living room with honed limestone and natural oak"
                className="h-[112%] w-full object-cover will-change-transform"
                loading="lazy"
              />
            </div>
            <p className="mt-4 font-mono text-[11px] tracking-[0.14em] text-[#5E5B53] uppercase">
              Stewardship calibrated for residential, rental &amp; investment assets
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
