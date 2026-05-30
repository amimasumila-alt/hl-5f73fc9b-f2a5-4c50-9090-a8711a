import type { Signal, Analysis, Testimonial, Plan, Module, Lesson, TickerItem, MarketIndex, ForexPair } from '../types';

// ── TICKER DATA ─────────────────────────────────────────────────────
export const tickerItems: TickerItem[] = [
  { symbol: 'BTC/USD', price: 67842.50, change: 1243.20, changePercent: 1.87, market: 'crypto' },
  { symbol: 'ETH/USD', price: 3521.80, change: -82.40, changePercent: -2.28, market: 'crypto' },
  { symbol: 'EUR/USD', price: 1.0872, change: 0.0034, changePercent: 0.31, market: 'forex' },
  { symbol: 'GBP/USD', price: 1.2641, change: -0.0018, changePercent: -0.14, market: 'forex' },
  { symbol: 'AAPL',    price: 189.34, change: 3.12, changePercent: 1.68, market: 'stocks' },
  { symbol: 'NVDA',    price: 875.20, change: 22.40, changePercent: 2.63, market: 'stocks' },
  { symbol: 'GOLD',    price: 2312.40, change: -8.70, changePercent: -0.38, market: 'commodities' },
  { symbol: 'OIL/WTI', price: 82.14, change: 1.23, changePercent: 1.52, market: 'commodities' },
  { symbol: 'SOL/USD', price: 174.50, change: 5.80, changePercent: 3.44, market: 'crypto' },
  { symbol: 'USD/JPY', price: 151.23, change: 0.42, changePercent: 0.28, market: 'forex' },
  { symbol: 'TSLA',    price: 178.42, change: -4.28, changePercent: -2.34, market: 'stocks' },
  { symbol: 'XAU/USD', price: 2318.60, change: 12.40, changePercent: 0.54, market: 'commodities' },
];

// ── SIGNALS ─────────────────────────────────────────────────────────
export const signals: Signal[] = [
  {
    id: 's1',
    market: 'forex',
    symbol: 'EUR/USD',
    direction: 'BUY',
    entry: 1.0845,
    sl: 1.0790,
    tp1: 1.0920,
    tp2: 1.1000,
    tp3: 1.1080,
    status: 'Hit TP2',
    confidence: 87,
    notes: 'Strong confluence at key support zone. RSI divergence on 4H + weekly trend intact. Ideal risk:reward setup.',
    created_at: '2025-01-15T08:30:00Z',
    posted_by: 'ikbal-malik',
    rr: 2.8,
  },
  {
    id: 's2',
    market: 'crypto',
    symbol: 'BTC/USD',
    direction: 'BUY',
    entry: 65200,
    sl: 62800,
    tp1: 68000,
    tp2: 71500,
    tp3: 75000,
    status: 'Active',
    confidence: 82,
    notes: 'Weekly structure bullish. Accumulation phase near completion. On-chain metrics support continuation.',
    created_at: '2025-01-16T10:15:00Z',
    posted_by: 'ikbal-malik',
    rr: 3.2,
  },
  {
    id: 's3',
    market: 'stocks',
    symbol: 'NVDA',
    direction: 'BUY',
    entry: 840.00,
    sl: 812.00,
    tp1: 875.00,
    tp2: 910.00,
    tp3: 950.00,
    status: 'Hit TP1',
    confidence: 79,
    notes: 'AI infrastructure demand driving institutional accumulation. Earnings catalyst ahead.',
    created_at: '2025-01-14T14:00:00Z',
    posted_by: 'ikbal-malik',
    rr: 2.5,
  },
  {
    id: 's4',
    market: 'commodities',
    symbol: 'XAU/USD',
    direction: 'BUY',
    entry: 2280.00,
    sl: 2255.00,
    tp1: 2320.00,
    tp2: 2360.00,
    tp3: 2400.00,
    status: 'Hit TP3',
    confidence: 91,
    notes: 'Geopolitical risk premium + dollar weakness. Gold seasonality bullish Q1. Central bank buying continues.',
    created_at: '2025-01-10T09:00:00Z',
    posted_by: 'ikbal-malik',
    rr: 4.8,
  },
  {
    id: 's5',
    market: 'forex',
    symbol: 'GBP/JPY',
    direction: 'SELL',
    entry: 191.40,
    sl: 192.80,
    tp1: 189.50,
    tp2: 187.80,
    tp3: 185.50,
    status: 'Active',
    confidence: 74,
    notes: 'BOJ intervention risk rising. Overbought on daily. Reversal pattern at key resistance.',
    created_at: '2025-01-17T07:45:00Z',
    posted_by: 'ikbal-malik',
    rr: 2.1,
  },
  {
    id: 's6',
    market: 'crypto',
    symbol: 'ETH/USD',
    direction: 'SELL',
    entry: 3680,
    sl: 3820,
    tp1: 3500,
    tp2: 3320,
    tp3: 3100,
    status: 'Hit SL',
    confidence: 65,
    notes: 'Local top structure with negative funding. Trade did not play out — SL respected.',
    created_at: '2025-01-12T16:20:00Z',
    posted_by: 'ikbal-malik',
    rr: 2.0,
  },
  {
    id: 's7',
    market: 'stocks',
    symbol: 'AAPL',
    direction: 'BUY',
    entry: 182.50,
    sl: 178.00,
    tp1: 188.00,
    tp2: 193.00,
    tp3: 200.00,
    status: 'Closed',
    confidence: 83,
    notes: 'Services revenue growth + buyback support. Technical breakout from consolidation zone.',
    created_at: '2025-01-08T11:30:00Z',
    posted_by: 'ikbal-malik',
    rr: 3.0,
  },
  {
    id: 's8',
    market: 'commodities',
    symbol: 'OIL/WTI',
    direction: 'BUY',
    entry: 78.40,
    sl: 76.20,
    tp1: 81.50,
    tp2: 84.00,
    tp3: 87.50,
    status: 'Hit TP2',
    confidence: 77,
    notes: 'OPEC+ supply cuts + demand recovery narrative. Seasonal patterns support crude strength.',
    created_at: '2025-01-11T08:00:00Z',
    posted_by: 'ikbal-malik',
    rr: 2.6,
  },
];

