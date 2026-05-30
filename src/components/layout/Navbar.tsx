import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Monogram, Wordmark } from '../visuals/Monogram';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

const navLinks = [
  { label: 'Platform', href: '/dashboard' },
  { label: 'Signals', href: '/signals' },
  { label: 'Market', href: '/market' },
  { label: 'Academy', href: '/academy' },
  { label: 'About', href: '/about' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-[rgba(5,5,5,0.92)] backdrop-blur-xl border-b border-[#1F1F2E]'
            : 'bg-transparent'
        )}
        role="banner"
      >
        <nav
          className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3" aria-label="SB TRADEX Home">
            <Monogram size={36} />
            <Wordmark size="sm" showParent={false} />
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {navLinks.map(link => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className={cn(
                    'px-4 py-2 rounded-md text-sm font-medium transition-all duration-200',
                    location.pathname === link.href
                      ? 'text-[#C5A23E] bg-[rgba(197,162,62,0.08)]'
                      : 'text-[#6B6B7B] hover:text-[#E8E6E3] hover:bg-[#1A1A25]'
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link to="/signup">
              <Button variant="gold" size="sm">Request Access</Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-[#6B6B7B] hover:text-[#E8E6E3]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-[rgba(5,5,5,0.98)] backdrop-blur-xl border-b border-[#1F1F2E] px-6 pb-6">
            <ul className="flex flex-col gap-1 mb-4" role="list">
              {navLinks.map(link => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className={cn(
                      'block px-4 py-3 rounded-md text-sm font-medium transition-all duration-200',
                      location.pathname === link.href
                        ? 'text-[#C5A23E] bg-[rgba(197,162,62,0.08)]'
                        : 'text-[#6B6B7B] hover:text-[#E8E6E3]'
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2">
              <Link to="/login">
                <Button variant="muted" size="md" className="w-full">Sign In</Button>
              </Link>
              <Link to="/signup">
                <Button variant="gold" size="md" className="w-full">Request Access</Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#C5A23E] focus:text-black focus:px-4 focus:py-2 focus:rounded focus:font-medium"
      >
        Skip to main content
      </a>
    </>
  );
};
