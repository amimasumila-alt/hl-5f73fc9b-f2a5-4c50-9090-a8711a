// ── ENUMS ──────────────────────────────────────────────────────────
export type Market = 'forex' | 'stocks' | 'crypto' | 'commodities';
export type Direction = 'BUY' | 'SELL';
export type SignalStatus = 'Active' | 'Hit TP1' | 'Hit TP2' | 'Hit TP3' | 'Hit SL' | 'Closed';
export type PlanTier = 'Observer' | 'Strategist' | 'Architect';
export type UserRole = 'user' | 'admin';

// ── MODELS ─────────────────────────────────────────────────────────
export interface Signal {
  id: string;
  market: Market;
  symbol: string;
  direction: Direction;
  entry: number;
  sl: number;
  tp1: number;
  tp2: number;
  tp3: number;
  status: SignalStatus;
  confidence: number;
  notes: string;
  created_at: string;
  posted_by: string;
  rr?: number;
}

export interface Analysis {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_url?: string;
  author_id: string;
  created_at: string;
  read_time?: number;
  tags?: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  persona: string;
  location: string;
  created_at: string;
}

export interface Plan {
  id: string;
  name: string;
  tier: PlanTier;
  price_cents: number;
  currency: string;
  features: string[];
  highlight: boolean;
}

export interface Module {
  id: string;
  title: string;
  order: number;
  is_premium: boolean;
  lesson_count?: number;
  description?: string;
}

export interface Lesson {
  id: string;
  module_id: string;
  title: string;
  slug: string;
  video_url?: string;
  content: string;
  order: number;
  is_locked: boolean;
  duration?: number;
}

export interface Profile {
  id: string;
  user_id: string;
  name: string;
  avatar_url?: string;
  role: UserRole;
  created_at: string;
}

export interface TickerItem {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  market: Market;
}

export interface StatCard {
  label: string;
  value: string;
  delta?: string;
  deltaPositive?: boolean;
  prefix?: string;
  suffix?: string;
}

export interface MarketIndex {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface ForexPair {
  pair: string;
  bid: number;
  ask: number;
  change: number;
  changePercent: number;
  spread: number;
}
