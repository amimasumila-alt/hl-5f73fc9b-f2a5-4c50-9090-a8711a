import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';
import { marketIndices, forexPairs, tickerItems, generateCandleData } from '../data/seeds';
import { formatPrice, formatPercent, getChangeColor, getChangeBg } from '../utils/formatters';
import { Badge } from '../components/ui/Badge';
import { Ticker } from '../components/ui/Ticker';
import type { MarketIndex, ForexPair } from '../types';

/* ── LIVE CANDLE CHART ─────────────────────────────────────────── */
interface CandleData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

function CandleChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [candles] = useState<CandleData[]>(() => generateCandleData(80));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const pad = { top: 20, right: 16, bottom: 32, left: 60 };
    const chartW = W - pad.left - pad.right;
    const chartH = H - pad.top - pad.bottom;

    const highs = candles.map(c => c.high);
    const lows  = candles.map(c => c.low);
    const maxP  = Math.max(...highs);
    const minP  = Math.min(...lows);
    const range = maxP - minP || 1;

    const toX = (i: number) => pad.left + (i / (candles.length - 1)) * chartW;
    const toY = (p: number) => pad.top + (1 - (p - minP) / range) * chartH;

    ctx.clearRect(0, 0, W, H);

    // Grid lines
    ctx.setLineDash([2, 4]);
    ctx.strokeStyle = 'rgba(31,31,46,0.8)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
      const y = pad.top + (i / 5) * chartH;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(W - pad.right, y);
      ctx.stroke();
      const price = maxP - (i / 5) * range;
      ctx.fillStyle = '#3A3A4A';
      ctx.font = '10px JetBrains Mono, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(price.toFixed(0), pad.left - 8, y + 4);
    }
    ctx.setLineDash([]);

    // Candles
    const candleW = Math.max(2, (chartW / candles.length) * 0.6);
    candles.forEach((c, i) => {
      const x  = toX(i);
      const isBull = c.close >= c.open;
      const col = isBull ? '#00FF9F' : '#FF0A3E';
      const colFill = isBull ? 'rgba(0,255,159,0.15)' : 'rgba(255,10,62,0.15)';

      ctx.beginPath();
      ctx.moveTo(x, toY(c.high));
      ctx.lineTo(x, toY(c.low));
      ctx.strokeStyle = col;
      ctx.lineWidth = 1;
      ctx.stroke();

      const bodyTop = toY(Math.max(c.open, c.close));
      const bodyH   = Math.max(1, Math.abs(toY(c.open) - toY(c.close)));
      ctx.fillStyle = colFill;
      ctx.strokeStyle = col;
      ctx.lineWidth = 1;
      ctx.fillRect(x - candleW / 2, bodyTop, candleW, bodyH);
      ctx.strokeRect(x - candleW / 2, bodyTop, candleW, bodyH);
    });

    // Last price dashed line
    const lastClose = candles[candles.length - 1].close;
    const lastY = toY(lastClose);
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(197,162,62,0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad.left, lastY);
    ctx.lineTo(W - pad.right, lastY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#C5A23E';
    ctx.font = 'bold 10px JetBrains Mono, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(lastClose.toFixed(0), pad.left - 4, lastY + 4);
  }, [candles]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      aria-label="BTC/USD candlestick chart"
      role="img"
    />
  );
}

