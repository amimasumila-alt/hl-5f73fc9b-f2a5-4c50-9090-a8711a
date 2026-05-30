import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { Particles } from '../visuals/Particles';
import { Monogram } from '../visuals/Monogram';
import { Button } from '../ui/Button';

export const HeroSection: React.FC = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };
  const itemVariants = {
    hidden:  { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] } },
  };

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg"
      aria-labelledby="hero-heading"
      style={{ background: 'linear-gradient(180deg, #050505 0%, #0A0A12 60%, #050505 100%)' }}
    >
      {/* Particle canvas */}
      <Particles count={48} />

      {/* Deep radial glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: [
            'radial-gradient(ellipse 70% 50% at 50% 65%, rgba(197,162,62,0.07) 0%, transparent 65%)',
            'radial-gradient(ellipse 40% 30% at 20% 20%, rgba(123,47,190,0.04) 0%, transparent 50%)',
            'radial-gradient(ellipse 30% 25% at 80% 80%, rgba(197,162,62,0.03) 0%, transparent 50%)',
          ].join(', '),
        }}
      />

      {/* Horizontal gold accent lines */}
      <div aria-hidden="true" className="absolute inset-x-0 top-1/3 pointer-events-none">
        <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(197,162,62,0.08) 30%, rgba(197,162,62,0.15) 50%, rgba(197,162,62,0.08) 70%, transparent 100%)' }} />
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-1/4 pointer-events-none">
        <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(197,162,62,0.04) 40%, rgba(197,162,62,0.08) 50%, rgba(197,162,62,0.04) 60%, transparent 100%)' }} />
      </div>

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={loaded ? 'visible' : 'hidden'}
      >
        {/* Monogram */}
        <motion.div
          variants={{
            hidden:  { opacity: 0, scale: 0.5, rotate: -10 },
            visible: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] } },
          }}
          className="flex justify-center mb-10"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full blur-2xl scale-150"
              style={{ background: 'radial-gradient(circle, rgba(197,162,62,0.2) 0%, transparent 70%)' }}
            />
            <Monogram size={88} />
          </div>
        </motion.div>

        {/* Label */}
        <motion.div variants={itemVariants} className="mb-5">
          <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.45em] text-[#C5A23E] font-mono font-light">
            <span className="w-8 h-px bg-[rgba(197,162,62,0.4)]" aria-hidden="true" />
            IKTAJ GROUP — Est. 2020
            <span className="w-8 h-px bg-[rgba(197,162,62,0.4)]" aria-hidden="true" />
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          id="hero-heading"
          variants={itemVariants}
          className="font-display font-bold leading-[1.0] mb-5"
          style={{ fontSize: 'clamp(3.5rem, 10vw, 7.5rem)', letterSpacing: '-0.03em' }}
        >
          <span style={{ color: '#E8E6E3' }}>SB</span>{' '}
          <span className="text-gradient-gold">TRADEX</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl font-light tracking-wide mb-3"
          style={{ color: '#6B6B7B' }}
        >
          Where Capital Meets Conviction
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-[11px] uppercase tracking-[0.35em] font-mono mb-14"
          style={{ color: '#3A3A4A' }}
        >
          Architect of Wealth &nbsp;·&nbsp; by IKTAJ GROUP
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link to="/signup">
            <Button
              variant="gold"
              size="lg"
              icon={<ArrowRight size={18} />}
              iconPosition="right"
              className="min-w-[220px] text-base py-4"
            >
              Enter The Platform
            </Button>
          </Link>
          <Link to="/signals">
            <Button
              variant="outline"
              size="lg"
              className="min-w-[180px] text-base py-4"
            >
              Live Signals
            </Button>
          </Link>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-8 md:gap-16"
        >
          {[
            { value: '87%',   label: 'Signal Win Rate',   sub: 'TP1 or better' },
            { value: '3.2×',  label: 'Avg Risk:Reward',   sub: '18-month avg' },
            { value: '2,400+', label: 'Active Members',   sub: '40+ countries' },
            { value: '4',     label: 'Asset Classes',      sub: 'FX · EQ · Crypto · Commod' },
          ].map(stat => (
            <div key={stat.label} className="text-center group">
              <div
                className="font-display font-bold text-3xl md:text-4xl mb-0.5 group-hover:text-[#D4B96A] transition-colors duration-300"
                style={{ color: '#C5A23E' }}
              >
                {stat.value}
              </div>
              <div className="text-xs font-medium mb-0.5" style={{ color: '#6B6B7B' }}>{stat.label}</div>
              <div className="text-[10px] font-mono" style={{ color: '#3A3A4A' }}>{stat.sub}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.6, delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <div className="h-10 w-px bg-gradient-to-b from-transparent to-[rgba(197,162,62,0.4)]" />
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={14} style={{ color: '#C5A23E', opacity: 0.6 }} />
        </motion.div>
        <span className="text-[9px] uppercase tracking-[0.4em] font-mono" style={{ color: '#3A3A4A' }}>
          Scroll
        </span>
      </motion.div>
    </section>
  );
};
