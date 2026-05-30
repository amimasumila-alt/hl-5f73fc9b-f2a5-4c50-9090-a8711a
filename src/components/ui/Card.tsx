import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  glass?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hover = false,
  glow = false,
  glass = false,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-xl border border-[#1F1F2E] bg-[#111118] p-6',
        hover && 'transition-all duration-300 hover:border-[rgba(197,162,62,0.25)] hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)]',
        glow && 'hover:shadow-[0_0_24px_rgba(197,162,62,0.12)]',
        glass && 'backdrop-blur-xl bg-[rgba(17,17,24,0.8)] border-[rgba(197,162,62,0.15)]',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
};
