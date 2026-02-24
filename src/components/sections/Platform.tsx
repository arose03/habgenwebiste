'use client';

import AnimateIn from '@/components/ui/AnimateIn';
import GradientBlob from '@/components/ui/GradientBlob';
import { useInView } from '@/hooks/useInView';
import { BarChart3, Shield, Wifi } from 'lucide-react';

const ratingItems = [
  { label: 'Base Rate', value: '$0.23', detail: '/ $100 TIV' },
  { label: 'Construction', value: '× 0.92', detail: 'Non-Combustible' },
  { label: 'DSCR Factor', value: '× 0.95', detail: '1.40x Coverage' },
  { label: 'CAT Loading', value: '× 1.12', detail: 'TX Hail Zone' },
];

const riskBars = [
  { label: 'Violence/SA', pct: 20 },
  { label: 'Slip & Fall', pct: 20 },
  { label: 'Party Culture', pct: 15 },
  { label: 'Security', pct: 15 },
  { label: 'Game Day', pct: 10 },
  { label: 'Greek Life', pct: 10 },
  { label: 'Litigation', pct: 10 },
];

const sensors = [
  { name: 'Pipe Temp', value: '47°F', status: 'Normal', color: '#00FF88' },
  { name: 'Water Flow', value: '0.3 GPM', status: 'Normal', color: '#00FF88' },
  { name: 'Humidity', value: '62%', status: 'Watch', color: '#FFAA00' },
];

function RatingDashboard() {
  const { ref, isInView } = useInView({ threshold: 0.3 });

  return (
    <div ref={ref} className="bg-gradient-to-br from-[#111111] to-[#0c0c0c] border border-[#1a1a1a] rounded-xl overflow-hidden">
      {/* Header bar */}
      <div className="px-6 py-3 border-b border-[#1a1a1a] flex items-center gap-2">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
        </div>
        <span className="text-[10px] text-zinc-600 font-mono ml-3 tracking-wider">RATING ENGINE v3.2</span>
      </div>
      <div className="p-6 font-mono text-sm">
        {ratingItems.map((item, i) => (
          <div
            key={i}
            className="flex justify-between items-center py-2.5 border-b border-[#141414] last:border-b-0"
            style={{
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateX(0)' : 'translateX(-10px)',
              transition: `all 0.5s ease ${i * 0.1}s`,
            }}
          >
            <span className="text-zinc-500">{item.label}</span>
            <div className="flex items-center gap-3">
              <span className="text-white font-medium">{item.value}</span>
              <span className="text-zinc-600 text-xs bg-zinc-800/40 px-2 py-0.5 rounded">{item.detail}</span>
            </div>
          </div>
        ))}
        <div className="border-t border-zinc-700/50 mt-3 pt-3" />
        <div
          className="flex justify-between items-center py-1"
          style={{ opacity: isInView ? 1 : 0, transition: 'all 0.5s ease 0.5s' }}
        >
          <span className="text-zinc-300 font-medium">Final Rate</span>
          <span className="text-[#00D4FF] font-bold text-lg">$0.226 <span className="text-xs text-zinc-500 font-normal">/ $100 TIV</span></span>
        </div>
      </div>
    </div>
  );
}

