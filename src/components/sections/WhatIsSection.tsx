import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Crosshair, Building2 } from 'lucide-react';

const features = [
  {
    icon: Brain,
    number: '01',
    title: 'Market Intelligence',
    description: 'Institutional-grade macro analysis, sector rotation insight, and intermarket correlation data — synthesized into clear, actionable narrative. No noise. Just signal.',
    tag: 'MACRO · FUNDAMENTAL',
    color: '#7B2FBE',
  },
  {
    icon: Crosshair,
    number: '02',
    title: 'Precision Signals',
    description: 'High-conviction trade setups with defined entry, stop-loss, and three tiered take-profit levels. Every signal carries a confidence score and verified R:R ratio.',
    tag: 'TECHNICAL · QUANTITATIVE',
    color: '#C5A23E',
  },
  {
    icon: Building2,
    number: '03',
    title: 'Wealth Architecture',
    description: 'Beyond single trades — a framework for portfolio construction, risk allocation, and multi-asset strategy designed to compound capital systematically over time.',
    tag: 'PORTFOLIO · STRATEGY',
    color: '#00FF9F',
  },
];

export const WhatIsSection: React.FC = () => {
  return (
    <section className="py-28 px-6 max-w-7xl mx-auto" aria-labelledby="what-is-heading">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
        className="text-center mb-20"
      >
        <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-[#C5A23E] font-mono mb-5">
          The Platform
        </span>
        <h2
          id="what-is-heading"
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#E8E6E3] mb-6 leading-tight"
        >
          What is SB TRADEX?
        </h2>
        <p className="text-[#6B6B7B] max-w-2xl mx-auto text-lg leading-relaxed">
          An elite, invite-style platform built for traders who demand precision. 
          Not noise, not speculation — systematic, high-conviction market intelligence 
          from someone who has built real wealth through markets.
        </p>
      </motion.div>

      {/* Feature cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.13 }}
          >
            <div className="group relative h-full rounded-2xl border border-[#1F1F2E] bg-[#111118] p-8 overflow-hidden transition-all duration-400 hover:border-[rgba(197,162,62,0.25)] hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">

              {/* Faint number watermark */}
              <div
                className="absolute top-4 right-5 font-display font-bold leading-none select-none pointer-events-none"
                style={{ fontSize: '100px', color: 'rgba(197,162,62,0.04)' }}
                aria-hidden="true"
              >
                {feature.number}
              </div>

              {/* Top accent line */}
              <div
                className="absolute top-0 left-8 right-8 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: `linear-gradient(90deg, transparent, ${feature.color}40, transparent)` }}
                aria-hidden="true"
              />

              {/* Icon */}
              <div
                className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-7 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: `${feature.color}12`,
                  border: `1px solid ${feature.color}25`,
                }}
              >
                <feature.icon size={24} style={{ color: feature.color }} />
              </div>

              {/* Tag */}
              <span
                className="text-[10px] uppercase tracking-[0.35em] font-mono block mb-3"
                style={{ color: '#3A3A4A' }}
              >
                {feature.tag}
              </span>

              {/* Title */}
              <h3
                className="font-display text-xl font-bold mb-4 transition-colors duration-200"
                style={{ color: '#E8E6E3' }}
              >
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-[#6B6B7B] text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Bottom gold line on hover */}
              <div
                className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: `linear-gradient(90deg, transparent, ${feature.color}30, transparent)` }}
                aria-hidden="true"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Connector: The three pillars work together */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-16 text-center"
      >
        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[rgba(197,162,62,0.15)] bg-[rgba(197,162,62,0.04)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A23E] live-dot" aria-hidden="true" />
          <span className="text-xs text-[#6B6B7B] font-mono">
            Intelligence · Signals · Architecture — three pillars, one platform
          </span>
        </div>
      </motion.div>
    </section>
  );
};
