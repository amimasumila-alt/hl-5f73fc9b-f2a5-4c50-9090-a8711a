import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Globe, Users, Award, ArrowRight, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Monogram } from '../components/visuals/Monogram';

const timeline = [
  { year: '2012', title: 'First Trade', desc: 'Ikbal places his first live trade in Forex markets while studying engineering. Loses capital, gains irreplaceable market education.' },
  { year: '2015', title: 'Consistent Profitability', desc: 'After three years of rigorous study and iteration, achieves consistent monthly returns. Transitions to full-time trading.' },
  { year: '2018', title: 'Methodology Forged', desc: 'Develops the three-layer analysis framework — Macro Context, Technical Structure, Entry Precision — that underpins every SB TRADEX signal.' },
  { year: '2020', title: 'IKTAJ GROUP Founded', desc: 'Establishes IKTAJ GROUP with a mandate to architect systematic wealth frameworks accessible to disciplined traders globally.' },
  { year: '2022', title: 'SB TRADEX Launch', desc: 'Launches SB TRADEX as the intelligence arm of IKTAJ GROUP. First 200 members selected by invitation only.' },
  { year: '2024', title: 'Global Expansion', desc: '2,400+ members across 40+ countries. 87% signal win rate maintained over 18 months of transparent, auditable performance.' },
  { year: '2025', title: 'Architect Tier Debut', desc: 'Introduction of the Architect tier — 1:1 strategy sessions, pre-public signals, and portfolio architecture for elite members.' },
];

const values = [
  {
    icon: Target,
    title: 'Precision Over Volume',
    desc: 'We post fewer signals than any competitor. Every signal posted has passed a rigorous multi-layer framework. Quality is not negotiable.',
  },
  {
    icon: Globe,
    title: 'Full Transparency',
    desc: 'Every signal result — win or loss — is published in the archive. No cherry-picking. You can audit our entire history from day one.',
  },
  {
    icon: Award,
    title: 'Education-First',
    desc: 'We believe the best signal is one you understand. The Academy exists to build traders who comprehend the why, not just the what.',
  },
  {
    icon: Users,
    title: 'Selective by Design',
    desc: 'SB TRADEX will never be a mass-market product. Every member who joins raises the quality of the community. That is by design.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Hero */}
      <section className="relative pt-40 pb-24 px-6 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(197,162,62,0.06) 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="flex justify-center mb-8"
          >
            <Monogram size={72} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-xs uppercase tracking-[0.4em] text-[#C5A23E] font-mono">Est. 2020</span>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-[#E8E6E3] mt-4 mb-6">
              IKTAJ<br />
              <span className="text-gradient-gold">GROUP</span>
            </h1>
            <p className="text-xl text-[#6B6B7B] leading-relaxed max-w-2xl mx-auto">
              We exist at the intersection of market intelligence and systematic wealth architecture. 
              Built by a trader. For traders who are serious about compounding capital.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-6 bg-[#0A0A12]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs uppercase tracking-[0.4em] text-[#C5A23E] font-mono block mb-6">Our Mission</span>
            <h2 className="font-display text-4xl font-bold text-[#E8E6E3] mb-6 leading-tight">
              Engineered wealth.<br />Not luck.
            </h2>
            <p className="text-[#6B6B7B] leading-relaxed mb-6">
              The financial information ecosystem is saturated with noise, hindsight bias, and manufactured credibility. 
              IKTAJ GROUP was founded because we believe serious traders deserve better.
            </p>
            <p className="text-[#6B6B7B] leading-relaxed mb-8">
              SB TRADEX is the delivery mechanism for that belief — a platform where every piece of intelligence, 
              every signal, every lesson is created with one question: does this genuinely improve a trader's 
              ability to protect and compound capital?
            </p>
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-gradient-to-r from-[#C5A23E] to-transparent opacity-30" />
              <span className="text-xs text-[#3A3A4A] font-mono italic">Where Capital Meets Conviction</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { value: '12+', label: 'Years Live Trading', icon: TrendingUp },
              { value: '2,400+', label: 'Global Members', icon: Users },
              { value: '87%', label: 'Signal Win Rate', icon: Award },
              { value: '40+', label: 'Countries Reached', icon: Globe },
            ].map(stat => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#1F1F2E] bg-[#111118] p-6 flex flex-col gap-3"
              >
                <stat.icon size={20} className="text-[#C5A23E]" />
                <div className="font-display font-bold text-3xl text-[#E8E6E3]">{stat.value}</div>
                <div className="text-xs text-[#3A3A4A] font-mono uppercase tracking-[0.15em]">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6" aria-labelledby="timeline-heading">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-xs uppercase tracking-[0.4em] text-[#C5A23E] font-mono">The Journey</span>
            <h2 id="timeline-heading" className="font-display text-4xl font-bold text-[#E8E6E3] mt-4">
              From First Trade to IKTAJ GROUP
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[22px] top-0 bottom-0 w-px bg-gradient-to-b from-[#C5A23E] via-[rgba(197,162,62,0.3)] to-transparent" aria-hidden="true" />

            <div className="flex flex-col gap-10">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-6 pl-12 relative"
                >
                  {/* Dot */}
                  <div
                    className="absolute left-0 top-1 w-[44px] h-[44px] rounded-full border border-[rgba(197,162,62,0.4)] bg-[#050505] flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <span className="text-[10px] font-mono font-bold text-[#C5A23E]">
                      {item.year.slice(2)}
                    </span>
                  </div>

                  <div>
                    <div className="text-xs text-[#3A3A4A] font-mono mb-1">{item.year}</div>
                    <h3 className="font-display font-bold text-[#E8E6E3] mb-2">{item.title}</h3>
                    <p className="text-[#6B6B7B] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-[#0A0A12]" aria-labelledby="values-heading">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-xs uppercase tracking-[0.4em] text-[#C5A23E] font-mono">Principles</span>
            <h2 id="values-heading" className="font-display text-4xl font-bold text-[#E8E6E3] mt-4">
              What We Stand For
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-xl border border-[#1F1F2E] bg-[#111118] p-8 flex gap-5 hover:border-[rgba(197,162,62,0.20)] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[rgba(197,162,62,0.08)] border border-[rgba(197,162,62,0.15)] flex items-center justify-center flex-shrink-0 mt-1">
                  <val.icon size={20} className="text-[#C5A23E]" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-[#E8E6E3] mb-2">{val.title}</h3>
                  <p className="text-[#6B6B7B] text-sm leading-relaxed">{val.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center rounded-2xl border border-[rgba(197,162,62,0.20)] bg-[rgba(197,162,62,0.04)] p-12"
        >
          <Monogram size={48} className="mx-auto mb-6" />
          <h2 className="font-display text-3xl font-bold text-[#E8E6E3] mb-4">
            Ready to Enter the Vault?
          </h2>
          <p className="text-[#6B6B7B] mb-8 leading-relaxed">
            SB TRADEX accepts applications from serious traders and investors. 
            Your application will be reviewed within 24 hours.
          </p>
          <Link to="/signup">
            <Button variant="gold" size="lg" icon={<ArrowRight size={18} />} iconPosition="right">
              Request Access
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
};
