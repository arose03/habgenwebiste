'use client';

import AnimateIn from '@/components/ui/AnimateIn';
import GradientBlob from '@/components/ui/GradientBlob';
import { useInView } from '@/hooks/useInView';

const ratingItems = [
  { label: 'Base Rate', value: '$0.23', unit: '/ $100 TIV', factor: '' },
  { label: 'Construction', value: '× 0.92', unit: '', factor: 'Non-Combustible' },
  { label: 'DSCR Factor', value: '× 0.95', unit: '', factor: '1.40x Coverage' },
  { label: 'CAT Loading', value: '× 1.12', unit: '', factor: 'TX Hail Zone' },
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
    <div ref={ref} className="bg-[#111111] border border-[#1a1a1a] rounded-xl p-6 font-mono text-sm">
      {ratingItems.map((item, i) => (
        <div
          key={i}
          className="flex justify-between items-center py-2"
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'translateY(0)' : 'translateY(10px)',
            transition: `all 0.5s ease ${i * 0.1}s`,
          }}
        >
          <span className="text-zinc-500">{item.label}</span>
          <div className="flex items-center gap-4">
            <span className="text-white font-medium">{item.value}</span>
            <span className="text-zinc-600 text-xs">{item.unit || item.factor}</span>
          </div>
        </div>
      ))}
      <div className="border-t border-zinc-700 my-2" />
      <div
        className="flex justify-between items-center py-2"
        style={{
          opacity: isInView ? 1 : 0,
          transition: 'all 0.5s ease 0.5s',
        }}
      >
        <span className="text-zinc-400 font-medium">Final Rate</span>
        <span className="text-[#00D4FF] font-bold text-base">$0.226 / $100 TIV</span>
      </div>
    </div>
  );
}

function RiskChart() {
  const { ref, isInView } = useInView({ threshold: 0.3 });

  return (
    <div ref={ref} className="space-y-3">
      {riskBars.map((bar, i) => (
        <div key={i} className="flex items-center gap-4">
          <span className="text-xs font-mono text-zinc-500 w-28 text-right flex-shrink-0">
            {bar.label}
          </span>
          <div className="flex-1 h-3 bg-[#111111] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-[#00D4FF]"
              style={{
                width: isInView ? `${bar.pct * 5}%` : '0%',
                transition: `width 1s ease ${i * 0.08}s`,
              }}
            />
          </div>
          <span className="text-xs font-mono text-zinc-600 w-8">{bar.pct}%</span>
        </div>
      ))}
    </div>
  );
}

function SensorPanel() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {sensors.map((sensor, i) => (
        <div
          key={i}
          className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg p-4"
        >
          <div className="flex items-center gap-2 mb-3">
            <span
              className="w-2 h-2 rounded-full animate-pulse-dot"
              style={{ backgroundColor: sensor.color }}
            />
            <span className="text-xs text-zinc-500 font-mono">{sensor.name}</span>
          </div>
          <p className="text-2xl font-bold text-white font-mono">{sensor.value}</p>
          <p
            className="text-xs mt-1 font-mono"
            style={{ color: sensor.color }}
          >
            {sensor.status}
          </p>
        </div>
      ))}
    </div>
  );
}

const features = [
  {
    eyebrow: 'PROPERTY ANALYTICS',
    title: 'Predictive Property Scoring',
    body: 'Our proprietary rating engine analyzes construction type, DSCR, work order patterns, and catastrophe exposure through multiplicative factor modeling.',
    visual: <RatingDashboard />,
  },
  {
    eyebrow: 'GL RISK INTELLIGENCE',
    title: 'University Risk Scoring',
    body: '250+ universities scored across 7 weighted risk dimensions for precise general liability pricing.',
    visual: <RiskChart />,
  },
  {
    eyebrow: 'IoT & MONITORING',
    title: 'Connected Risk Prevention',
    body: 'Real-time freeze prevention, water leak detection, and environmental monitoring across every property.',
    visual: <SensorPanel />,
  },
];

export default function Platform() {
  return (
    <section className="py-20 md:py-32 bg-black relative overflow-hidden" id="platform">
      <GradientBlob color="cyan" size={400} className="top-0 -right-48" animation={1} />
      <GradientBlob color="purple" size={350} className="bottom-40 -left-48" animation={2} />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Mobile: regular layout, Desktop: sticky scroll */}
        <div className="lg:grid lg:grid-cols-5 lg:gap-20">
          {/* Sticky left */}
          <div className="lg:col-span-2 mb-12 lg:mb-0">
            <div className="lg:sticky lg:top-1/2 lg:-translate-y-1/2">
              <AnimateIn variant="fadeInUp">
                <p className="text-[#00D4FF] text-xs tracking-[0.3em] uppercase mb-4 font-body">
                  The Platform
                </p>
                <h2 className="text-[clamp(2rem,5vw,4rem)] font-bold font-display tracking-tight leading-[1.1]">
                  Intelligence at Every Layer
                </h2>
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
                    <p className="text-[#00D4FF] text-xs tracking-[0.3em] uppercase mb-3 font-body">
                      {feature.eyebrow}
                    </p>
                    <h3 className="text-2xl md:text-3xl font-bold font-display tracking-tight mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-zinc-400 leading-relaxed max-w-lg font-body font-light">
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
