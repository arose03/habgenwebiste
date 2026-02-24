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
    <section className="py-20 md:py-32 bg-black">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-0">
          {metrics.map((metric, i) => (
            <AnimateIn key={i} variant="fadeInUp" delay={i * 0.1}>
              <div
                className={`text-center px-4 md:px-8 ${
                  i < metrics.length - 1 ? 'md:border-r md:border-zinc-800' : ''
                }`}
              >
                <p className="text-5xl md:text-6xl lg:text-7xl font-bold font-display text-white tracking-tight">
                  {metric.value}
                </p>
                <p className="text-sm text-zinc-500 mt-3 max-w-[200px] mx-auto leading-relaxed font-body">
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
