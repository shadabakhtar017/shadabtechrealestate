import { ShieldCheck, KeyRound, LineChart, Wrench } from 'lucide-react';

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    label: 'Accountable Stewardship',
    detail: 'Photographic inspections & itemized ledgers',
  },
  {
    icon: KeyRound,
    label: 'Vetted Tenancy & Sales',
    detail: 'Multi-point screening & discreet transactions',
  },
  {
    icon: LineChart,
    label: 'Consistent Rent Flow',
    detail: 'Automated collection & yield oversight',
  },
  {
    icon: Wrench,
    label: 'Rapid Preservation',
    detail: '24/7 dispatch with vetted specialist trades',
  },
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Operational Standards"
      className="border-y border-[#121210]/10 bg-[#FCFBF8]/60 py-8 sm:py-10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <h2 className="sr-only">Operational Standards</h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {TRUST_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="trust-item flex items-start gap-4 border-l border-[#121210]/10 pl-4 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-4 lg:first:border-l-0 lg:first:pl-0"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#121210]/10 bg-[#F6F4EF]">
                  <Icon className="h-4 w-4 text-[#9A7B4F]" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-semibold tracking-tight text-[#121210]">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5E5B53]">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
