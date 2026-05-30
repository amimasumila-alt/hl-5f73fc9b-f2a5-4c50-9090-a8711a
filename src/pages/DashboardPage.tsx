import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp, Activity, DollarSign,
  Zap, BookOpen, Globe, ArrowRight, Clock,
} from 'lucide-react';
import { Ticker } from '../components/ui/Ticker';
import { SignalCard } from '../components/signals/SignalCard';
import { AnalysisCard } from '../components/analysis/AnalysisCard';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { MiniChart, generateSparkline } from '../components/charts/MiniChart';
import { tickerItems, signals, analyses } from '../data/seeds';
import { Link } from 'react-router-dom';

const statCards = [
  {
    label: 'Portfolio Value',
    value: '$48,230',
    delta: '+$1,842',
    deltaPositive: true,
    icon: DollarSign,
    spark: generateSparkline(20, 'up'),
  },
  {
    label: 'Active Signals',
    value: String(signals.filter(s => s.status === 'Active').length),
    delta: '2 new today',
    deltaPositive: true,
    icon: Zap,
    spark: generateSparkline(20, 'up'),
  },
  {
    label: 'Win Rate (30d)',
    value: '89%',
    delta: '+2% vs last month',
    deltaPositive: true,
    icon: TrendingUp,
    spark: generateSparkline(20, 'up'),
  },
  {
    label: 'Avg Risk:Reward',
    value: '3.4×',
    delta: 'All time best',
    deltaPositive: true,
    icon: Activity,
    spark: generateSparkline(20, 'mixed'),
  },
];

type FilterTab = 'all' | 'forex' | 'crypto' | 'stocks' | 'commodities';

