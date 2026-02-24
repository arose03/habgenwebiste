'use client';

import { useEffect, useState } from 'react';

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -1000, y: -1000 });
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  if (isMobile) return null;

  return (
    <div
      className="fixed pointer-events-none z-[9998]"
      style={{
        width: 600,
        height: 600,
        left: pos.x - 300,
        top: pos.y - 300,
        background:
          'radial-gradient(circle, rgba(0,212,255,0.03) 0%, transparent 70%)',
        willChange: 'transform',
      }}
    />
  );
}
