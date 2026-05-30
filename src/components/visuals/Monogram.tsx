import React from 'react';

interface MonogramProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

export const Monogram: React.FC<MonogramProps> = ({ size = 64, className = '', animated = false }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${animated ? 'loader-monogram' : ''} ${className}`}
      aria-label="IKTAJ GROUP Monogram"
      role="img"
    >
      {/* Outer ring */}
      <circle cx="32" cy="32" r="30" stroke="#C5A23E" strokeWidth="0.5" strokeOpacity="0.4" />

      {/* Background circle fill subtle */}
      <circle cx="32" cy="32" r="29" fill="#050505" />

      {/* I pillar - central vertical bar */}
      <rect x="29" y="14" width="6" height="36" fill="#C5A23E" />
      {/* I top cap */}
      <rect x="24" y="14" width="16" height="3" fill="#C5A23E" />
      {/* I bottom cap */}
      <rect x="24" y="47" width="16" height="3" fill="#C5A23E" />

      {/* G arch - left side shield/arch */}
      {/* G outer arc */}
      <path
        d="M29 17 C18 17 13 22 13 32 C13 42 18 47 29 47"
        stroke="#C5A23E"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* G horizontal bar */}
      <rect x="13" y="30" width="10" height="3" fill="#C5A23E" />

      {/* Corner accent dots */}
      <circle cx="10" cy="10" r="1" fill="#C5A23E" fillOpacity="0.4" />
      <circle cx="54" cy="10" r="1" fill="#C5A23E" fillOpacity="0.4" />
      <circle cx="10" cy="54" r="1" fill="#C5A23E" fillOpacity="0.4" />
      <circle cx="54" cy="54" r="1" fill="#C5A23E" fillOpacity="0.4" />
    </svg>
  );
};

interface WordmarkProps {
  className?: string;
  showParent?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Wordmark: React.FC<WordmarkProps> = ({ className = '', showParent = true, size = 'md' }) => {
  const sizes = {
    sm: { main: 'text-lg', sub: 'text-[9px]' },
    md: { main: 'text-2xl', sub: 'text-[10px]' },
    lg: { main: 'text-4xl', sub: 'text-xs' },
  };

  return (
    <div className={`flex flex-col ${className}`}>
      <span
        className={`font-display font-bold tracking-tight leading-none ${sizes[size].main}`}
        style={{ color: '#E8E6E3', letterSpacing: '-0.02em' }}
      >
        SB <span style={{ color: '#C5A23E' }}>TRADEX</span>
      </span>
      {showParent && (
        <span
          className={`${sizes[size].sub} uppercase tracking-[0.3em] font-light`}
          style={{ color: '#6B6B7B', marginTop: '2px' }}
        >
          by IKTAJ GROUP
        </span>
      )}
    </div>
  );
};