function RiskChart() {
  const { ref, isInView } = useInView({ threshold: 0.3 });

  return (
    <div ref={ref} className="bg-gradient-to-br from-[#111111] to-[#0c0c0c] border border-[#1a1a1a] rounded-xl overflow-hidden">
      <div className="px-6 py-3 border-b border-[#1a1a1a] flex items-center gap-2">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
        </div>
        <span className="text-[10px] text-zinc-600 font-mono ml-3 tracking-wider">GL RISK MATRIX</span>
      </div>
      <div className="p-6 space-y-3">
        {riskBars.map((bar, i) => (
          <div key={i} className="flex items-center gap-4">
            <span className="text-[11px] font-mono text-zinc-500 w-24 text-right flex-shrink-0">
              {bar.label}
            </span>
            <div className="flex-1 h-2.5 bg-[#0a0a0a] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#00D4FF] to-[#00D4FF]/70"
                style={{
                  width: isInView ? `${bar.pct * 5}%` : '0%',
                  transition: `width 1s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.08}s`,
                }}
              />
            </div>
            <span className="text-[11px] font-mono text-zinc-500 w-8">{bar.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SensorPanel() {
  return (
    <div className="bg-gradient-to-br from-[#111111] to-[#0c0c0c] border border-[#1a1a1a] rounded-xl overflow-hidden">
      <div className="px-6 py-3 border-b border-[#1a1a1a] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          </div>
          <span className="text-[10px] text-zinc-600 font-mono ml-3 tracking-wider">LIVE MONITORING</span>
        </div>
        <span className="text-[10px] text-[#00FF88] font-mono flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00FF88] animate-pulse-dot" />
          ONLINE
        </span>
      </div>
      <div className="grid grid-cols-3 divide-x divide-[#1a1a1a]">
        {sensors.map((sensor, i) => (
          <div key={i} className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <span
                className="w-2 h-2 rounded-full animate-pulse-dot"
                style={{ backgroundColor: sensor.color }}
              />
              <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">{sensor.name}</span>
            </div>
            <p className="text-xl md:text-2xl font-bold text-white font-mono">{sensor.value}</p>
            <p className="text-[11px] mt-1.5 font-mono" style={{ color: sensor.color }}>
              {sensor.status}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const features = [
  {
    icon: <BarChart3 className="w-5 h-5" />,
    eyebrow: 'PROPERTY ANALYTICS',
    title: 'Predictive Property Scoring',
    body: 'Our proprietary rating engine analyzes construction type, DSCR, work order patterns, and catastrophe exposure through multiplicative factor modeling.',
    visual: <RatingDashboard />,
  },
  {
    icon: <Shield className="w-5 h-5" />,
    eyebrow: 'GL RISK INTELLIGENCE',
    title: 'University Risk Scoring',
    body: '250+ universities scored across 7 weighted risk dimensions for precise general liability pricing.',
    visual: <RiskChart />,
  },
  {
    icon: <Wifi className="w-5 h-5" />,
    eyebrow: 'IoT & MONITORING',
    title: 'Connected Risk Prevention',
    body: 'Real-time freeze prevention, water leak detection, and environmental monitoring across every property.',
    visual: <SensorPanel />,
  },
];

export default function Platform() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden" id="platform">
      {/* Background gradient for visual depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, #000 0%, #030308 30%, #050510 50%, #030308 70%, #000 100%)',
        }}
      />
      <GradientBlob color="cyan" size={400} className="top-20 -right-48" animation={1} />
      <GradientBlob color="purple" size={350} className="bottom-40 -left-48" animation={2} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Mobile: regular layout, Desktop: sticky scroll */}
        <div className="lg:grid lg:grid-cols-5 lg:gap-20">
          {/* Sticky left */}
          <div className="lg:col-span-2 mb-16 lg:mb-0">
            <div className="lg:sticky lg:top-1/2 lg:-translate-y-1/2">
              <AnimateIn variant="fadeInUp">
                <p className="text-[#00D4FF] text-xs tracking-[0.3em] uppercase mb-4 font-body">
                  The Platform
                </p>
                <h2
                  className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold tracking-tight leading-[1.05] mb-6"
                  style={{ fontFamily: "'Syne', system-ui, sans-serif" }}
                >
                  Intelligence at<br />Every Layer
                </h2>
                <p className="text-zinc-500 text-[15px] leading-relaxed max-w-sm font-body">
                  Three integrated modules that transform raw property data into precise underwriting decisions.
                </p>
              </AnimateIn>
            </div>
          </div>

          {/* Scrolling right */}
          <div className="lg:col-span-3 space-y-20 lg:space-y-0">
            {features.map((feature, i) => (
              <div
                key={i}
                className="lg:min-h-[80vh] lg:flex lg:items-center"
              >
                <AnimateIn variant="fadeInUp" delay={0.1}>
                  <div className="mb-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00D4FF]/15 bg-[#00D4FF]/[0.04] mb-4">
                      <span className="text-[#00D4FF]">{feature.icon}</span>
                      <span className="text-[#00D4FF] text-[11px] tracking-[0.2em] uppercase font-body font-medium">
                        {feature.eyebrow}
                      </span>
                    </div>
                    <h3
                      className="text-2xl md:text-3xl font-bold tracking-tight mb-4"
                      style={{ fontFamily: "'Syne', system-ui, sans-serif" }}
                    >
                      {feature.title}
                    </h3>
                    <p className="text-zinc-400 leading-relaxed max-w-lg font-body font-light text-[15px]">
                      {feature.body}
                    </p>
                  </div>
                  <div className="mt-6">{feature.visual}</div>
                </AnimateIn>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