/* ── FEAR & GREED GAUGE ────────────────────────────────────────── */
function FearGreedGauge({ value = 68 }: { value?: number }) {
  const label =
    value <= 20 ? 'Extreme Fear' :
    value <= 40 ? 'Fear' :
    value <= 60 ? 'Neutral' :
    value <= 80 ? 'Greed' : 'Extreme Greed';

  const color =
    value <= 20 ? '#FF0A3E' :
    value <= 40 ? '#FF6B35' :
    value <= 60 ? '#C5A23E' :
    value <= 80 ? '#7ED321' : '#00FF9F';

  const angle = -135 + (value / 100) * 270;

  return (
    <div className="flex flex-col items-center gap-2">
      <svg viewBox="0 0 120 80" className="w-full max-w-[200px]" aria-label={`Fear & Greed Index: ${value} — ${label}`} role="img">
        <path d="M 10 70 A 50 50 0 0 1 110 70" stroke="#1F1F2E" strokeWidth="8" fill="none" strokeLinecap="round"/>
        <path
          d="M 10 70 A 50 50 0 0 1 110 70"
          stroke={color}
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${(value / 100) * 157} 157`}
          opacity="0.8"
        />
        <g transform={`rotate(${angle}, 60, 70)`}>
          <line x1="60" y1="70" x2="60" y2="28" stroke={color} strokeWidth="2" strokeLinecap="round"/>
          <circle cx="60" cy="70" r="4" fill={color}/>
        </g>
        <text x="60" y="62" textAnchor="middle" fill={color} fontSize="14" fontWeight="bold" fontFamily="JetBrains Mono">{value}</text>
      </svg>
      <span className="text-sm font-mono font-bold" style={{ color }}>{label}</span>
      <span className="text-[10px] text-[#3A3A4A] font-mono uppercase tracking-[0.2em]">Fear & Greed Index</span>
    </div>
  );
}

/* ── HEATMAP ───────────────────────────────────────────────────── */
const heatmapData = [
  { symbol: 'AAPL',  change: 1.68 },
  { symbol: 'NVDA',  change: 2.63 },
  { symbol: 'MSFT',  change: 0.91 },
  { symbol: 'GOOGL', change: -0.34 },
  { symbol: 'TSLA',  change: -2.34 },
  { symbol: 'AMZN',  change: 0.55 },
  { symbol: 'META',  change: 1.22 },
  { symbol: 'JPM',   change: 0.74 },
  { symbol: 'BAC',   change: -0.42 },
  { symbol: 'XOM',   change: 1.52 },
  { symbol: 'CVX',   change: 0.87 },
  { symbol: 'GS',    change: -0.61 },
];

function HeatmapCell({ symbol, change }: { symbol: string; change: number }) {
  const intensity = Math.min(Math.abs(change) / 3, 1);
  const bg = change >= 0
    ? `rgba(0,255,159,${0.08 + intensity * 0.18})`
    : `rgba(255,10,62,${0.08 + intensity * 0.18})`;
  const border = change >= 0 ? 'rgba(0,255,159,0.2)' : 'rgba(255,10,62,0.2)';
  const textColor = change >= 0 ? '#00FF9F' : '#FF0A3E';

  return (
    <div
      className="flex flex-col items-center justify-center rounded-md p-2 text-center aspect-square"
      style={{ background: bg, border: `1px solid ${border}` }}
    >
      <span className="text-[11px] font-mono font-bold text-[#E8E6E3]">{symbol}</span>
      <span className="text-[10px] font-mono font-semibold mt-0.5" style={{ color: textColor }}>
        {change >= 0 ? '+' : ''}{change.toFixed(2)}%
      </span>
    </div>
  );
}

/* ── LIVE DATA HOOKS ───────────────────────────────────────────── */
function useLiveIndices(initial: MarketIndex[]): MarketIndex[] {
  const [data, setData] = useState<MarketIndex[]>(initial);
  useEffect(() => {
    const id = setInterval(() => {
      setData(prev => prev.map(item => {
        const drift = (Math.random() - 0.499) * item.price * 0.0006;
        return {
          ...item,
          price: Math.max(0.01, item.price + drift),
          changePercent: item.changePercent + (Math.random() - 0.499) * 0.04,
        };
      }));
    }, 3500);
    return () => clearInterval(id);
  }, []);
  return data;
}

function useLiveForex(initial: ForexPair[]): ForexPair[] {
  const [data, setData] = useState<ForexPair[]>(initial);
  useEffect(() => {
    const id = setInterval(() => {
      setData(prev => prev.map(item => {
        const drift = (Math.random() - 0.499) * item.bid * 0.0004;
        return {
          ...item,
          bid: Math.max(0.0001, item.bid + drift),
          ask: Math.max(0.0001, item.ask + drift),
          changePercent: item.changePercent + (Math.random() - 0.499) * 0.03,
        };
      }));
    }, 3500);
    return () => clearInterval(id);
  }, []);
  return data;
}

/* ── PAGE ──────────────────────────────────────────────────────── */
export const MarketPage: React.FC = () => {
  const liveIndices = useLiveIndices(marketIndices);
  const liveForex   = useLiveForex(forexPairs);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setLastUpdate(new Date()), 3500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex-1 overflow-auto">
      {/* Live indicator */}
      <div className="border-b border-[#1F1F2E] bg-[#0A0A12] px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-[#3A3A4A] font-mono">
          <RefreshCw size={10} className="animate-spin" style={{ animationDuration: '3s' }} />
          Updated {lastUpdate.toLocaleTimeString()}
        </div>
        <Badge variant="green" pulse>Live Data</Badge>
      </div>

      <Ticker items={tickerItems} />

      <div className="p-6 grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* LEFT — Chart + Indices + Heatmap */}
        <div className="xl:col-span-2 flex flex-col gap-6">

          {/* Main chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-xl border border-[#1F1F2E] bg-[#111118] overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-[#1F1F2E] flex items-center justify-between">
              <div>
                <span className="font-display font-bold text-[#E8E6E3]">BTC / USD</span>
                <span className="text-xs text-[#3A3A4A] font-mono ml-3">1H · Candlestick</span>
              </div>
              <div className="text-right">
                <div className="font-mono font-bold text-[#E8E6E3]">$67,842</div>
                <div className="text-xs text-[#00FF9F] font-mono">+1.87%</div>
              </div>
            </div>
            <div className="h-64 md:h-80 p-3">
              <CandleChart />
            </div>
          </motion.div>

          {/* Global Indices */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-xl border border-[#1F1F2E] bg-[#111118] overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-[#1F1F2E]">
              <h2 className="font-display font-semibold text-[#E8E6E3]">Global Indices</h2>
            </div>
            <div className="divide-y divide-[#1F1F2E]">
              {liveIndices.map((idx: MarketIndex) => (
                <div key={idx.symbol} className="px-5 py-3 flex items-center justify-between hover:bg-[#1A1A25] transition-colors">
                  <div>
                    <span className="font-mono font-semibold text-sm text-[#E8E6E3]">{idx.symbol}</span>
                    <span className="text-xs text-[#3A3A4A] ml-3">{idx.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-sm text-[#E8E6E3]">
                      {idx.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className={`font-mono text-xs px-2 py-0.5 rounded ${getChangeBg(idx.changePercent)} ${getChangeColor(idx.changePercent)}`}>
                      {formatPercent(idx.changePercent)}
                    </span>
                    {idx.changePercent >= 0
                      ? <TrendingUp size={14} className="text-[#00FF9F]" />
                      : <TrendingDown size={14} className="text-[#FF0A3E]" />
                    }
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Heatmap */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-xl border border-[#1F1F2E] bg-[#111118] overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-[#1F1F2E]">
              <h2 className="font-display font-semibold text-[#E8E6E3]">Equity Heatmap</h2>
            </div>
            <div className="p-4 grid grid-cols-4 sm:grid-cols-6 gap-2">
              {heatmapData.map(item => (
                <HeatmapCell key={item.symbol} symbol={item.symbol} change={item.change} />
              ))}
            </div>
          </motion.div>
        </div>

        {/* RIGHT — Gauge + Forex + Crypto + Sessions */}
        <div className="flex flex-col gap-6">

          {/* Fear & Greed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-xl border border-[#1F1F2E] bg-[#111118] p-6"
          >
            <h2 className="font-display font-semibold text-[#E8E6E3] mb-6 text-center">Market Sentiment</h2>
            <FearGreedGauge value={68} />
          </motion.div>

          {/* Forex Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-xl border border-[#1F1F2E] bg-[#111118] overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-[#1F1F2E] flex items-center justify-between">
              <h2 className="font-display font-semibold text-[#E8E6E3]">Forex Pairs</h2>
              <Badge variant="gold">Live</Badge>
            </div>
            <div className="divide-y divide-[#1F1F2E] max-h-80 overflow-y-auto">
              {liveForex.map((pair: ForexPair) => (
                <div key={pair.pair} className="px-4 py-2.5 flex items-center justify-between hover:bg-[#1A1A25] transition-colors">
                  <div>
                    <div className="font-mono font-semibold text-xs text-[#E8E6E3]">{pair.pair}</div>
                    <div className="text-[10px] text-[#3A3A4A] font-mono">Spread: {pair.spread.toFixed(1)}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-xs text-[#E8E6E3]">{formatPrice(pair.bid)}</div>
                    <div className={`font-mono text-[10px] ${getChangeColor(pair.changePercent)}`}>
                      {formatPercent(pair.changePercent)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Crypto */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="rounded-xl border border-[#1F1F2E] bg-[#111118] overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-[#1F1F2E]">
              <h2 className="font-display font-semibold text-[#E8E6E3]">Crypto</h2>
            </div>
            <div className="divide-y divide-[#1F1F2E]">
              {tickerItems.filter(t => t.market === 'crypto').map(coin => (
                <div key={coin.symbol} className="px-4 py-3 flex items-center justify-between hover:bg-[#1A1A25] transition-colors">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-[rgba(197,162,62,0.08)] border border-[rgba(197,162,62,0.15)] flex items-center justify-center">
                      <span className="text-[9px] font-mono font-bold text-[#C5A23E]">
                        {coin.symbol.split('/')[0].slice(0, 2)}
                      </span>
                    </div>
                    <span className="font-mono text-sm font-semibold text-[#E8E6E3]">{coin.symbol}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-sm text-[#E8E6E3]">${formatPrice(coin.price)}</div>
                    <div className={`font-mono text-xs ${getChangeColor(coin.changePercent)}`}>
                      {formatPercent(coin.changePercent)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Session Clock */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-xl border border-[rgba(197,162,62,0.15)] bg-[rgba(197,162,62,0.04)] p-5"
          >
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#3A3A4A] font-mono mb-4">Trading Sessions</h3>
            <div className="flex flex-col gap-3">
              {[
                { name: 'London',   hours: '08:00–17:00 GMT', open: true },
                { name: 'New York', hours: '13:00–22:00 GMT', open: true },
                { name: 'Tokyo',    hours: '00:00–09:00 GMT', open: false },
                { name: 'Sydney',   hours: '22:00–07:00 GMT', open: false },
              ].map(s => (
                <div key={s.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${s.open ? 'bg-[#00FF9F] live-dot' : 'bg-[#3A3A4A]'}`} />
                    <span className="text-xs font-mono text-[#6B6B7B]">{s.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#3A3A4A]">{s.hours}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
