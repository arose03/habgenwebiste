'use client';

import { cn } from '@/lib/utils';

interface GradientBlobProps {
  color?: 'cyan' | 'purple';
  size?: number;
  className?: string;
  animation?: 1 | 2;
}

export default function GradientBlob({
  color = 'cyan',
  size = 400,
  className,
  animation = 1,
}: GradientBlobProps) {
  const bg =
    color === 'cyan'
      ? 'rgba(0, 212, 255, 0.08)'
      : 'rgba(123, 97, 255, 0.08)';

  return (
    <div
      className={cn(
        'absolute rounded-full pointer-events-none',
        animation === 1 ? 'animate-blob-1' : 'animate-blob-2',
        className
      )}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${bg} 0%, transparent 70%)`,
        filter: 'blur(120px)',
      }}
    />
  );
}
