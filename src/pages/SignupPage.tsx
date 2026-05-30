import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, User, ArrowRight, CheckSquare } from 'lucide-react';
import { Monogram, Wordmark } from '../components/visuals/Monogram';
import { Particles } from '../components/visuals/Particles';
import { Button } from '../components/ui/Button';
import { Input, Select } from '../components/ui/Input';

const hearAboutOptions = [
  { value: '', label: 'How did you hear about us?' },
  { value: 'social', label: 'Social Media' },
  { value: 'referral', label: 'Referral from Member' },
  { value: 'search', label: 'Search Engine' },
  { value: 'trading_group', label: 'Trading Community / Group' },
  { value: 'conference', label: 'Conference or Event' },
  { value: 'other', label: 'Other' },
];

export const SignupPage: React.FC = () => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [source, setSource] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !agreed) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center relative overflow-hidden p-6">
        <Particles count={20} />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 w-full max-w-md text-center"
        >
          <div className="rounded-2xl border border-[rgba(197,162,62,0.15)] bg-[rgba(17,17,24,0.85)] backdrop-blur-xl p-12">
            <div className="w-16 h-16 rounded-full border border-[rgba(197,162,62,0.4)] bg-[rgba(197,162,62,0.08)] flex items-center justify-center mx-auto mb-6 animate-gold-pulse">
              <CheckSquare size={28} className="text-[#C5A23E]" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#E8E6E3] mb-4">
              Access Requested
            </h2>
            <p className="text-[#6B6B7B] text-sm leading-relaxed mb-8">
              Your application has been received. SB TRADEX is selective by design — 
              our team will review your request within 24 hours.
            </p>
            <p className="text-xs text-[#3A3A4A] font-mono mb-8">
              Watch for an email from team@sbtradex.com
            </p>
            <Link to="/">
              <Button variant="outline" size="md">Return to Platform</Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center relative overflow-hidden p-6">
      <Particles count={25} />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(123,47,190,0.04) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="rounded-2xl border border-[rgba(197,162,62,0.15)] bg-[rgba(17,17,24,0.85)] backdrop-blur-xl p-10 shadow-[0_24px_64px_rgba(0,0,0,0.6)]">

          <div className="flex flex-col items-center mb-8">
            <Monogram size={48} className="mb-4" />
            <Wordmark size="md" className="items-center" />
          </div>

          <div className="text-center mb-8">
            <h1 className="font-display text-2xl font-bold text-[#E8E6E3] mb-2">Begin Your Ascent</h1>
            <p className="text-sm text-[#3A3A4A] font-mono">Applications reviewed within 24 hours</p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <Input
              label="Full Name"
              type="text"
              placeholder="Your name"
              value={name}
              onChange={e => setName(e.target.value)}
              icon={<User size={16} />}
              autoComplete="name"
              required
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              icon={<Mail size={16} />}
              autoComplete="email"
              required
            />

            <Select
              label="How did you hear about us?"
              options={hearAboutOptions}
              value={source}
              onChange={e => setSource(e.target.value)}
            />

            {/* Terms */}
            <label className="flex items-start gap-3 cursor-pointer group">
              <div
                className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                  agreed
                    ? 'bg-[rgba(197,162,62,0.15)] border-[rgba(197,162,62,0.5)]'
                    : 'border-[#1F1F2E] group-hover:border-[rgba(197,162,62,0.3)]'
                }`}
                onClick={() => setAgreed(!agreed)}
              >
                {agreed && <span className="text-[#C5A23E] text-xs">✓</span>}
              </div>
              <span className="text-xs text-[#3A3A4A] leading-relaxed">
                I agree to the{' '}
                <Link to="/terms" className="text-[#C5A23E] hover:text-[#D4B96A]">Terms of Service</Link>
                {' '}and{' '}
                <Link to="/privacy" className="text-[#C5A23E] hover:text-[#D4B96A]">Privacy Policy</Link>.
                I understand this platform provides educational content and market information, not financial advice.
              </span>
            </label>

            <Button
              type="submit"
              variant="gold"
              size="lg"
              loading={loading}
              disabled={!name || !email || !agreed}
              icon={<ArrowRight size={18} />}
              iconPosition="right"
              className="w-full mt-2"
            >
              Request Access
            </Button>
          </form>

          {/* Exclusivity note */}
          <div className="mt-6 p-4 rounded-lg bg-[rgba(197,162,62,0.04)] border border-[rgba(197,162,62,0.10)]">
            <p className="text-xs text-[#3A3A4A] font-mono text-center leading-relaxed">
              Applications are reviewed within 24 hours.<br />
              SB TRADEX is selective by design.
            </p>
          </div>

          <p className="text-center text-xs text-[#3A3A4A] mt-4 font-mono">
            Already a member?{' '}
            <Link to="/login" className="text-[#C5A23E] hover:text-[#D4B96A] transition-colors">
              Enter The Vault
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
