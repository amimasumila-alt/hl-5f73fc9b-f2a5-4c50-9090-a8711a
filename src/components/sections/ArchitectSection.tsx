import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Award, Users, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

const stats = [
  { icon: TrendingUp, value: '12+', label: 'Years Trading' },
  { icon: Award, value: '87%', label: 'Signal Accuracy' },
  { icon: Users, value: '2,400+', label: 'Members' },
  { icon: Globe, value: '40+', label: 'Countries' },
];

export const ArchitectSection: React.FC = () => {
  return (
    <section className="py-28 px-6 bg-[#0A0A12] relative overflow-hidden" aria-labelledby="architect-heading">

      {/* Background accent */}
      <div
        className="absolute right-0 top-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(197,162,62,0.04) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Portrait / silhouette side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Abstract silhouette placeholder */}
          <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0 rounded-xl overflow-hidden border border-[#1F1F2E]">
            {/* Cinematic gradient bg */}
            <div className="absolute inset-0" style={{
              background: 'linear-gradient(135deg, #0A0A12 0%, #111118 40%, #0A0A12 100%)',
            }} />

            {/* Geometric silhouette */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 300 400" className="w-2/3 opacity-20" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Stylized geometric human form */}
                <circle cx="150" cy="80" r="50" stroke="#C5A23E" strokeWidth="1" />
                <rect x="90" y="140" width="120" height="160" rx="8" stroke="#C5A23E" strokeWidth="1" />
                <rect x="50" y="145" width="40" height="130" rx="6" stroke="#C5A23E" strokeWidth="1" />
                <rect x="210" y="145" width="40" height="130" rx="6" stroke="#C5A23E" strokeWidth="1" />
                <rect x="95" y="305" width="45" height="80" rx="6" stroke="#C5A23E" strokeWidth="1" />
                <rect x="160" y="305" width="45" height="80" rx="6" stroke="#C5A23E" strokeWidth="1" />
                {/* Chart line overlay */}
                <polyline points="60,320 90,280 120,295 150,240 180,260 210,210 240,230" stroke="#C5A23E" strokeWidth="1.5" strokeOpacity="0.6" fill="none" />
              </svg>
            </div>

            {/* Gold line accent */}
            <div className="absolute left-0 top-8 bottom-8 w-0.5 bg-gradient-to-b from-transparent via-[#C5A23E] to-transparent" />

            {/* Name overlay */}
            <div className="absolute bottom-8 left-8 right-8">
              <div className="text-xs uppercase tracking-[0.3em] text-[#C5A23E] font-mono mb-2">Founder & Chief Strategist</div>
              <div className="font-display text-2xl font-bold text-[#E8E6E3]">Ikbal Malik</div>
              <div className="text-[#6B6B7B] text-sm mt-1">IKTAJ GROUP</div>
            </div>
          </div>
        </motion.div>

        {/* Text side */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <span className="text-xs uppercase tracking-[0.4em] text-[#C5A23E] font-mono block mb-6">
            The Architect
          </span>

          <h2 id="architect-heading" className="font-display text-4xl md:text-5xl font-bold text-[#E8E6E3] mb-6 leading-tight">
            Built by a trader.<br />
            <span className="text-gradient-gold">For serious traders.</span>
          </h2>

          <p className="text-[#6B6B7B] leading-relaxed mb-6">
            Ikbal Malik is the founder of IKTAJ GROUP and the architect behind SB TRADEX. 
            With over a decade of live trading experience spanning Forex, Equities, Crypto, 
            and Commodities, his methodology is forged in real markets — not theory.
          </p>

          <p className="text-[#6B6B7B] leading-relaxed mb-8">
            SB TRADEX exists because Ikbal believed the tools and intelligence available 
            to institutional traders should be accessible to disciplined retail traders — 
            delivered with the precision and exclusivity those tools deserve.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-10">
            {stats.map(stat => (
              <div key={stat.label} className="flex items-center gap-3 p-4 rounded-lg border border-[#1F1F2E] bg-[#111118]">
                <div className="w-8 h-8 rounded-md bg-[rgba(197,162,62,0.08)] flex items-center justify-center">
                  <stat.icon size={16} className="text-[#C5A23E]" />
                </div>
                <div>
                  <div className="font-display font-bold text-[#E8E6E3]">{stat.value}</div>
                  <div className="text-xs text-[#3A3A4A] font-mono">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          <Link to="/about">
            <Button variant="outline">Read Full Story</Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
