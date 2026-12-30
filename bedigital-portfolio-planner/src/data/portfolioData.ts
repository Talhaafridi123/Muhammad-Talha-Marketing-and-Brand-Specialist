export const PORTFOLIO_ASSETS = {
  hero: '/src/assets/images/hero_acquisition_system_1798644909117.jpg',
  offerPhone: '/src/assets/images/offer_mobile_showcase_1798644909580.jpg',
  paidAdsHand: '/src/assets/images/paid_ads_hand_visual_1798644909732.jpg',
  automationRibbon: '/src/assets/images/automation_ribbon_art_1798644910038.jpg',
  coldEmailCrystals: '/src/assets/images/cold_email_crystals_1798644910378.jpg',
  chessKnight: '/src/assets/images/lead_funnel_3d_sculpt_1798644911948.jpg',
} as const;

export interface LightboxItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  metric: string;
  description: string;
  highlights: string[];
  accentLabel?: string;
}

export const HERO_METRICS = [
  { value: '200M+', label: 'ICP Prospect Data Points', context: 'Cleaned & verified across US, UAE & AU' },
  { value: '$635K', label: 'Outbound Pipeline Created', context: '145 opportunities via cold email systems' },
  { value: '412K+', label: 'Peak Organic Reel Views', context: '16,866 likes from scripted authority copy' },
  { value: '80+', label: 'B2B Agencies & Founders', context: 'Supported across brand, ads & funnels' },
];

export const OFFER_PILLARS = [
  {
    id: 'linkedin',
    category: 'LinkedIn Demand-Gen',
    title: 'Turning LinkedIn into a predictable revenue channel',
    subtitle: 'Over 80+ agencies served · $700K+ attributed',
    metric: '2–10 clients / 180 days',
    summary:
      'Repositioned founder profile, featured offer cards, and demand-gen banners designed to convert profile visits into booked discovery calls.',
    highlights: [
      'Clarity-first banner headline with quantified proof points',
      'Trust bar featuring verified client partnerships and outcomes',
      'Direct CTA routing into a pre-qualifying VSL opt-in page',
    ],
  },
  {
    id: 'hook',
    category: 'Offer Positioning',
    title: 'Performance-backed B2B acquisition offer architecture',
    subtitle: 'Value equation, bonuses, risk reversal & pricing',
    metric: '3–5 new clients / mo',
    summary:
      'Restructured complex agency services into a sharp, outcome-driven offer buyers immediately understand without wading through feature lists.',
    highlights: [
      'Competitor offer teardown across 25+ niche operators',
      'Clear guarantee framing paired with realistic deliverable milestones',
      'Multi-angle messaging tested across cold email and LinkedIn DM hooks',
    ],
  },
  {
    id: 'email-copy',
    category: 'Retention & Copy',
    title: 'Command your niche mindshare via direct response',
    subtitle: 'Email & SMS conversion flows for eCommerce founders',
    metric: '8,000+ monthly leads',
    summary:
      'High-contrast lead magnet covers and editorial banners paired with backend nurture sequences that lift repeat purchases without heavy ad spend.',
    highlights: [
      'Pattern-interrupt hook decks that stand out in crowded feeds',
      'Unified brand voice from top-of-funnel ad to checkout email',
      'Zero spam complaints through list hygiene and segment gating',
    ],
  },
  {
    id: 'growth-proof',
    category: 'Growth Proof',
    title: 'LinkedIn personal brand accelerator & case snapshots',
    subtitle: '100K+ combined cohort follower growth',
    metric: '+1,092% engagement',
    summary:
      'Turned analytics screenshots, revenue milestones, and client wins into crisp editorial proof cards designed to drive featured-section clicks.',
    highlights: [
      'Structured weekly proof cadence tying content directly to booked calls',
      'Before-and-after impression graphs annotated for fast skimming',
      'Modular card templates adaptable to Instagram carousels and ads',
    ],
  },
];