// ── ANALYSES ─────────────────────────────────────────────────────────
export const analyses: Analysis[] = [
  {
    id: 'a1',
    title: 'The Dollar Cycle: What the DXY Is Telling Us',
    slug: 'dollar-cycle-dxy-analysis',
    excerpt: 'The US Dollar Index is at a critical juncture. Understanding the macro forces at play could be the difference between alpha and beta in the months ahead.',
    content: `## The Dollar at a Crossroads

The DXY has been consolidating around the 103–106 zone for an extended period. This type of compression historically precedes explosive directional moves. The question is: which way?

**Key Macro Drivers:**

1. **Fed Policy Trajectory** — Markets are pricing 2–3 rate cuts in 2025. If data disappoints this narrative, expect dollar strength to resume violently.

2. **Global Risk Appetite** — When risk-on sentiment dominates, USD typically weakens as capital flows to higher-beta assets. Watch equity VIX for signals.

3. **Euro Zone Divergence** — ECB is further along in its easing cycle. EUR/USD dynamics remain a primary DXY driver.

**Technical Confluence:**

The 200-week MA sits at 101.80. A decisive break below would signal a regime change. The 2022 peak at 114.78 remains distant but a critical reference.

**Our Positioning:** Mild USD bearish for Q1 2025, with hedges in place via commodity long exposure (gold, oil) and selective EM FX longs.`,
    author_id: 'ikbal-malik',
    created_at: '2025-01-15T12:00:00Z',
    read_time: 6,
    tags: ['Macro', 'Forex', 'DXY'],
  },
  {
    id: 'a2',
    title: 'Bitcoin\'s Halving Effect: Historical Patterns & 2025 Outlook',
    slug: 'bitcoin-halving-2025-outlook',
    excerpt: 'Every Bitcoin halving has preceded a significant bull run. The 2024 halving is 9 months behind us — the historical window for peak impact is opening now.',
    content: `## Post-Halving Dynamics

The April 2024 halving reduced block rewards from 6.25 to 3.125 BTC. Supply shock mechanics take 6–18 months to fully manifest in price.

**Historical Precedent:**

- 2012 Halving → 8,000% peak gain over 12 months
- 2016 Halving → 3,000% peak gain over 18 months  
- 2020 Halving → 600% peak gain over 12 months

Each cycle shows diminishing returns but still enormous gains from halving price levels.

**2025 Catalysts:**

1. **Spot ETF Demand** — BlackRock's IBIT and competing products absorbing 2–3x daily mined supply
2. **Institutional Adoption** — Pension fund allocation beginning in select jurisdictions
3. **Macro Tailwinds** — Rate cuts improving risk appetite globally

**Risk Factors:** Regulatory action, macro shock, ETF outflows if recession fears spike.

**Target Range:** $85,000–$120,000 by end of 2025, with deep corrections (20–35%) expected along the way.`,
    author_id: 'ikbal-malik',
    created_at: '2025-01-13T10:00:00Z',
    read_time: 8,
    tags: ['Crypto', 'Bitcoin', 'Macro'],
  },
  {
    id: 'a3',
    title: 'Gold\'s Structural Bull Market: The New Paradigm',
    slug: 'gold-structural-bull-market-2025',
    excerpt: 'Central banks bought a record 1,037 tonnes of gold in 2023. This de-dollarization trend is the most powerful structural force in commodities today.',
    content: `## A New Gold Paradigm

Gold's breakout above $2,100 — a level that resisted for four years — is not a blip. It marks a regime change driven by forces more durable than any Fed pivot.

**Structural Drivers:**

1. **Central Bank Buying** — Emerging market central banks are diversifying reserves away from USD. China, India, Poland, Czechia leading purchases.

2. **De-dollarization** — BRICS+ nations exploring alternative settlement mechanisms. Gold is the neutral reserve asset.

3. **Fiscal Dominance** — US debt at $34T+ with no credible fiscal consolidation path. Long-term dollar debasement thesis intact.

**Technical Picture:**

Price action remains constructive. Each pullback is shallower. The 2011 peak at $1,920 is now structural support.

**Target:** $2,500–$2,800 remains our 12–18 month target with conviction.`,
    author_id: 'ikbal-malik',
    created_at: '2025-01-10T09:00:00Z',
    read_time: 7,
    tags: ['Commodities', 'Gold', 'Macro'],
  },
];

