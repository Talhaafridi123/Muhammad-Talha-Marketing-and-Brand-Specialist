import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  LEAD_MAGNETS,
  SCRIPT_SHOWCASE,
  CONTENT_STAGES,
  PORTFOLIO_ASSETS,
  type LightboxItem,
} from '../data/portfolioData';

interface ContentSectionProps {
  onSelectCase: (item: LightboxItem) => void;
}

export default function ContentSection({ onSelectCase }: ContentSectionProps) {
  const [activeStage, setActiveStage] = useState(CONTENT_STAGES[0].id);
  const currentStage = CONTENT_STAGES.find((s) => s.id === activeStage) ?? CONTENT_STAGES[0];

  return (
    <div id="content">
      {/* Dark Band: Lead Magnet Frameworks (echoing slide 12) */}
      <section className="relative bg-[#03040A] text-white py-20 lg:py-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[380px] glow-purple-soft"
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold text-[#C040F0] mb-2">
                02 · Lead Magnet Content
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                High-Value{' '}
                <span className="font-accent font-semibold text-signature-gradient">
                  Lead Magnets
                </span>{' '}
                That Qualify Buyers
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-white/70 max-w-md leading-relaxed">
              Every asset is simple, scannable, and engineered to turn cold viewers into warm
              email or WhatsApp leads ready for a sales conversation.
            </p>
          </div>

          {/* 3-card fanned visual showcase */}
          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {LEAD_MAGNETS.map((lm, i) => (
              <button
                key={lm.id}
                type="button"
                onClick={() => onSelectCase(lm)}
                className={`group text-left rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                  i === 1
                    ? 'bg-gradient-to-b from-[#1A0930] to-[#0B0D17] border-[#C040F0]/50 hover:border-[#C040F0]'
                    : 'bg-[#0B0D17] border-white/10 hover:border-[#8828D0]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-mono-num text-[#C040F0]">{lm.metric}</span>
                    <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-[#C040F0] transition-colors" />
                  </div>
                  {/* Clean typographic playbook preview frame */}
                  <div className="mt-5 rounded-xl bg-[#03040A] border border-white/10 p-5">
                    <p className="text-[11px] font-medium text-white/50">Playbook Cover</p>
                    <p className="font-display text-lg font-bold text-white mt-1.5 leading-snug">
                      {lm.title}
                    </p>
                    <div className="mt-4 h-1 w-16 rounded-full bg-signature-gradient-h" />
                    <div className="mt-4 space-y-2">
                      <div className="h-1.5 rounded bg-white/10 w-full" />
                      <div className="h-1.5 rounded bg-white/10 w-4/5" />
                      <div className="h-1.5 rounded bg-white/10 w-3/5" />
                    </div>
                  </div>
                  <p className="mt-5 text-sm text-white/70 leading-relaxed">{lm.description}</p>
                </div>
                <p className="mt-5 pt-4 border-t border-white/10 text-xs text-white/55">
                  {lm.subtitle}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Light Band: Content Script Writing (echoing slide 13) */}
      <section className="bg-[#F6F4FA] text-[#0A0912] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-12">
            <p className="text-xs font-semibold text-[#7000C8] mb-2">
              03 · Content / Personal Branding
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-balance">
              Content Script{' '}
              <span className="font-accent font-semibold text-signature-gradient-light">
                Writing
              </span>{' '}
              With Viral Results
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left column: Topic, Hook & Caption */}
            <div className="lg:col-span-4 rounded-2xl bg-white border border-[#0A0912]/10 p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-semibold text-[#7000C8]">Topic</p>
                  <p className="mt-1.5 text-[15px] font-medium text-[#0A0912] leading-snug">
                    {SCRIPT_SHOWCASE.topic}
                  </p>
                </div>
                <div className="pt-5 border-t border-[#0A0912]/10">
                  <p className="text-xs font-semibold text-[#7000C8]">Hook</p>
                  <p className="mt-1.5 font-display text-xl font-bold text-[#0A0912]">
                    “{SCRIPT_SHOWCASE.hook}”
                  </p>
                </div>
                <div className="pt-5 border-t border-[#0A0912]/10">
                  <p className="text-xs font-semibold text-[#7000C8]">Caption Strategy</p>
                  <p className="mt-1.5 text-sm text-[#0A0912]/72 leading-relaxed">
                    {SCRIPT_SHOWCASE.caption}
                  </p>
                </div>
              </div>
              <p className="mt-6 text-xs text-[#0A0912]/55">
                Backed by top-performing competitor hooks and audience objection data.
              </p>
            </div>

            {/* Center column: Actual Video Script */}
            <div className="lg:col-span-4 rounded-2xl bg-white border border-[#0A0912]/10 p-6 sm:p-7">
              <div className="flex items-center justify-between pb-4 border-b border-[#0A0912]/10">
                <h3 className="font-display text-lg font-bold">Video Script</h3>
                <span className="font-mono-num text-xs text-[#7000C8]">
                  {SCRIPT_SHOWCASE.metrics.duration}
                </span>
              </div>
              <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#0A0912]/80">
                {SCRIPT_SHOWCASE.lines.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
            </div>

            {/* Right column: Signature Purple Performance Card */}
            <div className="lg:col-span-4 rounded-2xl bg-signature-gradient text-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-white/80">Verified Script Output</p>
                <div className="mt-6 grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs text-white/75">Views</p>
                    <p className="font-mono-num text-3xl font-bold mt-1">
                      {SCRIPT_SHOWCASE.metrics.views}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-white/75">Likes</p>
                    <p className="font-mono-num text-3xl font-bold mt-1">
                      {SCRIPT_SHOWCASE.metrics.likes}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-white/75">Comments</p>
                    <p className="font-mono-num text-3xl font-bold mt-1">
                      {SCRIPT_SHOWCASE.metrics.comments}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-white/75">Niche</p>
                    <p className="font-display text-lg font-semibold mt-2 leading-tight">
                      {SCRIPT_SHOWCASE.metrics.niche}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/25 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                  <Play className="w-4 h-4 fill-white text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{SCRIPT_SHOWCASE.metrics.format}</p>
                  <p className="text-xs text-white/80">
                    We pair data-backed ideas with crisp, natural pacing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Band: Video & Content Funnel Strategy with Chess Knight Sculpture (echoing slide 14) */}
      <section className="relative bg-[#03040A] text-white py-20 lg:py-24 overflow-hidden border-y border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0B0D17] aspect-square max-w-[420px] mx-auto lg:mx-0">
                <img
                  src={PORTFOLIO_ASSETS.chessKnight}
                  alt="Glossy obsidian chess knight paired with a glowing electric purple and magenta glass ribbon"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#C040F0] mb-2">
                Content Funnel & Video Production
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                Every Reel Maps Directly to Your{' '}
                <span className="font-accent font-semibold text-signature-gradient">
                  Sales Funnel
                </span>
              </h2>
              <p className="mt-4 text-[15px] text-white/72 leading-relaxed max-w-2xl">
                Record using my scripts or let me handle full editing, motion graphics, color
                grading, and sound design—sequenced intentionally from cold reach to booked calls.
              </p>

              {/* Interactive TOFU / MOFU / BOFU Tabs */}
              <div className="mt-8 flex flex-wrap gap-2 p-1.5 rounded-xl bg-white/5 border border-white/10 w-fit">
                {CONTENT_STAGES.map((stage) => {
                  const active = stage.id === activeStage;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveStage(stage.id)}
                      className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-signature-gradient text-white'
                          : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {stage.stage}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl bg-[#0B0D17] border border-white/10 p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-white">
                    {currentStage.stage}: {currentStage.label}
                  </h3>
                  <span className="text-xs font-mono-num text-[#C040F0]">
                    {currentStage.deliverable}
                  </span>
                </div>
                <p className="mt-3 text-sm sm:text-[15px] text-white/75 leading-relaxed">
                  {currentStage.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