export const LEAD_MAGNETS: LightboxItem[] = [
  {
    id: 'lm-1',
    category: 'Lead Magnet',
    title: '7-Step Client Acquisition Framework',
    subtitle: '18-page visual blueprint for B2B agency owners',
    metric: '42% opt-in rate',
    description:
      'An actionable step-by-step playbook breaking down ICP targeting, offer packaging, outbound sequencing, and booking flows with plug-and-play checklists.',
    highlights: [
      'Problem-aware hero cover built for LinkedIn giveaway posts',
      'Embedded case studies reinforcing each step of the framework',
      'Direct calendar handoff on the final implementation page',
    ],
  },
  {
    id: 'lm-2',
    category: 'Lead Magnet',
    title: 'Cracking the Code Playbook',
    subtitle: 'Diagnostic workbook for service & consulting founders',
    metric: '3.1x lower CPL',
    description:
      'A high-contrast conversion guide contrasting stalled referral-heavy growth against a structured acquisition system, built to qualify high-intent buyers.',
    highlights: [
      'Who this is for / not for qualification filter on page 2',
      'Interactive checklist auditing outreach, ads, and CRM follow-up',
      'Accompanying 3-email delivery sequence boosting call show rates',
    ],
  },
  {
    id: 'lm-3',
    category: 'Lead Magnet',
    title: 'High-Ticket Funnel Vault',
    subtitle: 'Annotated landing page & script swipe collection',
    metric: '6,400+ downloads',
    description:
      'Curated breakdowns of proven VSL scripts, opt-in layouts, and appointment reminders used to book 30+ qualified calls per month.',
    highlights: [
      'Visual wireframes annotated with psychological conversion triggers',
      'Short-form video hook templates segmented by funnel stage',
      'Clean mobile-first PDF layout readable on any device',
    ],
  },
];

export const SCRIPT_SHOWCASE = {
  topic: 'Client objections and problem-solving in business negotiations',
  hook: 'Is it really too expensive?',
  caption:
    'How to sell without being salesy. The best way to avoid a confrontational exchange with a new prospect is not to argue with them. Reframe the objection around the same shared problem.',
  metrics: {
    views: '412,484',
    likes: '16,866',
    comments: '413',
    duration: '25 sec',
    niche: 'Marketing & Sales',
    format: 'Authority Reel Script',
  },
  lines: [
    'Clients like, you’re too expensive.',
    'You don’t have enough experience.',
    'And you’re like, oh my god.',
    'So you’re just fighting each other.',
    'But if I say, is it really too expensive?',
    'We look at the same problem together.',
    'I have cheaper options.',
    'Oh, tell me about those cheaper options.',
    'Why haven’t we used them before?',
    'I need this now.',
    'Has it worked out before when you’ve rushed?',
    'You see what I’m saying?',
    'We’re gonna look at the problem together.',
  ],
};

export const CONTENT_STAGES = [
  {
    id: 'tofu',
    stage: 'Top of Funnel',
    label: 'Reach & Authority',
    detail: 'Pattern-interrupt hooks and contrarian takes sourced from top competitor outlier posts to stop the scroll.',
    deliverable: 'Competitor Outlier List · 12 Reel Scripts/mo',
  },
  {
    id: 'mofu',
    stage: 'Middle of Funnel',
    label: 'Trust & Mechanism',
    detail: 'Visual frameworks, teardowns, and behind-the-scenes process walkthroughs proving why your system works.',
    deliverable: 'Carousel Decks · Lead Magnet Teasers',
  },
  {
    id: 'bofu',
    stage: 'Bottom of Funnel',
    label: 'Proof & Conversion',
    detail: 'Quantified client win stories, objection-handling scripts, and direct keyword DM triggers to book calls.',
    deliverable: 'Case Study Reels · Direct CTA Scripts',
  },
];

