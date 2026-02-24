'use client';

import AnimateIn from '@/components/ui/AnimateIn';

const metrics = [
  { value: '38–50%', label: 'Property Savings vs. Captive Programs' },
  { value: '$25K', label: 'AOP Deductible vs $100K+ Standard' },
  { value: '25', label: 'Years Habitational Expertise' },
  { value: '250+', label: 'Universities in GL Risk Database' },
];

export default function Metrics() {
  return (
    <section className="py-20 md:py-32 relative">
      {/* Background line accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent via-zinc-800 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <AnimateIn variant="fadeInUp">
          <p className="text-[#00D4FF] text-xs tracking-[0.3em] uppercase mb-4 font-body text-center">
            By the Numbers
          </p>
          <h2
            className="text-[clamp(2rem,5vw,3rem)] font-extrabold tracking-tight text-center mb-20"
            style={{ fontFamily: "'Syne', system-ui, sans-serif" }}
          >
            Performance That Speaks
          </h2>
        </AnimateIn>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-0">
          {metrics.map((metric, i) => (
            <AnimateIn key={i} variant="fadeInUp" delay={i * 0.1}>
              <div
                className={`text-center px-4 md:px-8 py-6 ${
                  i < metrics.length - 1 ? 'lg:border-r lg:border-zinc-800/60' : ''
                }`}
              >
                <p
                  className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4"
                  style={{ fontFamily: "'Syne', system-ui, sans-serif" }}
                >
                  {metric.value}
                </p>
                <p className="text-[13px] text-zinc-500 max-w-[200px] mx-auto leading-relaxed font-body">
                  {metric.label}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
