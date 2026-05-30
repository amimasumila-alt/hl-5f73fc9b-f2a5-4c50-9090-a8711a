import React from 'react';
import { Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Monogram } from '../visuals/Monogram';
import { Badge } from '../ui/Badge';

interface DashboardTopbarProps {
  title?: string;
  subtitle?: string;
}

export const DashboardTopbar: React.FC<DashboardTopbarProps> = ({ title, subtitle }) => {
  return (
    <div className="sticky top-0 z-30 border-b border-[#1F1F2E] bg-[rgba(5,5,5,0.95)] backdrop-blur-xl px-6 py-3 flex items-center justify-between h-16">
      {/* Mobile logo */}
      <Link to="/dashboard" className="flex items-center gap-2 md:hidden" aria-label="Dashboard home">
        <Monogram size={28} />
        <span className="font-display font-bold text-[#E8E6E3] text-sm">SB <span className="text-[#C5A23E]">TRADEX</span></span>
      </Link>

      {/* Desktop title */}
      {title && (
        <div className="hidden md:block">
          <h1 className="font-display font-bold text-[#E8E6E3]">{title}</h1>
          {subtitle && <p className="text-xs text-[#3A3A4A] font-mono">{subtitle}</p>}
        </div>
      )}
      {!title && <div className="hidden md:block" />}

      {/* Right actions */}
      <div className="flex items-center gap-3">
        <Badge variant="green" pulse className="hidden sm:inline-flex">Markets Open</Badge>

        {/* Notification bell */}
        <button
          className="relative w-9 h-9 rounded-lg border border-[#1F1F2E] bg-[#111118] flex items-center justify-center text-[#3A3A4A] hover:border-[rgba(197,162,62,0.3)] hover:text-[#C5A23E] transition-all duration-200"
          aria-label="Notifications"
        >
          <Bell size={16} />
          {/* Notification dot */}
          <span
            className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#C5A23E]"
            aria-label="3 unread notifications"
          />
        </button>

        {/* Avatar */}
        <Link to="/settings">
          <div className="w-9 h-9 rounded-full border border-[rgba(197,162,62,0.3)] bg-[rgba(197,162,62,0.08)] flex items-center justify-center cursor-pointer hover:border-[rgba(197,162,62,0.5)] transition-all duration-200">
            <span className="text-[#C5A23E] text-xs font-bold font-mono">IM</span>
          </div>
        </Link>
      </div>
    </div>
  );
};