// ── TESTIMONIALS ─────────────────────────────────────────────────────
export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote: 'The signal precision is unlike anything I\'ve experienced. Three consecutive TP3 hits in a month — the methodology is clearly institutional-grade.',
    persona: 'Proprietary Trader',
    location: 'Dubai, UAE',
    created_at: '2025-01-10T00:00:00Z',
  },
  {
    id: 't2',
    quote: 'The Academy restructured how I think about risk. The R:R framework alone added 2 percentage points to my monthly returns within weeks.',
    persona: 'Portfolio Manager',
    location: 'Singapore',
    created_at: '2025-01-08T00:00:00Z',
  },
  {
    id: 't3',
    quote: 'SB TRADEX is the only platform where I feel the analysis is genuinely forward-looking, not backward-rationalizing.',
    persona: 'Hedge Fund Analyst',
    location: 'London, UK',
    created_at: '2025-01-05T00:00:00Z',
  },
  {
    id: 't4',
    quote: 'Ikbal\'s macro perspective cuts through noise. The dollar and gold calls in Q4 were prescient. Converted me from a skeptic to a subscriber for life.',
    persona: 'Independent Investor',
    location: 'Mumbai, India',
    created_at: '2025-01-03T00:00:00Z',
  },
  {
    id: 't5',
    quote: 'The community quality alone justifies the cost. Serious, disciplined traders only. No noise, no hype. Just precision.',
    persona: 'Quant Researcher',
    location: 'New York, USA',
    created_at: '2024-12-28T00:00:00Z',
  },
  {
    id: 't6',
    quote: 'I\'ve spent years searching for a platform this rigorous. The win rate speaks for itself. The education is a bonus that keeps compounding.',
    persona: 'Commodity Trader',
    location: 'Riyadh, KSA',
    created_at: '2024-12-20T00:00:00Z',
  },
];