export const LANDING_PAGES = [
  {
    id: 'lp-1',
    brand: 'Dataflow BI',
    headline: 'Transform Your Data Into Actionable Solutions',
    category: 'B2B SaaS Launch',
    metric: '14.8% demo CVR',
    palette: 'from-[#18102a] via-[#0c0a18] to-[#05060c]',
    accent: '#C040F0',
    description:
      'High-contrast product landing page pairing an interactive dashboard hero with crisp trust logos and single-column ROI breakdowns.',
  },
  {
    id: 'lp-2',
    brand: 'Creatix Studio',
    headline: 'Empowering Brands Through Creative Solutions',
    category: 'Agency Flagship',
    metric: '2,000+ leads captured',
    palette: 'from-[#f4f1fa] via-[#ffffff] to-[#ebe5f5]',
    accent: '#7000C8',
    light: true,
    description:
      'Clean light-canvas agency showcase turning social proof counters (2,000+ projects, 10+ yrs, 800+ clients) into immediate buyer confidence.',
  },
  {
    id: 'lp-3',
    brand: 'Sephira Retreats',
    headline: 'Luxury, Nature, and Timeless Tranquility',
    category: 'Hospitality Booking',
    metric: '+64% direct bookings',
    palette: 'from-[#ebe9f2] via-[#dcd8e8] to-[#cbc4dc]',
    accent: '#8828D0',
    light: true,
    description:
      'Editorial hospitality experience designed to shift guests away from third-party aggregators toward direct reservation inquiries.',
  },
  {
    id: 'lp-4',
    brand: 'ArchiteX',
    headline: 'Revolutionary Urban Architecture',
    category: 'Portfolio & Inquiry',
    metric: '3.4x qualified RFPs',
    palette: 'from-[#0d0d16] via-[#090910] to-[#03040a]',
    accent: '#C040F0',
    description:
      'Monolithic dark portfolio featuring dramatic architectural framing, disciplined grid metrics, and frictionless consultation requests.',
  },
  {
    id: 'lp-5',
    brand: 'Teachly Pro',
    headline: 'Turn Your Knowledge Into Your Income',
    category: 'Creator Platform',
    metric: '10K+ active creators',
    palette: 'from-[#160a30] via-[#09071a] to-[#03040a]',
    accent: '#8828D0',
    description:
      'Full-stack conversion page engineered for paid Meta traffic, complete with creator proof grid, modular pricing, and affiliate pitch.',
  },
];

export const FUNNEL_STEPS = [
  {
    step: '01',
    title: 'Your Ad or Content',
    caption: 'Meta, Google, or organic reel',
    metric: '2.8% Avg CTR',
    detail:
      'Curiosity-driven creative speaks directly to a single painful bottleneck and promises a specific, fast-to-consume solution.',
  },
  {
    step: '02',
    title: 'Lead Magnet Opt-In',
    caption: 'Focused landing page',
    metric: '38–46% Opt-In',
    detail:
      'Distraction-free headline, instant visual preview of the resource, authority badges, and one clear form action.',
  },
  {
    step: '03',
    title: 'Lead Capturing',
    caption: 'Qualified micro-survey',
    metric: '82% Completion',
    detail:
      'Lightweight intake collects name, work email, and WhatsApp/revenue bracket to filter out low-intent traffic early.',
  },
  {
    step: '04',
    title: 'Subscribed Leads',
    caption: 'CRM pipeline & scoring',
    metric: '100% Synced',
    detail:
      'Contacts automatically segment into your CRM based on intent score, firing instant slack/email notifications for hot prospects.',
  },
  {
    step: '05',
    title: 'Email & WhatsApp Flows',
    caption: 'Automated nurture & booking',
    metric: '24% Reply to Book',
    detail:
      'Multi-touch follow-ups deliver the asset, share relevant proof, and prompt qualified leads straight onto your calendar.',
  },
];

export const FUNNEL_PRINCIPLES = [
  {
    id: 'ownership',
    label: 'Ownership',
    detail: 'Every page, flow, script, and ad account lives inside your own stack with zero lock-in.',
  },
  {
    id: 'clarity',
    label: 'Clarity',
    detail: 'Clear messaging beats clever wordplay. Prospects immediately grasp what you do and why now.',
  },
  {
    id: 'speed',
    label: 'Speed',
    detail: 'Fast-loading pages and rapid launch cycles so campaigns start gathering real buyer data within days.',
  },
  {
    id: 'craft',
    label: 'Craft',
    detail: 'Every screen balances visual authority with conversion psychology across mobile and desktop.',
  },
  {
    id: 'trust',
    label: 'Trust',
    detail: 'Adjacent proof blocks, honest timelines, and realistic outcomes that lower sales resistance.',
  },
];

