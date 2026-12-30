import { ArrowUpRight } from 'lucide-react';
import { OFFER_PILLARS, PORTFOLIO_ASSETS, type LightboxItem } from '../data/portfolioData';

interface BrandOfferSectionProps {
  onSelectCase: (item: LightboxItem) => void;
}

export default function BrandOfferSection({ onSelectCase }: BrandOfferSectionProps) {
  return (
    <section id="offers" className="relative bg-[#F6F4FA] text-[#0A0912] py-20 lg:py-28 overflow-hidden">
      {/* Diagonal signature purple-magenta ribbon accent echoing screenshot slide 09 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] w-[520px] h-[640px] rotate-12 opacity-20 bg-signature-gradient rounded-[80px] blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#7000C8] mb-2">
              01 · Offers & Personal Brand
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-balance">
              Offer{' '}
              <span className="font-accent font-semibold text-signature-gradient-light">
                Creation
              </span>{' '}
              & LinkedIn Demand-Gen
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#0A0912]/72 max-w-md">
            I shape offers that are clear, easy to understand, and built to convert. From
            competitor positioning to LinkedIn banners and featured assets, every line earns trust.
          </p>
        </div>

        {/* Hero Offer Visual Split */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch mb-12">
          {/* Dark Value Map Card (echoing slide 09 center card) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#03040A] text-white p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -bottom-16 w-72 h-72 rounded-full bg-[#7000C8]/35 blur-3xl"
            />
            <div className="relative flex flex-wrap items-center justify-between gap-4 text-xs font-mono-num text-[#C040F0]">
              <span>100+ Qualified Leads</span>
              <span>3–5 Clients / Month</span>
            </div>

            <div className="relative my-8">
              <p className="text-xs text-white/55 mb-2">Core Positioning Statement</p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug text-balance">
                We partner with B2B companies to scale their{' '}
                <span className="text-signature-gradient">client acquisition systems</span>{' '}
                without relying on unpredictable referrals.
              </h3>
            </div>

            <div className="relative pt-6 border-t border-white/10 grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="font-mono-num text-lg font-semibold text-white">30+</p>
                <p className="text-xs text-white/60">Appointments / mo</p>
              </div>
              <div>
                <p className="font-mono-num text-lg font-semibold text-white">80+</p>
                <p className="text-xs text-white/60">Agencies served</p>
              </div>
              <div>
                <p className="font-mono-num text-lg font-semibold text-white">$700K+</p>
                <p className="text-xs text-white/60">Attributed revenue</p>
              </div>
            </div>
          </div>

          {/* Mobile Offer Showcase Photo */}
          <div className="lg:col-span-5 rounded-2xl overflow-hidden bg-[#03040A] relative min-h-[280px]">
            <img
              src={PORTFOLIO_ASSETS.offerPhone}
              alt="Matte black flagship smartphone illuminated with violet and magenta rim light"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#03040A]/85 via-transparent to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="text-xs text-[#C040F0] font-medium">Mobile-First VSL & Offer Card</p>
              <p className="font-display text-lg font-semibold mt-0.5">
                Clear value proposition built for vertical feeds
              </p>
            </div>
          </div>
        </div>

        {/* LinkedIn Banners & Positioning Grid (clickable -> Lightbox) */}
        <div className="grid md:grid-cols-2 gap-6">
          {OFFER_PILLARS.map((pillar, idx) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() =>
                onSelectCase({
                  id: pillar.id,
                  category: pillar.category,
                  title: pillar.title,
                  subtitle: pillar.subtitle,
                  metric: pillar.metric,
                  description: pillar.summary,
                  highlights: pillar.highlights,
                })
              }
              className={`group text-left rounded-2xl p-6 sm:p-7 border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                idx === 0 || idx === 3
                  ? 'bg-[#03040A] text-white border-white/10 hover:border-[#C040F0]/60'
                  : 'bg-white text-[#0A0912] border-[#0A0912]/10 hover:border-[#7000C8]/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`text-xs font-medium ${
                      idx === 0 || idx === 3 ? 'text-[#C040F0]' : 'text-[#7000C8]'
                    }`}
                  >
                    {pillar.category} · {pillar.metric}
                  </span>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      idx === 0 || idx === 3 ? 'text-white/60 group-hover:text-[#C040F0]' : 'text-[#0A0912]/50 group-hover:text-[#7000C8]'
                    }`}
                  />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold mt-3 leading-snug">
                  {pillar.title}
                </h3>
                <p
                  className={`text-sm mt-2 leading-relaxed ${
                    idx === 0 || idx === 3 ? 'text-white/70' : 'text-[#0A0912]/70'
                  }`}
                >
                  {pillar.summary}
                </p>
              </div>
              <p
                className={`mt-5 pt-4 border-t text-xs font-medium ${
                  idx === 0 || idx === 3
                    ? 'border-white/10 text-white/55'
                    : 'border-[#0A0912]/10 text-[#0A0912]/55'
                }`}
              >
                {pillar.subtitle}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