// ── PLANS ─────────────────────────────────────────────────────────────
export const plans: Plan[] = [
  {
    id: 'p1',
    name: 'Observer',
    tier: 'Observer',
    price_cents: 0,
    currency: 'USD',
    features: [
      'Market ticker feed',
      '2 signals per month',
      'Basic market overview',
      'Academy intro module (free)',
      'Community access',
    ],
    highlight: false,
  },
  {
    id: 'p2',
    name: 'Strategist',
    tier: 'Strategist',
    price_cents: 9700,
    currency: 'USD',
    features: [
      'All Observer features',
      'Unlimited precision signals',
      'Full signal history & analytics',
      'Live market dashboard',
      'Full Academy access (10 modules)',
      'Weekly macro analysis reports',
      'Priority support',
    ],
    highlight: true,
  },
  {
    id: 'p3',
    name: 'Architect',
    tier: 'Architect',
    price_cents: 24700,
    currency: 'USD',
    features: [
      'All Strategist features',
      'Direct 1:1 strategy sessions with Ikbal',
      'Private signal channel (pre-public)',
      'Portfolio review & optimization',
      'Custom market alerts',
      'Exclusive research reports',
      'VIP community access',
      'Quarterly market outlook call',
    ],
    highlight: false,
  },
];

// ── MODULES & LESSONS ─────────────────────────────────────────────────
export const modules: Module[] = [
  { id: 'm1', title: 'Foundations of Market Structure', order: 1, is_premium: false, lesson_count: 5, description: 'Master the core principles that govern all financial markets. The bedrock of elite trading.' },
  { id: 'm2', title: 'Risk Management & Position Sizing', order: 2, is_premium: false, lesson_count: 4, description: 'Survival is the prerequisite to success. Learn the math that separates pros from amateurs.' },
  { id: 'm3', title: 'Technical Analysis: Beyond the Basics', order: 3, is_premium: true, lesson_count: 8, description: 'Advanced chart patterns, confluence, and institutional order flow concepts.' },
  { id: 'm4', title: 'Macro Economics for Traders', order: 4, is_premium: true, lesson_count: 6, description: 'Understanding central banks, interest rates, and global capital flows.' },
  { id: 'm5', title: 'Forex: The Currency Battlefield', order: 5, is_premium: true, lesson_count: 7, description: 'Deep dive into major, minor, and exotic pairs. Session dynamics and intermarket analysis.' },
  { id: 'm6', title: 'Crypto: On-Chain Intelligence', order: 6, is_premium: true, lesson_count: 6, description: 'Blockchain data, funding rates, and on-chain metrics for institutional-grade crypto analysis.' },
  { id: 'm7', title: 'The Architect\'s Signal Framework', order: 7, is_premium: true, lesson_count: 5, description: 'Ikbal\'s proprietary framework for generating, validating, and executing high-conviction signals.' },
  { id: 'm8', title: 'Portfolio Construction & Wealth Architecture', order: 8, is_premium: true, lesson_count: 6, description: 'Beyond single trades: building a multi-asset portfolio designed for compounding wealth.' },
];

export const lessons: Lesson[] = [
  { id: 'l1', module_id: 'm1', title: 'Why Markets Move: Supply, Demand & Liquidity', slug: 'why-markets-move', content: '# Why Markets Move\n\nAt the most fundamental level...', order: 1, is_locked: false, duration: 18 },
  { id: 'l2', module_id: 'm1', title: 'Support, Resistance & Market Memory', slug: 'support-resistance-market-memory', content: '# Support & Resistance\n\nMarkets have memory...', order: 2, is_locked: false, duration: 22 },
  { id: 'l3', module_id: 'm1', title: 'Trends: Anatomy of Price Movement', slug: 'trends-anatomy', content: '# Trend Analysis\n\nA trend is...', order: 3, is_locked: false, duration: 15 },
  { id: 'l4', module_id: 'm1', title: 'Timeframe Analysis: The Multi-Chart Approach', slug: 'timeframe-analysis', content: '# Timeframe Analysis...', order: 4, is_locked: false, duration: 20 },
  { id: 'l5', module_id: 'm1', title: 'Volume: The Market\'s Heartbeat', slug: 'volume-market-heartbeat', content: '# Volume Analysis...', order: 5, is_locked: false, duration: 16 },
  { id: 'l6', module_id: 'm2', title: 'The 1% Rule: Preserving Your Capital', slug: 'one-percent-rule', content: '# The 1% Rule...', order: 1, is_locked: false, duration: 14 },
  { id: 'l7', module_id: 'm2', title: 'Risk:Reward Ratios Explained', slug: 'risk-reward-ratios', content: '# Risk Reward...', order: 2, is_locked: false, duration: 19 },
  { id: 'l8', module_id: 'm3', title: 'Order Blocks & Institutional Footprints', slug: 'order-blocks-institutional', content: '# Order Blocks...', order: 1, is_locked: true, duration: 28 },
  { id: 'l9', module_id: 'm7', title: 'The SB TRADEX Signal Checklist', slug: 'signal-checklist', content: '# Signal Checklist...', order: 1, is_locked: true, duration: 35 },
];

