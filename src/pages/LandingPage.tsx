import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroSection }        from '../components/sections/HeroSection';
import { WhatIsSection }      from '../components/sections/WhatIsSection';
import { ArchitectSection }   from '../components/sections/ArchitectSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { PricingSection }     from '../components/sections/PricingSection';
import { FAQSection }         from '../components/sections/FAQSection';
import { Ticker }             from '../components/ui/Ticker';
import { SignalCard }         from '../components/signals/SignalCard';
import { AnalysisCard }       from '../components/analysis/AnalysisCard';
import { Button }             from '../components/ui/Button';
import { tickerItems, signals, analyses, testimonials, plans, generateCandleData } from '../data/seeds';

/* ── MARKET PULSE CHART ─────────────────────────────────────────── */
function LiveCandleChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const candles = useRef(generateCandleData(60));
  const raf = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width  = canvas.offsetWidth  * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    let frame = 0;
    const draw = () => {
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      const cs = candles.current;

      // Tick new candle every 60 frames
      if (frame % 60 === 0 && cs.length > 0) {
        const last = cs[cs.length - 1];
        const drift = (Math.random() - 0.47) * 500;
        const open  = last.close;
        const close = Math.max(50000, open + drift);
        const high  = Math.max(open, close) + Math.random() * 200;
        const low   = Math.min(open, close) - Math.random() * 200;
        cs.push({ time: last.time + 3600, open, high, low, close });
        if (cs.length > 80) cs.shift();
      }

      const pad = { top: 16, right: 16, bottom: 28, left: 64 };
      const cW  = W - pad.left - pad.right;
      const cH  = H - pad.top  - pad.bottom;

      const maxP = Math.max(...cs.map(c => c.high));
      const minP = Math.min(...cs.map(c => c.low));
      const rng  = maxP - minP || 1;

      const toX = (i: number) => pad.left + (i / (cs.length - 1)) * cW;
      const toY = (p: number) => pad.top  + (1 - (p - minP) / rng) * cH;

      ctx.clearRect(0, 0, W, H);

      // Background gradient
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#0A0A12');
      bg.addColorStop(1, '#050505');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Grid
      ctx.setLineDash([2, 5]);
      ctx.strokeStyle = 'rgba(31,31,46,0.7)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const y = pad.top + (i / 4) * cH;
        ctx.beginPath();
        ctx.moveTo(pad.left, y);
        ctx.lineTo(W - pad.right, y);
        ctx.stroke();
        const price = maxP - (i / 4) * rng;
        ctx.fillStyle = '#3A3A4A';
        ctx.font = '10px JetBrains Mono, monospace';
        ctx.textAlign = 'right';
        ctx.fillText(price.toFixed(0), pad.left - 6, y + 4);
      }
      ctx.setLineDash([]);

      // Candles
      const cw = Math.max(2, (cW / cs.length) * 0.55);
      cs.forEach((c, i) => {
        const x    = toX(i);
        const bull = c.close >= c.open;
        const col  = bull ? '#00FF9F' : '#FF0A3E';

        ctx.beginPath();
        ctx.moveTo(x, toY(c.high));
        ctx.lineTo(x, toY(c.low));
        ctx.strokeStyle = col;
        ctx.lineWidth = 1;
        ctx.stroke();

        const bT = toY(Math.max(c.open, c.close));
        const bH = Math.max(1, Math.abs(toY(c.open) - toY(c.close)));
        ctx.fillStyle = bull ? 'rgba(0,255,159,0.2)' : 'rgba(255,10,62,0.2)';
        ctx.fillRect(x - cw / 2, bT, cw, bH);
        ctx.strokeStyle = col;
        ctx.lineWidth = 0.8;
        ctx.strokeRect(x - cw / 2, bT, cw, bH);
      });

      // Gold price line (last close)
      const lastY = toY(cs[cs.length - 1].close);
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = 'rgba(197,162,62,0.6)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, lastY);
      ctx.lineTo(W - pad.right, lastY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Price label pill
      const labelX = W - pad.right + 4;
      const price  = cs[cs.length - 1].close.toFixed(0);
      ctx.fillStyle = '#C5A23E';
      ctx.font = 'bold 9px JetBrains Mono, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`$${price}`, labelX, lastY + 4);

      frame++;
      raf.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      aria-label="BTC/USD live candlestick chart"
      role="img"
    />
  );
}

