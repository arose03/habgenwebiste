'use client';

import { useMousePosition } from '@/hooks/useMousePosition';

export default function GridBackground() {
  const { x, y } = useMousePosition();

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(26, 26, 26, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(26, 26, 26, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
      <div
        className="absolute w-[600px] h-[600px] rounded-full transition-opacity duration-300"
        style={{
          left: x - 300,
          top: y - 300,
          background: 'radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
