import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Sidebar, MobileNav } from './Sidebar';
import { DashboardTopbar } from './DashboardTopbar';

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Your trading command centre' },
  '/signals':   { title: 'Precision Signals', subtitle: 'Full signal archive with analytics' },
  '/market':    { title: 'Live Market', subtitle: 'Real-time prices and sentiment' },
  '/academy':   { title: "The Architect's Library", subtitle: 'Structured education from foundations to frameworks' },
  '/settings':  { title: 'Settings', subtitle: 'Manage your account and preferences' },
};

export const DashboardLayout: React.FC = () => {
  const navigate  = useNavigate();
  const location  = useLocation();
  const pageInfo  = pageTitles[location.pathname];

  return (
    <div className="flex h-screen bg-[#050505] overflow-hidden">
      {/* Desktop Sidebar */}
      <Sidebar onLogout={() => navigate('/login')} />

      {/* Main content area */}
      <main
        id="main-content"
        className="flex-1 flex flex-col overflow-hidden min-w-0"
        role="main"
      >
        {/* Topbar */}
        <DashboardTopbar
          title={pageInfo?.title}
          subtitle={pageInfo?.subtitle}
        />

        {/* Scrollable page content */}
        <div className="flex-1 overflow-auto pb-20 md:pb-0">
          <Outlet />
        </div>
      </main>

      {/* Mobile bottom navigation */}
      <MobileNav />
    </div>
  );
};
