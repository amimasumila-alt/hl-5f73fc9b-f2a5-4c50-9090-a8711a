import React, { Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';

// Layouts
import { MarketingLayout } from './components/layout/MarketingLayout';
import { DashboardLayout } from './components/layout/DashboardLayout';

// Pages
import { LandingPage }   from './pages/LandingPage';
import { LoginPage }     from './pages/LoginPage';
import { SignupPage }    from './pages/SignupPage';
import { DashboardPage } from './pages/DashboardPage';
import { SignalsPage }   from './pages/SignalsPage';
import { MarketPage }    from './pages/MarketPage';
import { AcademyPage }  from './pages/AcademyPage';
import { SettingsPage }  from './pages/SettingsPage';
import { AboutPage }     from './pages/AboutPage';
import { TermsPage }     from './pages/TermsPage';
import { PrivacyPage }   from './pages/PrivacyPage';
import { NotFoundPage }  from './pages/NotFoundPage';

/* ── LOADER ─────────────────────────────────────────────────────── */
import { Monogram } from './components/visuals/Monogram';

function PageLoader() {
  return (
    <div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#050505]"
      role="status"
      aria-label="Loading SB TRADEX"
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 40% 30% at 50% 50%, rgba(197,162,62,0.06) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      {/* Monogram pulse */}
      <motion.div
        animate={{ opacity: [0.3, 1, 0.3], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Monogram size={72} />
      </motion.div>

      {/* Brand text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-6 text-center"
      >
        <div className="font-display font-bold text-xl text-[#E8E6E3] tracking-tight">
          SB <span className="text-[#C5A23E]">TRADEX</span>
        </div>
        <div className="text-[10px] uppercase tracking-[0.4em] text-[#3A3A4A] font-mono mt-1">
          by IKTAJ GROUP
        </div>
      </motion.div>

      {/* Loading bar */}
      <motion.div
        className="mt-8 w-32 h-px bg-[#1F1F2E] rounded-full overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          className="h-full bg-[#C5A23E] rounded-full"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </div>
  );
}

/* ── PAGE TRANSITION WRAPPER ─────────────────────────────────────── */
function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      style={{ willChange: 'opacity, transform' }}
    >
      {children}
    </motion.div>
  );
}

/* ── APP ─────────────────────────────────────────────────────────── */
export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Cinematic loader — dissolves after 1.8s
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <PageLoader />;

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* ── MARKETING / PUBLIC ─────────────────────────────── */}
          <Route element={<MarketingLayout />}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <LandingPage />
                </PageTransition>
              }
            />
            <Route
              path="/about"
              element={
                <PageTransition>
                  <AboutPage />
                </PageTransition>
              }
            />
            <Route
              path="/terms"
              element={
                <PageTransition>
                  <TermsPage />
                </PageTransition>
              }
            />
            <Route
              path="/privacy"
              element={
                <PageTransition>
                  <PrivacyPage />
                </PageTransition>
              }
            />
          </Route>

          {/* ── AUTH PAGES (standalone) ─────────────────────────── */}
          <Route
            path="/login"
            element={
              <PageTransition>
                <LoginPage />
              </PageTransition>
            }
          />
          <Route
            path="/signup"
            element={
              <PageTransition>
                <SignupPage />
              </PageTransition>
            }
          />

          {/* ── DASHBOARD (app shell) ────────────────────────────── */}
          <Route element={<DashboardLayout />}>
            <Route
              path="/dashboard"
              element={
                <PageTransition>
                  <DashboardPage />
                </PageTransition>
              }
            />
            <Route
              path="/signals"
              element={
                <PageTransition>
                  <SignalsPage />
                </PageTransition>
              }
            />
            <Route
              path="/market"
              element={
                <PageTransition>
                  <MarketPage />
                </PageTransition>
              }
            />
            <Route
              path="/academy"
              element={
                <PageTransition>
                  <AcademyPage />
                </PageTransition>
              }
            />
            <Route
              path="/settings"
              element={
                <PageTransition>
                  <SettingsPage />
                </PageTransition>
              }
            />
          </Route>

          {/* ── FALLBACK ─────────────────────────────────────────── */}
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
