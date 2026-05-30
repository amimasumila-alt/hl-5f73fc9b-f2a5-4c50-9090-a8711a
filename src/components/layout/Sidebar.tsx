import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, BarChart3, GraduationCap,
  Settings, ChevronLeft, ChevronRight, Globe, LogOut,
  Zap,
} from 'lucide-react';
import { Monogram, Wordmark } from '../visuals/Monogram';
import { cn } from '../../utils/cn';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: Zap,             label: 'Signals',   href: '/signals'   },
  { icon: Globe,           label: 'Market',    href: '/market'    },
  { icon: GraduationCap,  label: 'Academy',   href: '/academy'   },
  { icon: BarChart3,       label: 'About',     href: '/about'     },
];

const bottomItems = [
  { icon: Settings, label: 'Settings', href: '/settings' },
];

interface SidebarProps {
  onLogout?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onLogout }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside
      className={cn(
        'hidden md:flex flex-col bg-[#0A0A12] border-r border-[#1F1F2E] transition-all duration-300 relative',
        collapsed ? 'w-16' : 'w-60'
      )}
      role="navigation"
      aria-label="Dashboard navigation"
    >
      {/* Logo */}
      <div className={cn(
        'flex items-center gap-3 p-4 border-b border-[#1F1F2E] h-16',
        collapsed && 'justify-center'
      )}>
        <Monogram size={28} />
        {!collapsed && <Wordmark size="sm" showParent={false} />}
      </div>

      {/* Nav items */}
      <nav className="flex-1 p-3 flex flex-col gap-1 overflow-y-auto">
        {navItems.map(item => {
          const active = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn('sidebar-link', active && 'active', collapsed && 'justify-center px-2')}
              title={collapsed ? item.label : undefined}
              aria-current={active ? 'page' : undefined}
            >
              <item.icon size={18} className="flex-shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom items */}
      <div className="p-3 border-t border-[#1F1F2E] flex flex-col gap-1">
        {bottomItems.map(item => {
          const active = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn('sidebar-link', active && 'active', collapsed && 'justify-center px-2')}
              title={collapsed ? item.label : undefined}
            >
              <item.icon size={18} className="flex-shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}

        {onLogout && (
          <button
            onClick={onLogout}
            className={cn(
              'sidebar-link w-full text-[#FF0A3E]/70 hover:text-[#FF0A3E] hover:bg-[#FF0A3E]/5',
              collapsed && 'justify-center px-2'
            )}
            title={collapsed ? 'Sign Out' : undefined}
          >
            <LogOut size={18} className="flex-shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-[#1A1A25] border border-[#1F1F2E] rounded-full flex items-center justify-center text-[#6B6B7B] hover:text-[#C5A23E] hover:border-[rgba(197,162,62,0.3)] transition-all z-10"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  );
};

// Mobile Bottom Navigation
export const MobileNav: React.FC = () => {
  const location = useLocation();

  const mobileItems = navItems.slice(0, 4);

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[rgba(10,10,18,0.95)] backdrop-blur-xl border-t border-[#1F1F2E]"
      role="navigation"
      aria-label="Mobile navigation"
    >
      <div className="flex">
        {mobileItems.map(item => {
          const active = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                'flex-1 flex flex-col items-center gap-1 py-3 px-2 text-xs font-medium transition-all duration-200',
                active ? 'text-[#C5A23E]' : 'text-[#3A3A4A]'
              )}
              aria-current={active ? 'page' : undefined}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
        <Link
          to="/settings"
          className={cn(
            'flex-1 flex flex-col items-center gap-1 py-3 px-2 text-xs font-medium transition-all duration-200',
            location.pathname === '/settings' ? 'text-[#C5A23E]' : 'text-[#3A3A4A]'
          )}
        >
          <Settings size={20} />
          <span>Settings</span>
        </Link>
      </div>
    </nav>
  );
};
