import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Filter, Search } from 'lucide-react';
import { SignalCard } from '../components/signals/SignalCard';

import { Input } from '../components/ui/Input';
import { signals } from '../data/seeds';
import type { Market, Direction, SignalStatus } from '../types';

type MarketFilter = Market | 'all';
type DirectionFilter = Direction | 'all';
type StatusFilter = SignalStatus | 'all';

const marketOptions = ['all', 'forex', 'crypto', 'stocks', 'commodities'] as const;
const directionOptions = ['all', 'BUY', 'SELL'] as const;

// Compute stats
const totalSignals = signals.length;
const winners = signals.filter(s => ['Hit TP1','Hit TP2','Hit TP3'].includes(s.status)).length;
const winRate = Math.round((winners / totalSignals) * 100);
const avgRR = (signals.reduce((acc, s) => acc + (s.rr ?? 0), 0) / signals.filter(s => s.rr).length).toFixed(1);

export const SignalsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [market, setMarket] = useState<MarketFilter>('all');
  const [direction, setDirection] = useState<DirectionFilter>('all');
  const [status, setStatus] = useState<StatusFilter>('all');

  const filtered = useMemo(() => {
    return signals.filter(s => {
      if (market !== 'all' && s.market !== market) return false;
      if (direction !== 'all' && s.direction !== direction) return false;
      if (status !== 'all' && s.status !== status) return false;
      if (search && !s.symbol.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [search, market, direction, status]);

  return (
    <div className="flex-1 overflow-auto">
      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-0 border-b border-[#1F1F2E] bg-[#0A0A12]">
        {[
          { label: 'Total Signals', value: String(totalSignals) },
          { label: 'Win Rate (TP1+)', value: `${winRate}%` },
          { label: 'Avg Risk:Reward', value: `${avgRR}×` },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className={`px-6 py-4 text-center ${i < 2 ? 'border-r border-[#1F1F2E]' : ''}`}
          >
            <div className="font-display font-bold text-xl text-[#C5A23E]">{stat.value}</div>
            <div className="text-xs text-[#3A3A4A] font-mono mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="p-6">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          {/* Search */}
          <div className="flex-1">
            <Input
              placeholder="Search symbol..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              icon={<Search size={15} />}
            />
          </div>

          {/* Market filter */}
          <div className="flex gap-1 p-1 bg-[#0A0A12] rounded-lg border border-[#1F1F2E]">
            {marketOptions.map(m => (
              <button
                key={m}
                onClick={() => setMarket(m)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-all duration-200 ${
                  market === m
                    ? 'bg-[#C5A23E] text-black'
                    : 'text-[#3A3A4A] hover:text-[#6B6B7B]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Direction */}
          <div className="flex gap-1 p-1 bg-[#0A0A12] rounded-lg border border-[#1F1F2E]">
            {directionOptions.map(d => (
              <button
                key={d}
                onClick={() => setDirection(d)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                  direction === d
                    ? d === 'BUY' ? 'bg-[#00FF9F]/20 text-[#00FF9F] border border-[#00FF9F]/30'
                    : d === 'SELL' ? 'bg-[#FF0A3E]/20 text-[#FF0A3E] border border-[#FF0A3E]/30'
                    : 'bg-[#C5A23E] text-black'
                    : 'text-[#3A3A4A] hover:text-[#6B6B7B]'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Active filters info */}
        <div className="flex items-center gap-2 mb-4 text-xs text-[#3A3A4A] font-mono">
          <Filter size={12} />
          <span>Showing {filtered.length} of {totalSignals} signals</span>
          {(market !== 'all' || direction !== 'all' || search) && (
            <button
              onClick={() => { setMarket('all'); setDirection('all'); setSearch(''); setStatus('all'); }}
              className="text-[#C5A23E] hover:underline ml-2"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Signal list */}
        <div className="flex flex-col gap-3">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-[#3A3A4A] font-mono">
              No signals match your filters
            </div>
          ) : (
            filtered.map((signal, i) => (
              <motion.div
                key={signal.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <SignalCard signal={signal} />
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