export const PAID_ADS_DATA = {
  '30d': {
    label: 'Last 30 Days',
    clicks: '8.4K',
    impressions: '742K',
    conversions: '1.71K',
    cost: '$1.32K',
    roas: '5.4x',
    cpc: '$0.16',
    series: [
      { label: 'W1', clicks: 28, impressions: 42, conversions: 22 },
      { label: 'W2', clicks: 45, impressions: 61, conversions: 38 },
      { label: 'W3', clicks: 39, impressions: 54, conversions: 34 },
      { label: 'W4', clicks: 68, impressions: 82, conversions: 59 },
      { label: 'W5', clicks: 62, impressions: 78, conversions: 52 },
      { label: 'W6', clicks: 84, impressions: 94, conversions: 76 },
    ],
  },
  '90d': {
    label: 'Last 90 Days',
    clicks: '25.7K',
    impressions: '2.33M',
    conversions: '5.25K',
    cost: '$4.06K',
    roas: '6.2x',
    cpc: '$0.15',
    series: [
      { label: 'Apr', clicks: 32, impressions: 48, conversions: 24 },
      { label: 'Apr 15', clicks: 46, impressions: 58, conversions: 36 },
      { label: 'May', clicks: 41, impressions: 66, conversions: 42 },
      { label: 'May 15', clicks: 72, impressions: 79, conversions: 58 },
      { label: 'Jun', clicks: 54, impressions: 71, conversions: 49 },
      { label: 'Jun 15', clicks: 88, impressions: 92, conversions: 74 },
      { label: 'Jul', clicks: 79, impressions: 89, conversions: 68 },
    ],
  },
  ytd: {
    label: 'Full Year',
    clicks: '89.2K',
    impressions: '8.14M',
    conversions: '17.9K',
    cost: '$14.8K',
    roas: '6.8x',
    cpc: '$0.17',
    series: [
      { label: 'Q1', clicks: 26, impressions: 39, conversions: 19 },
      { label: 'Feb', clicks: 38, impressions: 52, conversions: 29 },
      { label: 'Q2', clicks: 54, impressions: 68, conversions: 44 },
      { label: 'May', clicks: 61, impressions: 74, conversions: 51 },
      { label: 'Q3', clicks: 76, impressions: 86, conversions: 68 },
      { label: 'Q4', clicks: 94, impressions: 98, conversions: 85 },
    ],
  },
} as const;

export const LEAD_SOURCING_TOOLS = [
  { name: 'Apify', role: 'Custom niche scraping workflows' },
  { name: 'Apollo', role: 'B2B contact & company intelligence' },
  { name: 'People Data Labs', role: 'Scalable ICP enrichment data' },
  { name: 'Instant Data Scraper', role: 'Structured directory extraction' },
  { name: 'Data Miner', role: 'Targeted web & Google list pulls' },
  { name: 'LinkedIn Sales Nav', role: 'Role & buying-signal filtering' },
  { name: 'GrowMeOrganic', role: 'Verified outbound email discovery' },
  { name: 'Reoon', role: 'Validation & bounce protection' },
];

export const COLD_EMAIL_CAMPAIGNS = {
  overview: {
    id: 'overview',
    tab: 'Master Overview',
    title: 'Scaled Multi-Inbox Outbound System',
    subtitle: 'Instantly · ManyReach · Google Workspace & M365 with DKIM/SPF/DMARC',
    sent: '45.7K',
    openRate: '18.5%',
    replyRate: '3.6%',
    opportunities: '145',
    pipeline: '$635,000',
    focus: 'Scaled outbound with stable deliverability',
    bars: [22, 34, 48, 39, 55, 62, 74, 68, 86, 79, 92, 88],
    replies: [8, 12, 19, 16, 26, 29, 34, 31, 42, 38, 46, 44],
    labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
  },
  snap1: {
    id: 'snap1',
    tab: 'Snapshot 01',
    title: 'Early-Stage Testing & Reply Optimization',
    subtitle: '4,405 contacts reached · Tight founder-led ICP',
    sent: '4,405',
    openRate: '42.1%',
    replyRate: '3.9%',
    opportunities: '24',
    pipeline: '$72,000',
    focus: 'Message-market fit testing and offer angle splits',
    bars: [16, 28, 36, 44, 38, 62, 54, 71, 66, 82, 74, 88],
    replies: [10, 18, 22, 26, 21, 38, 34, 44, 39, 49, 42, 51],
    labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'],
  },
  snap2: {
    id: 'snap2',
    tab: 'Snapshot 02',
    title: 'High-Volume Segmented Outreach',
    subtitle: '44.9K emails sent · USA, UAE & Australia agencies',
    sent: '44.9K',
    openRate: '21.4%',
    replyRate: '2.3%',
    opportunities: '87',
    pipeline: '$168,000',
    focus: 'Multi-region segmentation with automated follow-ups',
    bars: [42, 54, 48, 68, 72, 66, 82, 79, 91, 86, 94, 96],
    replies: [14, 19, 17, 25, 28, 24, 31, 30, 36, 33, 39, 42],
    labels: ['Apr 1', 'Apr 8', 'Apr 15', 'Apr 22', 'May 1', 'May 8', 'May 15', 'May 22', 'Jun 1', 'Jun 8', 'Jun 15', 'Jun 22'],
  },
};

