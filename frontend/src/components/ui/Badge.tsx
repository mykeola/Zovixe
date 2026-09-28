'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'dark' | 'outline' | 'yellow';
  rotation?: string;
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'dark',
  rotation = '',
  className,
  children,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 select-none shadow-sm hover:scale-105 hover:z-20 cursor-default';

  const variantStyles = {
    dark: 'bg-[#0A0A0A] text-white border border-neutral-800 shadow-md',
    outline: 'bg-white text-neutral-900 border border-neutral-300',
    yellow: 'bg-[#F5C518] text-black font-semibold border border-transparent',
  };

  return (
    <span
      className={cn(baseStyles, variantStyles[variant], rotation, className)}
      {...props}
    >
      {children}
    </span>
  );
};
