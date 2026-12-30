import { useState } from 'react';
import {
  PAID_ADS_DATA,
  LEAD_SOURCING_TOOLS,
  COLD_EMAIL_CAMPAIGNS,
  PORTFOLIO_ASSETS,
} from '../data/portfolioData';
import { TrafficAdsChart, ColdEmailChart } from './Charts';

type TimeRange = keyof typeof PAID_ADS_DATA;
type CampaignKey = keyof typeof COLD_EMAIL_CAMPAIGNS;

export default function AdsOutboundSection() {
  const [range, setRange] = useState<TimeRange>('90d');
  const [campaignKey, setCampaignKey] = useState<CampaignKey>('overview');

  const ads = PAID_ADS_DATA[range];
  const emailCampaign = COLD_EMAIL_CAMPAIGNS[campaignKey];

  return (
    <div id="outbound">
      {/* Chapter Divider Ribbon: Paid Ads */}
      <div className="bg-signature-gradient-h py-5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4 text-white">
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
            Paid Ads (Meta & Google)
          </h2>
          <span className="text-xs sm:text-sm font-medium text-white/85 whitespace-nowrap shrink-0">
            Traffic · Retargeting · ROAS
          </span>
        </div>
      </div>

      {/* Dark Band: Traffic Ad Campaigns (echoing slide 30) */}
      <section className="relative bg-[#03040A] text-white py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#C040F0] mb-2">
                06 · Traffic Ad Campaigns
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.1] text-balance">
                Traffic Ad{' '}
                <span className="font-accent font-semibold text-signature-gradient">
                  Campaigns
                </span>
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-white/72">
                Designed to send qualified, ready-to-buy users to landing pages and funnel entry
                points. Performance is measured on traffic quality, CPC, and real conversion
                efficiency—never vanity click volume alone.
              </p>

              {/* Time range switcher */}
              <div className="mt-7 flex items-center gap-1.5 p-1 rounded-lg bg-white/5 border border-white/10 w-fit">
                {(Object.keys(PAID_ADS_DATA) as TimeRange[]).map((key) => {
                  const active = range === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setRange(key)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        active ? 'bg-signature-gradient text-white' : 'text-white/65 hover:text-white'
                      }`}
                    >
                      {PAID_ADS_DATA[key].label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 pt-6 border-t border-white/10 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-white/55">Average ROAS</p>
                  <p className="font-mono-num text-2xl font-bold text-[#C040F0] mt-1">{ads.roas}</p>
                </div>
                <div>
                  <p className="text-xs text-white/55">Average CPC</p>
                  <p className="font-mono-num text-2xl font-bold text-white mt-1">{ads.cpc}</p>
                </div>
              </div>
            </div>

            {/* Right: Crisp frosted metric dashboard paired with editorial hand photo */}
            <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-white/10 bg-[#0B0D17]">
              <img
                src={PORTFOLIO_ASSETS.paidAdsHand}
                alt="Editorial hand holding frosted acrylic card against deep black with electric purple bokeh"
                referrerPolicy="no-referrer"
                className="w-full h-56 sm:h-64 object-cover opacity-80"
              />
              <div className="bg-white text-[#0A0912] p-5 sm:p-7">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                  <div className="rounded-lg bg-[#7000C8] text-white p-3">
                    <p className="text-[11px] text-white/80">Clicks</p>
                    <p className="font-mono-num text-xl font-bold mt-0.5">{ads.clicks}</p>
                  </div>
                  <div className="rounded-lg bg-[#C040F0] text-white p-3">
                    <p className="text-[11px] text-white/85">Impressions</p>
                    <p className="font-mono-num text-xl font-bold mt-0.5">{ads.impressions}</p>
                  </div>
                  <div className="rounded-lg bg-[#8828D0] text-white p-3">
                    <p className="text-[11px] text-white/85">Conversions</p>
                    <p className="font-mono-num text-xl font-bold mt-0.5">{ads.conversions}</p>
                  </div>
                  <div className="rounded-lg bg-[#03040A] text-white p-3">
                    <p className="text-[11px] text-white/70">Ad Spend</p>
                    <p className="font-mono-num text-xl font-bold mt-0.5">{ads.cost}</p>
                  </div>
                </div>

                <TrafficAdsChart series={ads.series} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Light Band: Lead Sourcing for ICP-Based Prospect Lists (echoing slide 31) */}
      <section className="bg-[#F6F4FA] text-[#0A0912] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#7000C8] mb-2">
                07 · Lead Sourcing & Outbound
              </p>
              <h3 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-balance">
                Lead{' '}
                <span className="font-accent font-semibold text-signature-gradient-light">
                  Sourcing
                </span>{' '}
                for ICP-Based Prospect Lists
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[#0A0912]/72">
                Structured prospect research engineered for outbound cold email, LinkedIn DMs,
                and high-ticket pipeline building. Over time, a verified dataset of{' '}
                <strong className="text-[#7000C8]">200M+ scraped prospect data points</strong>{' '}
                has been compiled across selected international markets.
              </p>

              <div className="mt-6 pt-5 border-t border-[#0A0912]/10 space-y-2 text-sm text-[#0A0912]/78">
                <p>
                  <strong className="text-[#0A0912]">Markets:</strong> USA, UAE, Australia & UK
                </p>
                <p>
                  <strong className="text-[#0A0912]">Segmentation:</strong> Industry, headcount,
                  revenue bracket & founder/decision-maker role
                </p>
                <p>
                  <strong className="text-[#0A0912]">Quality Control:</strong> Cleaned,
                  deduplicated & SMTP-validated prior to launch
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
              {LEAD_SOURCING_TOOLS.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded-xl bg-white border border-[#0A0912]/10 p-4 sm:p-5 flex flex-col justify-between hover:border-[#7000C8]/45 transition-colors"
                >
                  <p className="font-display text-base font-bold text-[#0A0912]">{tool.name}</p>
                  <p className="text-xs text-[#0A0912]/65 mt-1">{tool.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dark Band: Cold Email Marketing with Crystal Backdrop (echoing slide 32) */}
      <section className="relative bg-[#03040A] text-white py-20 lg:py-28 overflow-hidden">
        <img
          src={PORTFOLIO_ASSETS.coldEmailCrystals}
          alt="Electric purple and dark obsidian crystal clusters rising from black mirror water"
          referrerPolicy="no-referrer"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#03040A]/90 via-[#03040A]/75 to-[#03040A]"
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#C040F0] mb-2">
                08 · Cold Email Infrastructure
              </p>
              <h3 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                Cold Email{' '}
                <span className="font-accent font-semibold text-signature-gradient">
                  Marketing
                </span>
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] text-white/75 max-w-xl">
                {emailCampaign.subtitle}
              </p>
            </div>

            {/* Interactive Campaign Switcher */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-white/10 border border-white/15 w-fit backdrop-blur-sm">
              {(Object.keys(COLD_EMAIL_CAMPAIGNS) as CampaignKey[]).map((key) => {
                const active = campaignKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCampaignKey(key)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      active ? 'bg-signature-gradient text-white' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {COLD_EMAIL_CAMPAIGNS[key].tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Instantly-style light dashboard panel framed on dark obsidian */}
          <div className="rounded-2xl bg-white text-[#0A0912] p-6 sm:p-8 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#0A0912]/10">
              <div>
                <h4 className="font-display text-xl font-bold">{emailCampaign.title}</h4>
                <p className="text-xs text-[#0A0912]/60 mt-0.5">{emailCampaign.focus}</p>
              </div>
              <span className="text-xs font-semibold text-[#7000C8]">
                DKIM · SPF · DNS · DMARC Verified
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 py-6">
              <div>
                <p className="text-xs text-[#0A0912]/55">Total Sent</p>
                <p className="font-mono-num text-2xl font-bold mt-1">{emailCampaign.sent}</p>
              </div>
              <div>
                <p className="text-xs text-[#0A0912]/55">Open Rate</p>
                <p className="font-mono-num text-2xl font-bold mt-1">{emailCampaign.openRate}</p>
              </div>
              <div>
                <p className="text-xs text-[#0A0912]/55">Reply Rate</p>
                <p className="font-mono-num text-2xl font-bold mt-1 text-[#7000C8]">
                  {emailCampaign.replyRate}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#0A0912]/55">Opportunities</p>
                <p className="font-mono-num text-2xl font-bold mt-1">
                  {emailCampaign.opportunities}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#0A0912]/55">Est. Pipeline</p>
                <p className="font-mono-num text-2xl font-bold mt-1 text-[#C040F0]">
                  {emailCampaign.pipeline}
                </p>
              </div>
            </div>

            <ColdEmailChart
              bars={emailCampaign.bars}
              replies={emailCampaign.replies}
              labels={emailCampaign.labels}
            />
          </div>
        </div>
      </section>

      {/* Light Band: Side-by-Side Campaign Performance Summaries (echoing slide 33) */}
      <section className="bg-[#F6F4FA] text-[#0A0912] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Performance{' '}
              <span className="font-accent font-semibold text-signature-gradient-light">
                Summaries
              </span>
            </h3>
            <p className="text-sm text-[#0A0912]/68 mt-2">
              Cold email campaigns structured for consistent reply flow and qualified pipeline.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[COLD_EMAIL_CAMPAIGNS.snap1, COLD_EMAIL_CAMPAIGNS.snap2].map((snap, i) => (
              <div
                key={snap.id}
                className="rounded-2xl bg-white border border-[#0A0912]/10 p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#0A0912]/10">
                  <div>
                    <p className="text-xs font-semibold text-[#7000C8]">
                      Campaign Snapshot 0{i + 1}
                    </p>
                    <h4 className="font-display text-lg font-bold mt-1">{snap.title}</h4>
                  </div>
                  <span className="font-mono-num text-sm font-bold text-[#7000C8] whitespace-nowrap shrink-0">
                    {snap.pipeline}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 py-4 text-sm">
                  <div>
                    <p className="text-xs text-[#0A0912]/55">Reached</p>
                    <p className="font-mono-num font-bold mt-0.5">{snap.sent}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#0A0912]/55">Reply Rate</p>
                    <p className="font-mono-num font-bold mt-0.5">{snap.replyRate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#0A0912]/55">Opportunities</p>
                    <p className="font-mono-num font-bold mt-0.5">{snap.opportunities}</p>
                  </div>
                </div>

                <ColdEmailChart
                  bars={snap.bars}
                  replies={snap.replies}
                  labels={snap.labels}
                  compact
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
