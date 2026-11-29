import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const OFFERINGS = [
  {
    index: '01',
    eyebrow: 'Residential & Rental Estates',
    title: 'Seamless residential & rental stewardship',
    description:
      'Designed for private homeowners and portfolio landlords seeking dependable occupancy. We manage marketing, applicant vetting, lease execution, automated rent collection, and respectful tenant relations.',
    bullets: [
      'Residential Property Management & Rental Property Management',
      'Tenant Management & Automated Rent Collection',
      'Predictable monthly owner disbursements',
    ],
    image: '/images/portfolio-courtyard.jpg',
    alt: 'Minimalist residential courtyard with cedar soffits and calm water basin',
    serviceTarget: 'Residential Property Management',
  },
  {
    index: '02',
    eyebrow: 'Vacation & Hospitality Assets',
    title: 'Turnkey vacation properties curated to hotel standards',
    description:
      'Second homes and coastal or urban retreats require meticulous calendar orchestration. We handle seasonal pricing, concierge guest readiness, linen resets, and post-stay condition verification.',
    bullets: [
      'Dynamic seasonal pricing & calendar management',
      'Guest screening & white-glove arrival coordination',
      'Post-checkout inspections & preventative upkeep',
    ],
    image: '/images/vacation-retreat.jpg',
    alt: 'Modern luxury vacation estate terrace overlooking dusk coastal horizon',
    serviceTarget: 'Vacation Properties',
  },
  {
    index: '03',
    eyebrow: 'Inspections, Repairs & Sales',
    title: 'Physical preservation & strategic property sales',
    description:
      'Long-term asset value is won in the details. Our scheduled photographic inspections and vetted repair teams preserve architectural finishes—positioning your property at peak value whenever you choose to buy or sell.',
    bullets: [
      'Detailed Property Inspections & Repairs and Maintenance',
      'Property Investment Management & yield forecasting',
      'Discreet Property Sales & acquisition representation',
    ],
    image: '/images/inspection-detail.jpg',
    alt: 'Honed travertine staircase and architectural timber wall bathed in morning light',
    serviceTarget: 'Property Sales',
  },
];

export default function FeaturedOfferings({ onQuoteClick }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.offerings-mask-line', {
        yPercent: 100,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 92%',
          once: true,
        },
      });

      const rows = gsap.utils.toArray('.offering-row');
      rows.forEach((row) => {
        const media = row.querySelector('.offering-media');
        const img = row.querySelector('.offering-img');
        const copy = row.querySelector('.offering-copy');

        if (media) {
          gsap.fromTo(
            media,
            { clipPath: 'inset(7% 0% 7% 0% round 20px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 20px)',
              duration: 1.0,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 92%',
                once: true,
              },
            }
          );
        }

        if (img) {
          gsap.to(img, {
            yPercent: -5,
            ease: 'none',
            scrollTrigger: {
              trigger: row,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        }

        if (copy) {
          gsap.from(copy.children, {
            y: 16,
            duration: 0.65,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: copy,
              start: 'top 94%',
              once: true,
            },
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="offerings"
      ref={containerRef}
      className="scroll-mt-20 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-3xl sm:mb-16">
          <div className="mb-5 flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.18em] text-[#9A7B4F] uppercase">
              03 / Featured Offerings
            </span>
            <span className="h-px w-12 bg-[#121210]/15" />
          </div>
          <h2 className="font-display text-[clamp(2.5rem,4.8vw,4.5rem)] leading-[0.98] tracking-[-0.03em] text-[#121210]">
            <span className="line-mask">
              <span className="offerings-mask-line block">
                Built around how real estate
              </span>
            </span>
            <span className="line-mask">
              <span className="offerings-mask-line block">
                is actually{' '}
                <em className="italic text-[#9A7B4F]">held &amp; operated</em>.
              </span>
            </span>
          </h2>
        </div>

        <div className="space-y-16 sm:space-y-20 lg:space-y-24">
          {OFFERINGS.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={item.index}
                className="offering-row grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                {/* Media Column */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="offering-media relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#EDEAE2]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="offering-img h-[108%] w-full object-cover will-change-transform"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Copy Column */}
                <div
                  className={`offering-copy lg:col-span-5 ${
                    isReversed
                      ? 'lg:order-1 lg:col-start-1'
                      : 'lg:order-2 lg:col-start-8'
                  }`}
                >
                  <span className="font-mono text-xs tracking-[0.16em] text-[#9A7B4F] uppercase">
                    {item.index} · {item.eyebrow}
                  </span>
                  <h3 className="mt-4 font-display text-3xl leading-[1.06] tracking-tight text-[#121210] sm:text-4xl lg:text-[2.75rem]">
                    {item.title}
                  </h3>
                  <p className="mt-5 text-base leading-relaxed text-[#5E5B53]">
                    {item.description}
                  </p>

                  <ul className="mt-7 space-y-2.5 border-t border-[#121210]/10 pt-6">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-3 text-sm font-medium text-[#121210]/85"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#9A7B4F]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => onQuoteClick(item.serviceTarget)}
                      className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#121210]/20 bg-[#FCFBF8] px-6 py-3 text-xs font-medium tracking-[0.04em] text-[#121210] transition-all duration-300 hover:border-[#121210] hover:bg-[#121210] hover:text-[#F6F4EF]"
                    >
                      <span>Inquire About {item.serviceTarget}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
