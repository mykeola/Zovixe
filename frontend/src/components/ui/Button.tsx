'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'yellow' | 'dark' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  showArrow?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'yellow',
  size = 'md',
  showArrow = true,
  className,
  children,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group active:scale-95';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-1.5 gap-1',
    md: 'text-sm px-5 py-2.5 gap-1.5',
    lg: 'text-base px-7 py-3.5 gap-2 font-semibold shadow-sm hover:shadow-md',
  };

  const variantStyles = {
    yellow:
      'bg-[#F5C518] hover:bg-[#E5B70E] text-black font-semibold hover:shadow-lg hover:shadow-[#F5C518]/20 transition-transform hover:-translate-y-0.5',
    dark:
      'bg-[#0A0A0A] hover:bg-[#1A1A1A] text-white border border-[#222222] hover:border-neutral-700',
    outline:
      'bg-transparent border border-neutral-300 hover:border-black text-neutral-800 hover:bg-neutral-50',
    ghost:
      'bg-transparent hover:bg-neutral-100 text-neutral-700 hover:text-black',
  };

  return (
    <button
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </button>
  );
};
