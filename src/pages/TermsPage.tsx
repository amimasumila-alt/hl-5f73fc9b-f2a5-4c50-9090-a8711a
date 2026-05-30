import React from 'react';
import { motion } from 'framer-motion';

const sections = [
  {
    title: '1. Acceptance of Terms',
    content: `By accessing or using SB TRADEX ("the Platform"), operated by IKTAJ GROUP, you agree to be bound by these Terms of Service. If you do not agree to these terms, you may not access the Platform.\n\nThese terms apply to all visitors, users, and others who access or use the Service.`,
  },
  {
    title: '2. Nature of the Service',
    content: `SB TRADEX provides market intelligence, trading signals, educational content, and financial analysis for informational and educational purposes only.\n\nNOTHING ON THIS PLATFORM CONSTITUTES FINANCIAL ADVICE, INVESTMENT ADVICE, TRADING ADVICE, OR ANY OTHER FORM OF PROFESSIONAL ADVICE. You should not make any financial decisions based solely on the information provided through the Platform without conducting your own independent research and consulting qualified financial professionals.`,
  },
  {
    title: '3. Risk Disclaimer',
    content: `Trading and investing in financial markets involves substantial risk of loss and is not suitable for all investors. Past performance, including the signal win rates published on the Platform, does not guarantee future results.\n\nYou may lose some or all of your invested capital. You should never trade with money you cannot afford to lose. Leverage can amplify both gains and losses significantly.\n\nSB TRADEX and IKTAJ GROUP accept no liability for any financial losses you may incur as a result of acting on information provided through the Platform.`,
  },
  {
    title: '4. Membership and Access',
    content: `Access to the Platform is granted upon approval of your application. We reserve the right to decline any application without providing a reason. Membership is personal and non-transferable.\n\nSubscriptions are billed monthly or annually as selected. Cancellations take effect at the end of the current billing period. We do not provide refunds for partial periods, except where required by applicable law.`,
  },
  {
    title: '5. Intellectual Property',
    content: `All content on SB TRADEX — including signals, analyses, educational materials, brand assets, and platform code — is the exclusive intellectual property of IKTAJ GROUP. Unauthorized reproduction, distribution, or commercial use of any content is strictly prohibited and may result in legal action.`,
  },
  {
    title: '6. User Conduct',
    content: `You agree not to: share your account credentials with third parties; redistribute signals or analysis from the Platform commercially; use the Platform for any unlawful purpose; attempt to reverse-engineer or compromise the Platform's security; engage in any conduct that harms other members or the Platform's reputation.`,
  },
  {
    title: '7. Limitation of Liability',
    content: `To the maximum extent permitted by applicable law, IKTAJ GROUP and SB TRADEX shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, loss of capital, or loss of data, arising from your use of or inability to use the Platform.`,
  },
  {
    title: '8. Governing Law',
    content: `These Terms shall be governed by and construed in accordance with the laws of the United Arab Emirates. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts of Dubai, UAE.`,
  },
  {
    title: '9. Changes to Terms',
    content: `We reserve the right to modify these Terms at any time. We will notify members of material changes via email. Continued use of the Platform after changes constitutes acceptance of the new Terms.`,
  },
  {
    title: '10. Contact',
    content: `For questions regarding these Terms, please contact us at: legal@iktajgroup.com\n\nIKTAJ GROUP\nDubai, United Arab Emirates`,
  },
];

export const TermsPage: React.FC = () => {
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
            <h1 className="font-display text-4xl font-bold text-[#E8E6E3] mb-4">Terms of Service</h1>
            <p className="text-[#3A3A4A] text-sm font-mono">Last updated: January 15, 2025 · Effective immediately</p>
          </div>

          <div className="rounded-xl border border-[rgba(197,162,62,0.15)] bg-[rgba(197,162,62,0.04)] p-6 mb-10">
            <p className="text-sm text-[#C5A23E] font-mono leading-relaxed">
              <strong>Important:</strong> SB TRADEX is an educational and informational platform. 
              Nothing herein constitutes financial advice. Markets involve risk. 
              Past performance does not guarantee future results.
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
