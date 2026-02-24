'use client';

import { useEffect, useRef } from 'react';
import AnimateIn from '@/components/ui/AnimateIn';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import GradientBlob from '@/components/ui/GradientBlob';

function NetworkMesh() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const nodeCount = 60;
    const connectionDist = 110;

    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      glow: boolean;
      size: number;
    }

    const nodes: Node[] = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      glow: i < 8,
      size: i < 8 ? 2 + Math.random() * 1 : 1 + Math.random() * 0.5,
    }));

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = n.glow || m.glow
              ? `rgba(0, 212, 255, ${alpha * 2.5})`
              : `rgba(255, 255, 255, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
        ctx.fillStyle = n.glow
          ? 'rgba(0, 212, 255, 0.8)'
          : 'rgba(255, 255, 255, 0.2)';
        ctx.fill();

        if (n.glow) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.size + 5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0, 212, 255, 0.06)';
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[350px] md:h-[450px] animate-breathe"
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
    <section className="py-20 md:py-32 overflow-hidden relative">
      {/* Section background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, #000 0%, #020208 50%, #000 100%)',
        }}
      />
      <GradientBlob color="purple" size={500} className="-top-20 left-1/3" animation={2} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <AnimateIn variant="fadeInUp">
          <p className="text-[#00D4FF] text-xs tracking-[0.3em] uppercase mb-4 font-body text-center">
            National Coverage
          </p>
          <h2
            className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold tracking-tight text-center mb-14"
            style={{ fontFamily: "'Syne', system-ui, sans-serif" }}
          >
            Coast-to-Coast Intelligence
          </h2>
        </AnimateIn>

        <AnimateIn variant="fadeIn">
          <div className="rounded-2xl border border-[#1a1a1a] bg-gradient-to-b from-[#0a0a0a] to-[#050505] overflow-hidden relative">
            {/* Subtle inner glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#00D4FF]/20 to-transparent" />
            <NetworkMesh />
            {/* Bottom gradient overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
          </div>
        </AnimateIn>

        {/* Stats row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {stats.map((stat, i) => (
            <AnimateIn key={i} variant="fadeInUp" delay={i * 0.15}>
              <div className="text-center p-8 rounded-2xl bg-gradient-to-b from-[#0a0a0a] to-transparent border border-[#141414] hover:border-[#1f1f1f] transition-colors duration-300">
                <div
                  className="text-5xl md:text-6xl font-extrabold text-white mb-3"
                  style={{ fontFamily: "'Syne', system-ui, sans-serif" }}
                >
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <p className="text-sm text-zinc-500 tracking-[0.12em] uppercase font-body">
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
