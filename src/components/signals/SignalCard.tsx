import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Target, Shield, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Signal } from '../../types';
import { Badge } from '../ui/Badge';
import { formatPrice, formatRelativeTime, getSignalStatusBg } from '../../utils/formatters';

interface SignalCardProps {
  signal: Signal;
}

function ConfidenceBar({ value }: { value: number }) {
  const color = value >= 80 ? '#00FF9F' : value >= 65 ? '#C5A23E' : '#FF0A3E';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1 bg-[#1F1F2E] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-xs font-mono font-medium" style={{ color }}>
        {value}%
      </span>
    </div>
  );
}

export const SignalCard: React.FC<SignalCardProps> = ({ signal }) => {
  const [expanded, setExpanded] = useState(false);
  const isBuy = signal.direction === 'BUY';
  const statusClass = getSignalStatusBg(signal.status);

  const tpHit = (tp: string) => {
    if (signal.status === 'Hit TP3') return true;
    if (signal.status === 'Hit TP2') return tp !== 'tp3';
    if (signal.status === 'Hit TP1') return tp === 'tp1';
    return false;
  };

  return (
    <div className="rounded-xl border border-[#1F1F2E] bg-[#111118] overflow-hidden hover:border-[rgba(197,162,62,0.20)] transition-all duration-300">
      {/* Header */}
      <button
        className="w-full text-left p-5 flex items-center gap-4"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        {/* Direction indicator */}
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 font-mono font-bold text-xs ${
          isBuy
            ? 'bg-[#00FF9F]/10 text-[#00FF9F] border border-[#00FF9F]/20'
            : 'bg-[#FF0A3E]/10 text-[#FF0A3E] border border-[#FF0A3E]/20'
        }`}>
          {signal.direction}
        </div>

        {/* Symbol & market */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-display font-bold text-[#E8E6E3]">{signal.symbol}</span>
            <Badge variant="muted" className="text-[10px]">
              {signal.market.toUpperCase()}
            </Badge>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${statusClass}`}>
              {signal.status}
            </span>
          </div>
          <div className="text-xs text-[#3A3A4A] font-mono mt-0.5">
            {formatRelativeTime(signal.created_at)}
          </div>
        </div>

        {/* Entry price */}
        <div className="text-right hidden sm:block">
          <div className="text-xs text-[#3A3A4A] font-mono mb-0.5">Entry</div>
          <div className="font-mono font-semibold text-[#E8E6E3]">{formatPrice(signal.entry)}</div>
        </div>

        {/* Confidence */}
        <div className="hidden md:block w-28">
          <div className="text-xs text-[#3A3A4A] font-mono mb-1">Confidence</div>
          <ConfidenceBar value={signal.confidence} />
        </div>

        {/* R:R */}
        {signal.rr && (
          <div className="text-right hidden lg:block">
            <div className="text-xs text-[#3A3A4A] font-mono mb-0.5">R:R</div>
            <div className="font-mono font-semibold text-[#C5A23E]">{signal.rr}×</div>
          </div>
        )}

        {/* Expand icon */}
        <div className="text-[#3A3A4A] ml-2 flex-shrink-0">
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      {/* Expanded details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-[#1F1F2E]">
              <div className="pt-5 grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
                {/* Entry */}
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#3A3A4A] font-mono mb-1">Entry</div>
                  <div className="font-mono font-bold text-[#E8E6E3]">{formatPrice(signal.entry)}</div>
                </div>

                {/* SL */}
                <div>
                  <div className="flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#3A3A4A] font-mono mb-1">
                    <Shield size={10} /> Stop Loss
                  </div>
                  <div className="font-mono font-bold text-[#FF0A3E]">{formatPrice(signal.sl)}</div>
                </div>

                {/* TP1 */}
                <div>
                  <div className="flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#3A3A4A] font-mono mb-1">
                    <Target size={10} /> TP1
                  </div>
                  <div className={`font-mono font-bold ${tpHit('tp1') ? 'text-[#00FF9F]' : 'text-[#E8E6E3]'}`}>
                    {formatPrice(signal.tp1)}
                    {tpHit('tp1') && ' ✓'}
                  </div>
                </div>

                {/* TP2 */}
                <div>
                  <div className="flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#3A3A4A] font-mono mb-1">
                    <Target size={10} /> TP2
                  </div>
                  <div className={`font-mono font-bold ${tpHit('tp2') ? 'text-[#00FF9F]' : 'text-[#E8E6E3]'}`}>
                    {formatPrice(signal.tp2)}
                    {tpHit('tp2') && ' ✓'}
                  </div>
                </div>
              </div>

              {/* TP3 & notes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#3A3A4A] font-mono mb-1">
                    <TrendingUp size={10} /> TP3 (Extended Target)
                  </div>
                  <div className={`font-mono font-bold ${tpHit('tp3') ? 'text-[#00FF9F]' : 'text-[#E8E6E3]'}`}>
                    {formatPrice(signal.tp3)}
                    {tpHit('tp3') && ' ✓'}
                  </div>
                </div>

                {signal.rr && (
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#3A3A4A] font-mono mb-1">Risk:Reward</div>
                    <div className="font-mono font-bold text-[#C5A23E]">{signal.rr}:1</div>
                  </div>
                )}
              </div>

              {/* Notes */}
              {signal.notes && (
                <div className="mt-4 p-4 rounded-lg bg-[#0A0A12] border border-[#1F1F2E]">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#3A3A4A] font-mono mb-2">Analysis Notes</div>
                  <p className="text-[#6B6B7B] text-sm leading-relaxed">{signal.notes}</p>
                </div>
              )}

              {/* Confidence mobile */}
              <div className="md:hidden mt-4">
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#3A3A4A] font-mono mb-2">Confidence Score</div>
                <ConfidenceBar value={signal.confidence} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
