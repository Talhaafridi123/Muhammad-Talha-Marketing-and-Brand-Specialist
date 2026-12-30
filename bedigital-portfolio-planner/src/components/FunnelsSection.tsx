import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  LANDING_PAGES,
  FUNNEL_STEPS,
  FUNNEL_PRINCIPLES,
  type LightboxItem,
} from '../data/portfolioData';

interface FunnelsSectionProps {
  onSelectCase: (item: LightboxItem) => void;
}

export default function FunnelsSection({ onSelectCase }: FunnelsSectionProps) {
  const [selectedLandingId, setSelectedLandingId] = useState(LANDING_PAGES[1].id);
  const [activeFunnelStep, setActiveFunnelStep] = useState(0);
  const [activePrinciple, setActivePrinciple] = useState(FUNNEL_PRINCIPLES[0].id);

  const selectedLanding =
    LANDING_PAGES.find((lp) => lp.id === selectedLandingId) ?? LANDING_PAGES[0];
  const currentStep = FUNNEL_STEPS[activeFunnelStep];
  const currentPrinciple =
    FUNNEL_PRINCIPLES.find((p) => p.id === activePrinciple) ?? FUNNEL_PRINCIPLES[0];

  return (
    <div id="funnels">
      {/* Light Band: Landing Page Designs 5-card interactive showcase (echoing slide 20) */}
      <section className="relative bg-[#F6F4FA] text-[#0A0912] py-20 lg:py-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[420px] glow-magenta-arch"
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold text-[#7000C8] mb-2">
                04 · Landing Page Designs
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                High-Converting Landing Page{' '}
                <span className="font-accent font-semibold text-signature-gradient-light">
                  Designs
                </span>
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[#0A0912]/72 max-w-md leading-relaxed">
              Designed to turn cold ad clicks into booked leads. Click any preview below to inspect
              its layout focus and conversion result.
            </p>
          </div>

          {/* Interactive 5-card horizontal fan */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {LANDING_PAGES.map((lp) => {
              const isSelected = lp.id === selectedLandingId;
              return (
                <button
                  key={lp.id}
                  type="button"
                  onClick={() => setSelectedLandingId(lp.id)}
                  className={`group text-left rounded-2xl p-4 flex flex-col justify-between min-h-[250px] border transition-all duration-200 cursor-pointer bg-gradient-to-br ${
                    lp.palette
                  } ${lp.light ? 'text-[#0A0912]' : 'text-white'} ${
                    isSelected
                      ? 'border-[#C040F0] ring-2 ring-[#C040F0]/35 -translate-y-1.5 shadow-xl'
                      : lp.light
                        ? 'border-[#0A0912]/12 hover:-translate-y-1'
                        : 'border-white/15 hover:-translate-y-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-semibold ${
                          lp.light ? 'text-[#7000C8]' : 'text-[#C040F0]'
                        }`}
                      >
                        {lp.brand}
                      </span>
                      <span className="text-[10px] font-mono-num opacity-65">
                        {lp.metric}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold leading-snug mt-4">
                      {lp.headline}
                    </h3>
                  </div>

                  <div className="mt-6 space-y-1.5">
                    <div
                      className={`h-1.5 rounded w-3/4 ${
                        lp.light ? 'bg-[#0A0912]/10' : 'bg-white/15'
                      }`}
                    />
                    <div
                      className={`h-1.5 rounded w-1/2 ${
                        lp.light ? 'bg-[#0A0912]/10' : 'bg-white/15'
                      }`}
                    />
                    <p
                      className={`pt-2 text-[11px] font-medium ${
                        lp.light ? 'text-[#0A0912]/60' : 'text-white/60'
                      }`}
                    >
                      {lp.category}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Landing Page Detail Strip */}
          <div className="mt-8 rounded-2xl bg-[#03040A] text-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-mono-num text-[#C040F0]">
                {selectedLanding.category} · {selectedLanding.metric}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold mt-1">
                {selectedLanding.brand} — {selectedLanding.headline}
              </h3>
              <p className="text-sm text-white/70 mt-1.5 max-w-2xl">
                {selectedLanding.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onSelectCase({
                  id: selectedLanding.id,
                  category: selectedLanding.category,
                  title: `${selectedLanding.brand}: ${selectedLanding.headline}`,
                  subtitle: 'Conversion-focused landing page system',
                  metric: selectedLanding.metric,
                  description: selectedLanding.description,
                  highlights: [
                    'Message-matched hero engineered for paid traffic quality score',
                    'Above-the-fold proof anchoring to reduce bounce rates',
                    'Mobile-first layout tested for rapid scroll readability',
                  ],
                })
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-signature-gradient rounded-lg hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              Inspect Breakdown
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Dark Band: Funnel Designs, Principles & Opt-In Pipeline (echoing slides 21, 22, 23) */}
      <section className="relative bg-[#03040A] text-white py-20 lg:py-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 right-0 w-[680px] h-[420px] glow-purple-soft"
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start mb-16">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-[#C040F0] mb-2">
                05 · Funnel Architecture
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-balance">
                Funnel Designs for{' '}
                <span className="font-accent font-semibold text-signature-gradient">
                  Lead Magnets
                </span>{' '}
                & Appointment Booking
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-white/72 max-w-xl">
                Every funnel is structured to build trust, remove friction, and prompt action at
                the exact moment a prospect is ready—turning cold traffic into qualified calendar
                calls.
              </p>
            </div>

            {/* Interactive Funnel Principles Selector (replacing static pill clutter with functional tabs) */}
            <div className="lg:col-span-6 rounded-2xl bg-[#0B0D17] border border-white/10 p-6 sm:p-7">
              <p className="text-xs font-medium text-white/55 mb-4">
                Core Funnel Principles — Select a pillar
              </p>
              <div className="flex flex-wrap gap-2">
                {FUNNEL_PRINCIPLES.map((p) => {
                  const active = p.id === activePrinciple;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePrinciple(p.id)}
                      className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-signature-gradient border-transparent text-white'
                          : 'bg-white/5 border-white/10 text-white/75 hover:text-white hover:border-white/25'
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 pt-5 border-t border-white/10 flex items-start gap-3">
                <Check className="w-4 h-4 text-[#C040F0] mt-1 shrink-0" />
                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    {currentPrinciple.label}
                  </p>
                  <p className="text-sm text-white/75 mt-1 leading-relaxed">
                    {currentPrinciple.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive 5-Step Lead Magnet Opt-In Funnel Pipeline */}
          <div>
            <p className="text-xs font-semibold text-white/55 mb-5">
              Lead Magnet Opt-In Funnel Flow — Click any stage
            </p>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {FUNNEL_STEPS.map((fs, i) => {
                const active = i === activeFunnelStep;
                return (
                  <button
                    key={fs.step}
                    type="button"
                    onClick={() => setActiveFunnelStep(i)}
                    className={`relative text-left rounded-xl p-5 border transition-all duration-150 cursor-pointer flex flex-col justify-between ${
                      active
                        ? 'bg-gradient-to-b from-[#1F0B3B] to-[#0B0D17] border-[#C040F0]'
                        : 'bg-[#0B0D17] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div>
                      <span className="font-mono-num text-xs text-[#C040F0]">{fs.step}</span>
                      <h3 className="font-display text-base font-bold text-white mt-2">
                        {fs.title}
                      </h3>
                      <p className="text-xs text-white/60 mt-1">{fs.caption}</p>
                    </div>
                    <p className="font-mono-num text-xs font-medium text-white/85 mt-4 pt-3 border-t border-white/10">
                      {fs.metric}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#C040F0] font-medium">
                  Stage {currentStep.step} · {currentStep.title}
                </p>
                <p className="text-sm text-white/80 mt-1 max-w-3xl leading-relaxed">
                  {currentStep.detail}
                </p>
              </div>
              <span className="font-mono-num text-sm font-semibold text-white whitespace-nowrap shrink-0">
                {currentStep.metric}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
