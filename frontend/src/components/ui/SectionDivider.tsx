'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface SectionDividerProps {
  label: string;
  theme?: 'light' | 'dark';
  align?: 'center' | 'left';
  className?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
  label,
  theme = 'light',
  align = 'center',
  className,
}) => {
  const leftLineTone =
    theme === 'dark'
      ? 'bg-gradient-to-r from-transparent to-white/30'
      : 'bg-gradient-to-r from-transparent to-neutral-400/75';

  const rightLineTone =
    theme === 'dark'
      ? 'bg-gradient-to-l from-transparent to-white/30'
      : 'bg-gradient-to-l from-transparent to-neutral-400/75';

  const textTone = theme === 'dark' ? 'text-neutral-200' : 'text-neutral-700';

  return (
    <div
      className={cn(
        'flex items-center gap-2.5 sm:gap-3.5 w-full',
        align === 'center' ? 'justify-center' : 'justify-start',
        className
      )}
    >
      <span
        className={cn(
          'h-px',
          align === 'center'
            ? 'flex-1 max-w-[64px] sm:max-w-[120px]'
            : 'w-8 sm:w-12 flex-none',
          leftLineTone
        )}
        aria-hidden="true"
      />
      <span className="w-1.5 h-1.5 rounded-full bg-[#F5C518] flex-shrink-0" aria-hidden="true" />
      <span
        className={cn(
          'font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.24em]',
          align === 'center' ? 'text-center' : 'text-left',
          textTone
        )}
      >
        {label}
      </span>
      <span className="w-1.5 h-1.5 rounded-full bg-[#F5C518] flex-shrink-0" aria-hidden="true" />
      <span
        className={cn(
          'h-px flex-1',
          align === 'center' ? 'max-w-[64px] sm:max-w-[120px]' : 'max-w-[96px] sm:max-w-[160px]',
          rightLineTone
        )}
        aria-hidden="true"
      />
    </div>
  );
};
