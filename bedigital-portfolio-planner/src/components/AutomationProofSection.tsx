import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  AUTOMATION_NODES,
  CLIENT_LOGOS,
  PROOF_CARDS,
  PORTFOLIO_ASSETS,
  type LightboxItem,
} from '../data/portfolioData';
import { LeadsConversionsMiniChart } from './Charts';

interface AutomationProofSectionProps {
  onSelectCase: (item: LightboxItem) => void;
  onOpenBooking: () => void;
}

const STRUGGLES = [
  'Inconsistent lead flow between months',
  'Heavy reliance on word-of-mouth referrals',
  'Paid ads without backend nurture systems',
  'Cold outreach lacking brand authority',
  'Disconnected tools with no unified pipeline',
];

const GOALS = [
  'Predictable qualified discovery meetings',
  'Shorter, higher-trust sales cycles',
  'Clear attribution and ROI from marketing spend',
  'Repeatable lead generation & sales growth',
];

// Deterministic clean geometric QR-style matrix SVG for the final booking card
const QR_PATTERN = [
  '111111101010101111111',
  '100000100110001000001',
  '101110101011001011101',
  '101110100010101011101',
  '101110101101101011101',
  '100000101010001000001',
  '111111101010101111111',
  '000000001101000000000',
  '101101110010110101101',
  '010010001101001010010',
  '110111101011101101110',
  '001000010100110010001',
  '111010111011011101101',
  '000000001010100110100',
  '111111100101101010111',
  '100000101110010100010',
  '101110101001111011101',
  '101110100110100010110',
  '101110101101011101001',
  '100000100011001001101',
  '111111101010110110111',
];