/* ── MARKET PULSE SECTION ───────────────────────────────────────── */
function MarketPulseSection() {
  return (
    <section className="py-28 px-6 bg-[#0A0A12] relative overflow-hidden" aria-labelledby="pulse-heading">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 50% 60% at 50% 50%, rgba(197,162,62,0.04) 0%, transparent 70%)' }}
      />
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[11px] uppercase tracking-[0.4em] text-[#C5A23E] font-mono">Live Market Intelligence</span>
          <h2 id="pulse-heading" className="font-display text-4xl md:text-5xl font-bold text-[#E8E6E3] mt-4 mb-4">
            The Market, Live
          </h2>
          <p className="text-[#6B6B7B] max-w-xl mx-auto">
            Institutional-grade charting married to real signal intelligence. 
            This is what your dashboard looks like.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="rounded-2xl border border-[rgba(197,162,62,0.15)] bg-[#0A0A12] overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.6)]"
        >
          {/* Chart topbar */}
          <div className="px-5 py-3 border-b border-[#1F1F2E] flex items-center justify-between bg-[#111118]">
            <div className="flex items-center gap-4">
              <span className="font-display font-bold text-[#E8E6E3]">BTC / USD</span>
              <span className="text-xs text-[#3A3A4A] font-mono">1H · Candlestick</span>
              <span className="flex items-center gap-1.5 text-[10px] font-mono text-[#00FF9F]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00FF9F] live-dot" />
                LIVE
              </span>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="font-mono font-bold text-lg text-[#E8E6E3]">$67,842</div>
                <div className="text-xs text-[#00FF9F] font-mono">▲ +1.87% (24h)</div>
              </div>
            </div>
          </div>

          {/* Chart area */}
          <div className="h-72 md:h-96">
            <LiveCandleChart />
          </div>

          {/* Chart footer with signal indicators */}
          <div className="px-5 py-3 border-t border-[#1F1F2E] bg-[#111118] flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-[rgba(0,255,159,0.3)] border border-[#00FF9F]" aria-hidden="true" />
              <span className="text-[10px] font-mono text-[#3A3A4A]">Bullish Candle</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-[rgba(255,10,62,0.3)] border border-[#FF0A3E]" aria-hidden="true" />
              <span className="text-[10px] font-mono text-[#3A3A4A]">Bearish Candle</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-px border-t border-dashed border-[#C5A23E]" aria-hidden="true" />
              <span className="text-[10px] font-mono text-[#3A3A4A]">Last Price</span>
            </div>
            <div className="ml-auto text-[10px] font-mono text-[#3A3A4A]">
              Simulated live data · Full charts in dashboard
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ── SIGNALS PREVIEW ────────────────────────────────────────────── */
function SignalsPreviewSection() {
  return (
    <section className="py-28 px-6 max-w-7xl mx-auto" aria-labelledby="signals-heading">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <span className="text-[11px] uppercase tracking-[0.4em] text-[#C5A23E] font-mono">Precision Intelligence</span>
        <h2 id="signals-heading" className="font-display text-4xl md:text-5xl font-bold text-[#E8E6E3] mt-4 mb-4">
          Today's Signals
        </h2>
        <p className="text-[#6B6B7B] max-w-xl mx-auto">
          Every signal includes defined entry, stop-loss, three take-profit targets, 
          confidence score, and full analysis notes.
        </p>
      </motion.div>

      <div className="flex flex-col gap-4 mb-10">
        {signals.slice(0, 3).map((signal, i) => (
          <motion.div
            key={signal.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <SignalCard signal={signal} />
          </motion.div>
        ))}
      </div>

      {/* Performance stats */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-3 gap-0 rounded-xl border border-[rgba(197,162,62,0.18)] bg-[rgba(197,162,62,0.04)] overflow-hidden mb-8"
      >
        {[
          { label: 'Total Signals', value: `${signals.length}` },
          { label: 'Win Rate (TP1+)', value: '87%' },
          { label: 'Avg Risk:Reward', value: '3.2×' },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className={`px-6 py-6 text-center ${i < 2 ? 'border-r border-[rgba(197,162,62,0.10)]' : ''}`}
          >
            <div className="font-display font-bold text-3xl text-[#C5A23E] mb-1">{stat.value}</div>
            <div className="text-[10px] text-[#3A3A4A] font-mono uppercase tracking-[0.2em]">{stat.label}</div>
          </div>
        ))}
      </motion.div>

      <div className="text-center">
        <Link to="/signup">
          <Button variant="gold" size="lg" icon={<ArrowRight size={18} />} iconPosition="right">
            Access All Signals
          </Button>
        </Link>
      </div>
    </section>
  );
}

/* ── ANALYSIS PREVIEW ───────────────────────────────────────────── */
function AnalysisPreviewSection() {
  return (
    <section className="py-28 px-6 bg-[#0A0A12]" aria-labelledby="analysis-heading">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-4"
        >
          <div>
            <span className="text-[11px] uppercase tracking-[0.4em] text-[#C5A23E] font-mono block mb-3">Market Intelligence</span>
            <h2 id="analysis-heading" className="font-display text-4xl md:text-5xl font-bold text-[#E8E6E3]">
              Latest Analysis
            </h2>
          </div>
          <Link to="/signup">
            <Button variant="outline" icon={<ArrowRight size={15} />} iconPosition="right">
              Full Library
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {analyses.map((analysis, i) => (
            <AnalysisCard key={analysis.id} analysis={analysis} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── AUTHORITY STRIP ────────────────────────────────────────────── */
function AuthorityStrip() {
  return (
    <div className="bg-[#0A0A12] border-y border-[#1F1F2E]">
      <div className="max-w-7xl mx-auto px-6 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span className="text-[10px] uppercase tracking-[0.35em] font-mono text-[#3A3A4A]">Live Market Feed</span>
        <span className="text-[10px] font-mono text-[#C5A23E] tracking-wide">
          Trusted by 2,400+ traders across 40+ countries
        </span>
      </div>
      <Ticker items={tickerItems} />
    </div>
  );
}

/* ── PAGE ───────────────────────────────────────────────────────── */
export const LandingPage: React.FC = () => {
  return (
    <main id="main-content">
      <HeroSection />
      <AuthorityStrip />
      <WhatIsSection />
      <ArchitectSection />
      <MarketPulseSection />
      <SignalsPreviewSection />
      <AnalysisPreviewSection />
      <TestimonialsSection testimonials={testimonials} />
      <PricingSection plans={plans} />
      <FAQSection />
    </main>
  );
};
