import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CursorFX } from '../visuals/CursorFX';

export const MarketingLayout: React.FC = () => {
  return (
    <>
      <CursorFX />
      <Navbar />
      {/* pt-0 on landing page handled by hero taking full vh.
          Other pages get padding via their own top spacing. */}
      <main id="main-content" role="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};