export const AUTOMATION_NODES = [
  {
    id: 'trigger',
    step: '01',
    title: 'Lead Trigger',
    tool: 'Meta · Web Form · Cold Reply',
    desc: 'Captures incoming prospects instantly across paid ads, landing pages, LinkedIn DMs, and positive email replies.',
  },
  {
    id: 'enrich',
    step: '02',
    title: 'Enrich & Qualify',
    tool: 'Apollo · Apify · Webhook',
    desc: 'Pulls company headcount, website context, LinkedIn URL, and revenue cues automatically before a human sees the lead.',
  },
  {
    id: 'ai',
    step: '03',
    title: 'AI Routing Agent',
    tool: 'Make · n8n · LLM Workflows',
    desc: 'Scores buyer fit, drafts contextual follow-ups, classifies email reply intent, and handles instant FAQ routing.',
  },
  {
    id: 'crm',
    step: '04',
    title: 'CRM & Calendar Sync',
    tool: 'GoHighLevel · HubSpot · Calendly',
    desc: 'Updates pipeline stages, sends SMS/WhatsApp reminders, and alerts your sales team with a full dossier before each call.',
  },
];

export const CLIENT_LOGOS = [
  'Litblow',
  'Vinfinity',
  'Websphere',
  'Layersflow',
  'Defiant.',
  'Highmark Realtors',
  'Royal Solar',
  'Tech Growths',
  'High Sign',
  'Porta Cubes',
];

export const PROOF_CARDS: LightboxItem[] = [
  {
    id: 'pf-1',
    category: 'Outbound Revenue',
    title: '$150K → $253K Monthly Revenue in 30 Days',
    subtitle: 'Full acquisition pipeline overhaul',
    metric: '+$103K / 30d',
    description:
      'Combined targeted ICP outbound, redesigned landing page opt-in flow, and automated CRM follow-up to scale booked strategy calls consistently.',
    highlights: ['Unified Meta retargeting + cold email sequencing', 'Improved close rate through pre-call VSL conditioning'],
  },
  {
    id: 'pf-2',
    category: 'Recurring Revenue',
    title: '+$9,890 in Recurring Subscriptions',
    subtitle: 'Creator & SaaS launch funnel',
    metric: '$9.89K MRR',
    description:
      'High-converting VSL landing page and email nurture launch campaign driving steady recurring lifetime and monthly upgrades.',
    highlights: ['3-step cart recovery and onboarding email sequence', 'Direct attribution tracked across every ad angle'],
  },
  {
    id: 'pf-3',
    category: 'Cold Email Setup',
    title: '$6,000 Deal Closed via Cold Email',
    subtitle: 'Multi-inbox infrastructure & ICP copy',
    metric: '$6,000 closed',
    description:
      'Launched warmed domains with strict DKIM/SPF/DMARC authentication, targeting service founders actively hiring growth roles.',
    highlights: ['18.5%+ open stability across rotating sender domains', 'First qualified call booked inside week one'],
  },
  {
    id: 'pf-4',
    category: 'Organic Social',
    title: '+570% Growth on Instagram & +1,092% Engagement',
    subtitle: 'Scripted authority content engine',
    metric: '+570% reach',
    description:
      'Replaced random posting with competitor-backed hooks, clean editing rhythm, and BOFU lead magnet keyword triggers.',
    highlights: ['104,009 weekly organic impressions reached', 'Consistent DM conversations feeding sales calls'],
  },
  {
    id: 'pf-5',
    category: 'Appointment Flow',
    title: '+79 Qualified Appointments Booked',
    subtitle: 'LinkedIn & outbound calendar engine',
    metric: '79 booked calls',
    description:
      'Connected profile positioning, daily outreach sequences, and automated SMS/email reminders to eliminate no-shows.',
    highlights: ['Higher show-up rate via automated calendar reminders', 'Pre-qualified intake fields filtering budget fit'],
  },
  {
    id: 'pf-6',
    category: 'Rapid Launch',
    title: '$3,791 Closed Within 7 Days',
    subtitle: 'Two dream clients from first sprint',
    metric: '7-day payback',
    description:
      'Sharp offer positioning paired with direct response scripts converted warm audience members immediately after relaunch.',
    highlights: ['Zero paid spend required for initial validation', 'Repeatable outbound playbook handed over to client'],
  },
];
