import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Plan } from '../../types';

import { Button } from '../ui/Button';

interface PricingSectionProps {
  plans: Plan[];
}

function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  const isHighlight = plan.highlight;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`relative flex flex-col h-full rounded-xl border p-8 transition-all duration-300 ${
        isHighlight
          ? 'border-[rgba(197,162,62,0.40)] bg-[#111118] shadow-[0_0_40px_rgba(197,162,62,0.10)]'
          : 'border-[#1F1F2E] bg-[#0A0A12] hover:border-[rgba(197,162,62,0.20)]'
      }`}
    >
      {/* Popular badge */}
      {isHighlight && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="flex items-center gap-1.5 bg-[#C5A23E] text-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide">
            <Zap size={10} />
            Most Popular
          </span>
        </div>
      )}

      {/* Tier */}
      <div className="mb-6">
        <div className="text-[10px] uppercase tracking-[0.4em] text-[#3A3A4A] font-mono mb-2">
          {plan.tier === 'Architect' ? 'VIP • EXCLUSIVE' : `TIER ${['Observer', 'Strategist', 'Architect'].indexOf(plan.tier) + 1}`}
        </div>
        <h3 className={`font-display text-2xl font-bold mb-1 ${isHighlight ? 'text-[#C5A23E]' : 'text-[#E8E6E3]'}`}>
          {plan.name}
        </h3>
      </div>

      {/* Price */}
      <div className="mb-8 pb-8 border-b border-[#1F1F2E]">
        {plan.price_cents === 0 ? (
          <div className="font-display text-4xl font-bold text-[#E8E6E3]">Free</div>
        ) : (
          <div>
            <span className="text-[#6B6B7B] text-sm align-top">$</span>
            <span className="font-display text-4xl font-bold text-[#E8E6E3]">
              {(plan.price_cents / 100).toFixed(0)}
            </span>
            <span className="text-[#6B6B7B] text-sm ml-1">/ month</span>
          </div>
        )}
      </div>

      {/* Features */}
      <ul className="flex-1 flex flex-col gap-3 mb-8" role="list">
        {plan.features.map(feature => (
          <li key={feature} className="flex items-start gap-3 text-sm text-[#6B6B7B]">
            <Check
              size={16}
              className={`flex-shrink-0 mt-0.5 ${isHighlight ? 'text-[#C5A23E]' : 'text-[#3A3A4A]'}`}
              aria-hidden="true"
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Link to="/signup">
        <Button
          variant={isHighlight ? 'gold' : 'outline'}
          size="md"
          className="w-full"
        >
          {plan.price_cents === 0 ? 'Start Free' : plan.tier === 'Architect' ? 'Apply for Access' : 'Get Started'}
        </Button>
      </Link>
    </motion.div>
  );
}

export const PricingSection: React.FC<PricingSectionProps> = ({ plans }) => {
  return (
    <section className="py-28 px-6 max-w-7xl mx-auto" aria-labelledby="pricing-heading">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-xs uppercase tracking-[0.4em] text-[#C5A23E] font-mono">Membership</span>
        <h2 id="pricing-heading" className="font-display text-4xl md:text-5xl font-bold text-[#E8E6E3] mt-4 mb-6">
          Choose Your Level
        </h2>
        <p className="text-[#6B6B7B] max-w-xl mx-auto">
          SB TRADEX is selective by design. Each tier unlocks a deeper level of intelligence and access.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {plans.map((plan, i) => (
          <PlanCard key={plan.id} plan={plan} index={i} />
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center text-[#3A3A4A] text-xs mt-10 font-mono"
      >
        Applications are reviewed within 24 hours. SB TRADEX is selective by design.
      </motion.p>
    </section>
  );
};
