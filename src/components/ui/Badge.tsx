import React from 'react';
import { cn } from '../../utils/cn';

type BadgeVariant = 'green' | 'red' | 'gold' | 'violet' | 'muted' | 'blue';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  pulse?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  green:  'bg-[#00FF9F]/10 text-[#00FF9F] border border-[#00FF9F]/20',
  red:    'bg-[#FF0A3E]/10 text-[#FF0A3E] border border-[#FF0A3E]/20',
  gold:   'bg-[rgba(197,162,62,0.12)] text-[#C5A23E] border border-[rgba(197,162,62,0.25)]',
  violet: 'bg-[#7B2FBE]/10 text-[#A855F7] border border-[#7B2FBE]/20',
  muted:  'bg-[#1A1A25] text-[#6B6B7B] border border-[#1F1F2E]',
  blue:   'bg-blue-500/10 text-blue-400 border border-blue-500/20',
};

export const Badge: React.FC<BadgeProps> = ({
  variant = 'muted',
  children,
  className,
  pulse = false,
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium font-mono tracking-wide',
        variantStyles[variant],
        className
      )}
    >
      {pulse && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full live-dot',
            variant === 'green' ? 'bg-[#00FF9F]' :
            variant === 'red' ? 'bg-[#FF0A3E]' : 'bg-[#C5A23E]'
          )}
        />
      )}
      {children}
    </span>
  );
};
