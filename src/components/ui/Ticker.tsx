import React, { useEffect, useRef, useState } from 'react';
import type { TickerItem } from '../../types';
import { formatPrice, formatPercent } from '../../utils/formatters';

interface TickerProps {
  items: TickerItem[];
}

function useLiveTickerItems(initial: TickerItem[]): TickerItem[] {
  const [items, setItems] = useState<TickerItem[]>(initial);

  useEffect(() => {
    const id = setInterval(() => {
      setItems(prev => prev.map(item => {
        const drift = (Math.random() - 0.498) * item.price * 0.0006;
        const newPrice = Math.max(0.0001, item.price + drift);
        const newPct = item.changePercent + (Math.random() - 0.498) * 0.08;
        return { ...item, price: newPrice, changePercent: newPct };
      }));
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return items;
}

function TickerCell({ item }: { item: TickerItem }) {
  const isPos = item.changePercent >= 0;
  const [flash, setFlash] = useState(false);
  const prevPrice = useRef(item.price);

  useEffect(() => {
    if (prevPrice.current !== item.price) {
      setFlash(true);
      const t = setTimeout(() => setFlash(false), 500);
      prevPrice.current = item.price;
      return () => clearTimeout(t);
    }
  }, [item.price]);

  return (
    <div className="flex items-center gap-3 px-6 border-r border-[#1F1F2E] whitespace-nowrap select-none">
      <span className="text-[11px] font-mono font-medium text-[#6B6B7B] tracking-widest uppercase">
        {item.symbol}
      </span>
      <span
        className={`text-[12px] font-mono font-bold transition-colors duration-500 ${
          flash
            ? isPos ? 'text-[#00FF9F]' : 'text-[#FF0A3E]'
            : 'text-[#E8E6E3]'
        }`}
      >
        {formatPrice(item.price)}
      </span>
      <span
        className={`text-[11px] font-mono font-medium flex items-center gap-1 ${
          isPos ? 'text-[#00FF9F]' : 'text-[#FF0A3E]'
        }`}
      >
        {isPos ? '▲' : '▼'} {Math.abs(item.changePercent).toFixed(2)}%
      </span>
    </div>
  );
}

export const Ticker: React.FC<TickerProps> = ({ items }) => {
  const liveItems = useLiveTickerItems(items);
  const doubled   = [...liveItems, ...liveItems];

  return (
    <div
      className="relative overflow-hidden bg-[#0A0A12] border-y border-[#1F1F2E] py-2.5"
      role="marquee"
      aria-label="Live market prices"
      aria-live="polite"
    >
      {/* Fade left */}
      <div
        className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, #0A0A12, transparent)' }}
        aria-hidden="true"
      />
      {/* Fade right */}
      <div
        className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(270deg, #0A0A12, transparent)' }}
        aria-hidden="true"
      />

      <div className="ticker-track">
        {doubled.map((item, i) => (
          <TickerCell key={`${item.symbol}-${i}`} item={item} />
        ))}
      </div>
    </div>
  );
};
