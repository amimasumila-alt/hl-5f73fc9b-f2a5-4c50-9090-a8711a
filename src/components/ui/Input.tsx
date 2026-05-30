import React from 'react';
import { cn } from '../../utils/cn';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  hint,
  icon,
  className,
  id,
  ...props
}) => {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-medium text-[#6B6B7B] uppercase tracking-[0.15em]"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6B7B]">
            {icon}
          </div>
        )}
        <input
          id={inputId}
          className={cn(
            'w-full bg-[#0A0A12] border border-[#1F1F2E] rounded-md px-4 py-3',
            'text-[#E8E6E3] placeholder-[#3A3A4A] text-sm',
            'transition-all duration-200',
            'focus:outline-none focus:border-[rgba(197,162,62,0.50)] focus:bg-[#111118]',
            'focus:shadow-[0_0_0_3px_rgba(197,162,62,0.08)]',
            icon && 'pl-10',
            error && 'border-[#FF0A3E]/50 focus:border-[#FF0A3E]',
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-[#FF0A3E]" role="alert">{error}</p>}
      {hint && !error && <p className="text-xs text-[#3A3A4A]">{hint}</p>}
    </div>
  );
};

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select: React.FC<SelectProps> = ({
  label,
  error,
  options,
  className,
  id,
  ...props
}) => {
  const selectId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="text-xs font-medium text-[#6B6B7B] uppercase tracking-[0.15em]"
        >
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={cn(
          'w-full bg-[#0A0A12] border border-[#1F1F2E] rounded-md px-4 py-3',
          'text-[#E8E6E3] text-sm cursor-pointer',
          'transition-all duration-200',
          'focus:outline-none focus:border-[rgba(197,162,62,0.50)]',
          error && 'border-[#FF0A3E]/50',
          className
        )}
        {...props}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value} className="bg-[#111118]">
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-[#FF0A3E]" role="alert">{error}</p>}
    </div>
  );
};
