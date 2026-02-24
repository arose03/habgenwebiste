'use client';

import { useEffect, useRef } from 'react';
import AnimateIn from '@/components/ui/AnimateIn';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

function NetworkMesh() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
      canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
      ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
    };
    resize();

    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;
    const nodeCount = 55;
    const connectionDist = 100;

    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      glow: boolean;
    }

    const nodes: Node[] = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      glow: i < 6,
    }));

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Update & draw
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Connections
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.08;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = n.glow || m.glow
              ? `rgba(0, 212, 255, ${alpha * 3})`
              : `rgba(255, 255, 255, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        // Node dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.glow ? 2.5 : 1.5, 0, Math.PI * 2);
        ctx.fillStyle = n.glow
          ? 'rgba(0, 212, 255, 0.8)'
          : 'rgba(255, 255, 255, 0.2)';
        ctx.fill();

        if (n.glow) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, 6, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0, 212, 255, 0.1)';
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      resize();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[400px] md:h-[500px] animate-breathe"
    />
  );
}

const stats = [
  { value: 50, suffix: '', label: 'States' },
  { value: 250, suffix: '+', label: 'Universities Scored' },
  { value: 500, prefix: '$', suffix: 'M+', label: 'Premium Opportunity' },
];

export default function DataVisualization() {
  return (
    <section className="py-20 md:py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <AnimateIn variant="fadeIn">
          <div className="rounded-2xl border border-[#1a1a1a] bg-[#0a0a0a] overflow-hidden mb-20">
            <NetworkMesh />
          </div>
        </AnimateIn>

        {/* Stats row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {stats.map((stat, i) => (
            <AnimateIn key={i} variant="fadeInUp" delay={i * 0.15}>
              <div>
                <div className="text-5xl md:text-6xl font-bold font-display text-white">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <p className="text-sm text-zinc-500 tracking-[0.15em] uppercase mt-3 font-body">
                  {stat.label}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