// ── MARKET DATA ────────────────────────────────────────────────────────
export const marketIndices: MarketIndex[] = [
  { symbol: 'SPX', name: 'S&P 500', price: 4847.60, change: 23.40, changePercent: 0.49 },
  { symbol: 'NDX', name: 'Nasdaq 100', price: 17126.70, change: 142.30, changePercent: 0.84 },
  { symbol: 'DJI', name: 'Dow Jones', price: 38109.40, change: -82.10, changePercent: -0.22 },
  { symbol: 'FTSE', name: 'FTSE 100', price: 7635.20, change: 18.40, changePercent: 0.24 },
  { symbol: 'DAX', name: 'DAX 40', price: 16751.40, change: 95.20, changePercent: 0.57 },
  { symbol: 'N225', name: 'Nikkei 225', price: 36159.30, change: -234.10, changePercent: -0.64 },
];

export const forexPairs: ForexPair[] = [
  { pair: 'EUR/USD', bid: 1.0869, ask: 1.0871, change: 0.0034, changePercent: 0.31, spread: 0.2 },
  { pair: 'GBP/USD', bid: 1.2639, ask: 1.2641, change: -0.0018, changePercent: -0.14, spread: 0.2 },
  { pair: 'USD/JPY', bid: 151.21, ask: 151.23, change: 0.42, changePercent: 0.28, spread: 0.2 },
  { pair: 'USD/CHF', bid: 0.8821, ask: 0.8823, change: -0.0012, changePercent: -0.14, spread: 0.2 },
  { pair: 'AUD/USD', bid: 0.6521, ask: 0.6523, change: 0.0028, changePercent: 0.43, spread: 0.2 },
  { pair: 'USD/CAD', bid: 1.3441, ask: 1.3443, change: -0.0014, changePercent: -0.10, spread: 0.2 },
  { pair: 'NZD/USD', bid: 0.6089, ask: 0.6091, change: 0.0019, changePercent: 0.31, spread: 0.2 },
  { pair: 'EUR/GBP', bid: 0.8598, ask: 0.8600, change: 0.0008, changePercent: 0.09, spread: 0.2 },
  { pair: 'EUR/JPY', bid: 164.38, ask: 164.42, change: 0.82, changePercent: 0.50, spread: 0.4 },
  { pair: 'GBP/JPY', bid: 191.18, ask: 191.24, change: -0.48, changePercent: -0.25, spread: 0.6 },
];

// ── CANDLESTICK CHART DATA ─────────────────────────────────────────────
export function generateCandleData(count: number = 60) {
  const candles = [];
  let time = Math.floor(Date.now() / 1000) - count * 3600;
  let price = 67000;

  for (let i = 0; i < count; i++) {
    const open = price;
    const change = (Math.random() - 0.48) * 800;
    const close = open + change;
    const high = Math.max(open, close) + Math.random() * 400;
    const low = Math.min(open, close) - Math.random() * 400;

    candles.push({
      time,
      open: Math.round(open * 100) / 100,
      high: Math.round(high * 100) / 100,
      low: Math.round(low * 100) / 100,
      close: Math.round(close * 100) / 100,
    });

    price = close;
    time += 3600;
  }

  return candles;
}
