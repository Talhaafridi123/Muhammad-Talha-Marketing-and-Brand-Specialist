import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { HERO_METRICS, PORTFOLIO_ASSETS } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative bg-[#03040A] text-white pt-24 pb-14 lg:pt-28 lg:pb-20 overflow-hidden"
    >
      {/* Subtle ambient purple radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[1100px] h-[540px] glow-purple-soft"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Split Hero Grid */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Clear editorial proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wide text-[#C040F0] mb-4">
              Brand · Social Media · Digital Marketing · Outbound Systems
            </p>

            <h1 className="font-display text-[clamp(2.4rem,4.6vw,4.15rem)] font-bold leading-[1.06] tracking-tight text-balance">
              Complete Client{' '}
              <span className="font-accent font-semibold text-signature-gradient pr-1">
                Acquisition
              </span>{' '}
              Systems That Turn Attention Into Revenue
            </h1>

            <p className="mt-6 text-base sm:text-[17px] leading-relaxed text-white/72 max-w-xl">
              From sharp offer positioning and viral short-form scripts to high-converting
              funnels, paid ads, cold email infrastructure, and AI automation—built as one
              unified growth engine.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-signature-gradient rounded-lg hover:brightness-110 active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Book Strategy Call
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href="#offers"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white/85 border border-white/15 rounded-lg hover:bg-white/5 hover:border-[#C040F0]/50 transition-all duration-150 whitespace-nowrap shrink-0"
              >
                Explore Case Studies
                <ArrowDownRight className="w-4 h-4 text-[#C040F0]" />
              </a>
            </div>
          </div>

          {/* Right column: Focal visual artwork at matching height */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-white/10 bg-[#0B0D17] min-h-[300px] lg:min-h-[430px]">
            <img
              src={PORTFOLIO_ASSETS.hero}
              alt="Sculpted translucent glass waves illuminated by electric purple and magenta rim lighting on deep black obsidian"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#03040A]/85 via-[#03040A]/15 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs text-white/65">Full-Funnel Architecture</p>
                <p className="font-display text-lg sm:text-xl font-semibold text-white mt-0.5">
                  Offer → Content → Funnel → Ads → Outbound
                </p>
              </div>
              <span className="font-mono-num text-xs text-[#C040F0] whitespace-nowrap shrink-0">
                2026 Portfolio
              </span>
            </div>
          </div>
        </div>

        {/* Full-width 4-column KPI strip below hero split */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO_METRICS.map((item) => (
            <div key={item.label}>
              <p className="font-mono-num text-3xl sm:text-[34px] font-semibold tracking-tight text-white">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-medium text-white/90">{item.label}</p>
              <p className="mt-0.5 text-xs text-white/55">{item.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
