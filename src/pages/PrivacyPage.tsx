import React from 'react';
import { motion } from 'framer-motion';

const sections = [
  {
    title: '1. Information We Collect',
    content: `We collect information you provide directly: name, email address, trading preferences, and profile information when you create an account.\n\nWe automatically collect: usage data, pages visited, features used, device type, browser type, and IP address for security and analytics purposes.\n\nWe do NOT collect: camera, microphone, or any biometric data. We request no invasive device permissions.`,
  },
  {
    title: '2. How We Use Your Information',
    content: `We use your information to: provide and improve the Platform; send signals, analysis, and notifications based on your preferences; process payments and manage subscriptions; maintain security and prevent fraud; comply with legal obligations.\n\nWe do not sell your personal information to third parties. Full stop.`,
  },
  {
    title: '3. Data Storage and Security',
    content: `Your data is stored securely using Supabase infrastructure with Row Level Security (RLS) enabled. All data transmissions are encrypted using TLS 1.3.\n\nAccess to your account data is restricted to you and authorized IKTAJ GROUP personnel only. We implement industry-standard security practices including rate limiting, input validation, and secure authentication.`,
  },
  {
    title: '4. Cookies',
    content: `We use strictly necessary cookies for authentication and security. We use optional analytics cookies (with your consent) to understand how the Platform is used.\n\nYou can manage cookie preferences through your browser settings. Disabling strictly necessary cookies will prevent you from logging in.`,
  },
  {
    title: '5. Third-Party Services',
    content: `We use the following third-party services:\n\n• Supabase — Database and authentication\n• Stripe — Payment processing (we never see your full card details)\n• Vercel — Hosting and analytics\n\nEach third party has its own privacy policy governing their data practices.`,
  },
  {
    title: '6. Your Rights',
    content: `You have the right to: access your personal data; correct inaccurate data; request deletion of your account and data; export your data in a portable format; withdraw consent for non-essential data processing.\n\nTo exercise these rights, contact privacy@iktajgroup.com. We will respond within 30 days.`,
  },
  {
    title: '7. Data Retention',
    content: `We retain your account data for as long as your account is active. Upon account deletion, your personal data is removed within 30 days, except where required by law (e.g., financial transaction records may be retained for 7 years per applicable law).`,
  },
  {
    title: '8. Contact',
    content: `Data Protection Officer: privacy@iktajgroup.com\n\nIKTAJ GROUP\nDubai, United Arab Emirates`,
  },
];

export const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-12">
            <span className="text-xs uppercase tracking-[0.4em] text-[#C5A23E] font-mono block mb-4">Legal</span>
            <h1 className="font-display text-4xl font-bold text-[#E8E6E3] mb-4">Privacy Policy</h1>
            <p className="text-[#3A3A4A] text-sm font-mono">Last updated: January 15, 2025</p>
          </div>

          <div className="rounded-xl border border-[#1F1F2E] bg-[#111118] p-6 mb-10">
            <p className="text-sm text-[#6B6B7B] leading-relaxed">
              IKTAJ GROUP is committed to protecting your privacy. This policy explains what data we collect, 
              why we collect it, and how we protect it. We do not request camera, microphone, or invasive device permissions.
            </p>
          </div>

          <div className="flex flex-col gap-8">
            {sections.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="border-b border-[#1F1F2E] pb-8 last:border-0"
              >
                <h2 className="font-display font-bold text-[#E8E6E3] mb-4">{section.title}</h2>
                <div className="text-[#6B6B7B] text-sm leading-relaxed whitespace-pre-line">
                  {section.content}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
