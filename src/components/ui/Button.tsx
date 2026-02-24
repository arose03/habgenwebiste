'use client';

import { cn } from '@/lib/utils';
import { type ButtonHTMLAttributes, type ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  icon?: ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300',
        {
          'bg-white text-black hover:bg-[#00D4FF]': variant === 'primary',
          'border border-white/20 text-white hover:border-[#00D4FF]/50 hover:shadow-[0_0_20px_rgba(0,212,255,0.15)]':
            variant === 'secondary',
          'text-zinc-400 hover:text-white': variant === 'ghost',
        },
        {
          'px-5 py-2 text-sm': size === 'sm',
          'px-8 py-4 text-base': size === 'md',
          'px-10 py-5 text-lg': size === 'lg',
        },
        className
      )}
      {...props}
    >
      {children}
      {icon && <span className="inline-flex">{icon}</span>}
    </button>
  );
}