export const DashboardPage: React.FC = () => {
  const [filter, setFilter] = useState<FilterTab>('all');

  const filteredSignals = filter === 'all'
    ? signals
    : signals.filter(s => s.market === filter);

  const activeSignals = signals.filter(s => s.status === 'Active');

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="flex-1 overflow-auto">
      {/* Welcome banner */}
      <div className="border-b border-[#1F1F2E] bg-[#0A0A12] px-6 py-4 flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-[#E8E6E3] text-lg">
            {greeting}, Trader
          </h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00FF9F] live-dot" />
            <span className="text-xs text-[#3A3A4A] font-mono">
              Session Active · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/signals">
            <Button variant="gold" size="sm" icon={<Zap size={14} />}>All Signals</Button>
          </Link>
        </div>
      </div>

      {/* Ticker */}
      <Ticker items={tickerItems} />

      <div className="p-6 flex flex-col gap-8">

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-xl border border-[#1F1F2E] bg-[#111118] p-5 hover:border-[rgba(197,162,62,0.20)] transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-9 h-9 rounded-lg bg-[rgba(197,162,62,0.08)] flex items-center justify-center">
                  <card.icon size={17} className="text-[#C5A23E]" />
                </div>
                <MiniChart data={card.spark} positive={card.deltaPositive} />
              </div>
              <div className="font-display font-bold text-2xl text-[#E8E6E3] mb-1">{card.value}</div>
              <div className="text-xs text-[#3A3A4A] font-mono mb-2">{card.label}</div>
              <div className={`text-xs font-mono font-medium ${card.deltaPositive ? 'text-[#00FF9F]' : 'text-[#FF0A3E]'}`}>
                {card.delta}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Two column layout */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* Signals — 2/3 */}
          <div className="xl:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display font-bold text-[#E8E6E3]">Today's Precision Signals</h2>
                <p className="text-xs text-[#3A3A4A] font-mono mt-0.5">
                  {activeSignals.length} active • Last updated {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
              <Link to="/signals">
                <Button variant="ghost" size="sm" icon={<ArrowRight size={14} />} iconPosition="right">
                  All Signals
                </Button>
              </Link>
            </div>

            {/* Filter tabs */}
            <div className="flex gap-1 mb-4 p-1 bg-[#0A0A12] rounded-lg border border-[#1F1F2E] w-fit">
              {(['all', 'forex', 'crypto', 'stocks', 'commodities'] as FilterTab[]).map(tab => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-all duration-200 ${
                    filter === tab
                      ? 'bg-[#C5A23E] text-black'
                      : 'text-[#3A3A4A] hover:text-[#6B6B7B]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              {filteredSignals.slice(0, 4).map(signal => (
                <SignalCard key={signal.id} signal={signal} />
              ))}
            </div>
          </div>

          {/* Right column — 1/3 */}
          <div className="flex flex-col gap-6">

            {/* Quick Actions */}
            <div className="rounded-xl border border-[#1F1F2E] bg-[#111118] p-5">
              <h3 className="font-display font-semibold text-[#E8E6E3] mb-4 text-sm uppercase tracking-[0.1em]">
                Quick Actions
              </h3>
              <div className="flex flex-col gap-2">
                {[
                  { icon: Zap, label: 'View All Signals', href: '/signals', color: 'text-[#C5A23E]' },
                  { icon: Globe, label: 'Live Market Data', href: '/market', color: 'text-blue-400' },
                  { icon: BookOpen, label: 'Academy Lessons', href: '/academy', color: 'text-[#7B2FBE]' },
                  { icon: TrendingUp, label: 'Read Analysis', href: '/about', color: 'text-[#00FF9F]' },
                ].map(action => (
                  <Link
                    key={action.label}
                    to={action.href}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#1A1A25] transition-all duration-200 group"
                  >
                    <div className={`w-8 h-8 rounded-md bg-[#0A0A12] border border-[#1F1F2E] flex items-center justify-center ${action.color}`}>
                      <action.icon size={15} />
                    </div>
                    <span className="text-sm text-[#6B6B7B] group-hover:text-[#E8E6E3] transition-colors">{action.label}</span>
                    <ArrowRight size={12} className="ml-auto text-[#1F1F2E] group-hover:text-[#3A3A4A] transition-colors" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent Analysis */}
            <div className="rounded-xl border border-[#1F1F2E] bg-[#111118] p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold text-[#E8E6E3] text-sm uppercase tracking-[0.1em]">Latest Analysis</h3>
                <Link to="/academy">
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              </div>
              <div className="flex flex-col gap-4">
                {analyses.slice(0, 2).map(analysis => (
                  <div key={analysis.id} className="border-b border-[#1F1F2E] last:border-0 pb-4 last:pb-0">
                    <h4 className="text-sm font-medium text-[#E8E6E3] mb-1 line-clamp-2 hover:text-[#C5A23E] transition-colors cursor-pointer">
                      {analysis.title}
                    </h4>
                    <div className="flex items-center gap-2 text-xs text-[#3A3A4A] font-mono">
                      <Clock size={10} />
                      <span>{analysis.read_time} min read</span>
                      {analysis.tags?.[0] && (
                        <Badge variant="muted" className="text-[9px]">{analysis.tags[0]}</Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Signal performance summary */}
            <div className="rounded-xl border border-[rgba(197,162,62,0.15)] bg-[rgba(197,162,62,0.04)] p-5">
              <h3 className="font-display font-semibold text-[#C5A23E] text-sm uppercase tracking-[0.1em] mb-4">
                30-Day Performance
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Total Signals', value: String(signals.length) },
                  { label: 'Winners', value: String(signals.filter(s => ['Hit TP1','Hit TP2','Hit TP3'].includes(s.status)).length) },
                  { label: 'Win Rate', value: '87%' },
                  { label: 'Best RR', value: '4.8×' },
                ].map(s => (
                  <div key={s.label}>
                    <div className="text-[10px] text-[#3A3A4A] font-mono uppercase tracking-[0.2em] mb-1">{s.label}</div>
                    <div className="font-display font-bold text-[#E8E6E3]">{s.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Analysis grid */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-[#E8E6E3]">Market Analysis</h2>
            <Link to="/academy">
              <Button variant="ghost" size="sm" icon={<ArrowRight size={14} />} iconPosition="right">
                Full Library
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {analyses.map((a, i) => (
              <AnalysisCard key={a.id} analysis={a} index={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
