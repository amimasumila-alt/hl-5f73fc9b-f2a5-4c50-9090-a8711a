import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, MessageCircle, Video, Share2 } from 'lucide-react';
import { Monogram, Wordmark } from '../visuals/Monogram';

const footerLinks = {
  Platform: [
    { label: 'Signals', href: '/signals' },
    { label: 'Market', href: '/market' },
    { label: 'Academy', href: '/academy' },
    { label: 'Dashboard', href: '/dashboard' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'IKTAJ GROUP', href: '/about' },
    { label: 'Request Access', href: '/signup' },
    { label: 'Login', href: '/login' },
  ],
  Legal: [
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Risk Disclaimer', href: '/terms' },
  ],
};

const socials = [
  { icon: Share2, label: 'Twitter / X', href: '#' },
  { icon: Globe, label: 'LinkedIn', href: '#' },
  { icon: MessageCircle, label: 'Instagram', href: '#' },
  { icon: Video, label: 'YouTube', href: '#' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#1F1F2E] bg-[#050505]" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Monogram size={40} />
              <Wordmark size="sm" />
            </div>
            <p className="text-[#3A3A4A] text-sm leading-relaxed mb-6 max-w-xs">
              Elite trading intelligence for serious market participants.
              Where capital meets conviction — by IKTAJ GROUP.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-9 h-9 rounded-md border border-[#1F1F2E] flex items-center justify-center text-[#3A3A4A] hover:border-[rgba(197,162,62,0.3)] hover:text-[#C5A23E] transition-all duration-200"
                  aria-label={social.label}
                  rel="noopener noreferrer"
                >
                  <social.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-[10px] uppercase tracking-[0.3em] text-[#3A3A4A] font-mono mb-4">
                {category}
              </h3>
              <ul className="flex flex-col gap-2" role="list">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-[#6B6B7B] hover:text-[#C5A23E] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1F1F2E] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#3A3A4A] font-mono">
            © 2025 IKTAJ GROUP. All rights reserved.
          </p>
          <p className="text-[10px] text-[#1F1F2E] text-center md:text-right max-w-md leading-relaxed font-mono">
            Markets involve risk. Past performance does not guarantee future results.
            SB TRADEX does not provide financial advice. Trade responsibly.
          </p>
        </div>
      </div>
    </footer>
  );
};
