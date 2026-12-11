import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  showText = true,
  size = 'md',
  variant = 'light'
}) => {
  const iconBox = {
    sm: 'w-7 h-7 rounded-md',
    md: 'w-8 h-8 rounded-lg',
    lg: 'w-9 h-9 rounded-lg',
  }[size];

  const textSize = {
    sm: 'text-sm',
    md: 'text-[15px]',
    lg: 'text-lg',
  }[size];

  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      {/* Developer Code Mark matching favicon */}
      <span
        className={`${iconBox} inline-flex items-center justify-center border shrink-0 transition-colors ${
          isLight
            ? 'bg-zinc-900 border-zinc-800 text-zinc-100'
            : 'bg-zinc-100 border-zinc-200 text-zinc-950'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-4 h-4"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="8 7 3 12 8 17" />
          <polyline points="16 7 21 12 16 17" />
          <line x1="13.5" y1="5.5" x2="10.5" y2="18.5" className="stroke-emerald-400" />
        </svg>
      </span>

      {showText && (
        <span className="inline-flex items-baseline gap-1.5">
          <span
            className={`${textSize} font-heading font-bold tracking-tight ${
              isLight ? 'text-zinc-50' : 'text-zinc-950'
            }`}
          >
            Sayrul Islam
          </span>
          <span
            className={`hidden sm:inline font-mono text-[11px] ${
              isLight ? 'text-zinc-500' : 'text-zinc-500'
            }`}
          >
            /dev
          </span>
        </span>
      )}
    </div>
  );
};
