import React from 'react';
import { cn } from '../../utils/cn';

type ButtonVariant = 'gold' | 'outline' | 'ghost' | 'muted' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const variantStyles: Record<ButtonVariant, string> = {
  gold: 'btn-gold-shimmer text-black font-semibold hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(197,162,62,0.2)] hover:shadow-[0_0_32px_rgba(197,162,62,0.4)]',
  outline: 'bg-transparent border border-[rgba(197,162,62,0.30)] text-[#C5A23E] hover:bg-[rgba(197,162,62,0.08)] hover:border-[rgba(197,162,62,0.5)] hover:scale-[1.02]',
  ghost: 'bg-transparent text-[#E8E6E3] hover:bg-[#1A1A25] hover:text-[#C5A23E] hover:scale-[1.01]',
  muted: 'bg-[#111118] border border-[#1F1F2E] text-[#6B6B7B] hover:border-[rgba(197,162,62,0.20)] hover:text-[#E8E6E3]',
  danger: 'bg-[#FF0A3E]/10 border border-[#FF0A3E]/30 text-[#FF0A3E] hover:bg-[#FF0A3E]/20',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs rounded-[4px]',
  md: 'px-6 py-3 text-sm rounded-[6px]',
  lg: 'px-8 py-4 text-base rounded-[6px]',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'ghost',
  size = 'md',
  loading = false,
  icon,
  iconPosition = 'left',
  className,
  children,
  disabled,
  ...props
}) => {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 cursor-pointer select-none',
        'disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {!loading && icon && iconPosition === 'left' && icon}
      {children}
      {!loading && icon && iconPosition === 'right' && icon}
    </button>
  );
};
