'use client';

import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export default function GlowCard({
  children,
  className,
  glowColor,
}: GlowCardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] p-8 transition-all duration-300 hover:border-[#2a2a2a]',
        glowColor && `border-[${glowColor}]/30 shadow-[0_0_30px_${glowColor}20]`,
        className
      )}
    >
      {children}
    </div>
  );
}