export default function AutomationProofSection({
  onSelectCase,
  onOpenBooking,
}: AutomationProofSectionProps) {
  const [activeNode, setActiveNode] = useState(AUTOMATION_NODES[2].id);
  const currentNode =
    AUTOMATION_NODES.find((n) => n.id === activeNode) ?? AUTOMATION_NODES[0];

  return (
    <div id="results">
      {/* Chapter Divider: CRM, Automation & AI Agents */}
      <div className="bg-signature-gradient-h py-5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4 text-white">
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
            CRM, Automation & AI Agents
          </h2>
          <span className="text-xs sm:text-sm font-medium text-white/85 whitespace-nowrap shrink-0">
            n8n · Make · AI Workflows
          </span>
        </div>
      </div>

      {/* Dark Band: Interactive Automation Workflow Node Map (echoing slide 37) */}
      <section className="bg-[#03040A] text-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold text-[#C040F0] mb-2">
                09 · Backend Automation
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                Automated Pipelines That Never Drop a Lead
              </h3>
            </div>
            <p className="text-sm text-white/70 max-w-md">
              Select any node below to inspect how leads move automatically from capture to CRM
              qualification and booked discovery calls.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {AUTOMATION_NODES.map((node, i) => {
              const active = node.id === activeNode;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNode(node.id)}
                  className={`relative text-left rounded-2xl p-6 border transition-all duration-150 cursor-pointer flex flex-col justify-between ${
                    active
                      ? 'bg-gradient-to-b from-[#210A3F] to-[#0B0D17] border-[#C040F0]'
                      : 'bg-[#0B0D17] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-num text-xs text-[#C040F0]">{node.step}</span>
                      {i < AUTOMATION_NODES.length - 1 && (
                        <ArrowRight className="hidden lg:block w-4 h-4 text-white/30" />
                      )}
                    </div>
                    <h4 className="font-display text-xl font-bold mt-3">{node.title}</h4>
                    <p className="text-xs text-white/55 mt-1">{node.tool}</p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-white/10 text-xs text-white/70 leading-relaxed">
                    {active ? 'Inspecting details below' : 'Click to inspect workflow'}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-xl bg-white/[0.04] border border-white/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#C040F0]">
                Step {currentNode.step} · {currentNode.tool}
              </p>
              <p className="mt-1 text-sm sm:text-[15px] text-white/85 leading-relaxed max-w-3xl">
                {currentNode.desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Band: What You Need & How I Can Help */}
      <section className="relative bg-[#05060F] text-white py-20 lg:py-24 border-t border-white/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-[18%] w-72 h-full bg-signature-gradient opacity-20 blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-8">
              <div>
                <p className="font-accent text-xl text-[#C040F0]">What You Need &</p>
                <h3 className="font-display text-3xl sm:text-4xl font-bold mt-1">
                  How I Can Help
                </h3>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-white/90 mb-3">
                  What Most B2B Service & Consulting Businesses Struggle With
                </h4>
                <ul className="space-y-2 text-sm text-white/70">
                  {STRUGGLES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white/40 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#C040F0] mb-3">Your Goal</h4>
                <ul className="space-y-2 text-sm text-white/85">
                  {GOALS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#C040F0] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-xs font-semibold text-white/55">My Role</p>
                <p className="mt-1.5 text-[15px] text-white/90 leading-relaxed max-w-lg">
                  I design, build, launch, scale, and optimize a complete client acquisition
                  system tailored directly to your offer and market.
                </p>
              </div>
            </div>

            {/* Right: Sleek Light Leads & Conversions Dashboard Preview Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-white text-[#0A0912] p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center justify-between pb-4 border-b border-[#0A0912]/10">
                  <div>
                    <p className="font-display text-lg font-bold">Leads & Conversions</p>
                    <p className="text-xs text-[#0A0912]/55">Weekly acquisition snapshot</p>
                  </div>
                  <span className="font-mono-num text-xs font-semibold text-[#7000C8]">
                    84% Qualified
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 my-6">
                  <div className="rounded-xl bg-[#F6F4FA] p-4">
                    <p className="text-xs text-[#0A0912]/60">New Qualified Leads</p>
                    <p className="font-mono-num text-2xl font-bold mt-1">28</p>
                    <p className="text-[11px] font-medium text-[#7000C8] mt-0.5">+18% vs prior week</p>
                  </div>
                  <div className="rounded-xl bg-signature-gradient text-white p-4">
                    <p className="text-xs text-white/80">Attributed Pipeline</p>
                    <p className="font-mono-num text-2xl font-bold mt-1">$41,000</p>
                    <p className="text-[11px] text-white/80 mt-0.5">Active CRM deals</p>
                  </div>
                </div>

                <LeadsConversionsMiniChart />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Light Band: Proof of Success (Client Logos + Result Cards) */}
      <section className="bg-[#F6F4FA] text-[#0A0912] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Proof of{' '}
              <span className="font-accent font-semibold text-signature-gradient-light">
                Success
              </span>
            </h3>
            <p className="text-sm sm:text-[15px] text-[#0A0912]/68 mt-2">
              Businesses and founders partnered with across B2B, solar, real estate, and SaaS.
            </p>
          </div>

          {/* Client Logo Grid */}
          <div className="rounded-2xl bg-white border border-[#0A0912]/10 p-6 sm:p-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-6 gap-x-8 items-center text-center mb-14">
            {CLIENT_LOGOS.map((logo) => (
              <span
                key={logo}
                className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0A0912]/75 hover:text-[#7000C8] transition-colors"
              >
                {logo}
              </span>
            ))}
          </div>

          {/* Proof Metric Strip (Smooth infinite marquee ribbon + clickable grid) */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROOF_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectCase(card)}
                className="group text-left rounded-2xl bg-white border border-[#0A0912]/10 p-6 hover:border-[#7000C8]/55 transition-all duration-150 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#7000C8]">
                      {card.category} · {card.metric}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#0A0912]/40 group-hover:text-[#7000C8] transition-colors" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-[#0A0912] mt-3 leading-snug">
                    {card.title}
                  </h4>
                  <p className="text-sm text-[#0A0912]/68 mt-2 leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <p className="mt-5 pt-3 border-t border-[#0A0912]/10 text-xs text-[#0A0912]/55">
                  {card.subtitle}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Subtle Marquee Highlights Strip */}
      <div className="bg-signature-gradient-h text-white py-3.5 overflow-hidden">
        <div className="flex w-max animate-marquee whitespace-nowrap text-xs sm:text-sm font-medium">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 pr-10">
              <span>+$9,890 Recurring Subscriptions</span>
              <span aria-hidden="true">·</span>
              <span>$150K → $253K in 30 Days</span>
              <span aria-hidden="true">·</span>
              <span>+570% Instagram Growth</span>
              <span aria-hidden="true">·</span>
              <span>+79 Qualified Appointments Booked</span>
              <span aria-hidden="true">·</span>
              <span>$635K Outbound Pipeline</span>
              <span aria-hidden="true">·</span>
              <span>+1,092% LinkedIn Engagement</span>
            </div>
          ))}
        </div>
      </div>

      {/* Final CTA Section (echoing bottom Behance slide) */}
      <section className="relative bg-[#03040A] text-white py-24 lg:py-32 overflow-hidden">
        <img
          src={PORTFOLIO_ASSETS.automationRibbon}
          alt="Flowing liquid obsidian and electric purple amethyst glass ribbon across deep black background"
          referrerPolicy="no-referrer"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03040A] via-[#03040A]/65 to-[#03040A]/85"
        />

        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="font-accent text-xl sm:text-2xl text-[#C040F0]">Let’s Build Your</p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight mt-1 text-balance">
            Client Acquisition System
          </h2>
          <p className="mt-4 text-base text-white/75 max-w-xl mx-auto leading-relaxed">
            If you’re serious about predictable, long-term results across brand, content,
            funnels, paid ads, and outbound—book a strategy call.
          </p>

          {/* Clean QR-style booking card + primary CTA */}
          <div className="mt-10 flex flex-col items-center gap-6">
            <button
              type="button"
              onClick={onOpenBooking}
              className="group p-3.5 rounded-2xl bg-white shadow-2xl hover:scale-[1.03] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C040F0]"
              aria-label="Open strategy call booking form"
            >
              <svg
                viewBox="0 0 21 21"
                className="w-28 h-28 sm:w-32 sm:h-32"
                role="img"
                aria-label="Interactive booking scan code"
              >
                <rect width="21" height="21" fill="#FFFFFF" />
                {QR_PATTERN.map((row, y) =>
                  row.split('').map((cell, x) =>
                    cell === '1' ? (
                      <rect
                        key={`${x}-${y}`}
                        x={x}
                        y={y}
                        width={0.92}
                        height={0.92}
                        rx={0.18}
                        fill="#03040A"
                      />
                    ) : null
                  )
                )}
              </svg>
            </button>

            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-white bg-signature-gradient rounded-lg hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
            >
              Book a Strategy Call
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#03040A] border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p className="font-display text-sm font-semibold text-white">Talha Afridi</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#offers" className="hover:text-white transition-colors">
              Offers
            </a>
            <a href="#content" className="hover:text-white transition-colors">
              Content
            </a>
            <a href="#funnels" className="hover:text-white transition-colors">
              Funnels
            </a>
            <a href="#outbound" className="hover:text-white transition-colors">
              Outbound
            </a>
            <a href="#results" className="hover:text-white transition-colors">
              Results
            </a>
          </div>
          <p>© 2026 Talha Afridi. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
